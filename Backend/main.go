package main

import (
	"api/api/entities"
	"api/api/middleware"
	"api/api/routes"
	"fmt"
	"os"

	"net/http"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	swaggerFiles "github.com/swaggo/files"
	ginSwagger "github.com/swaggo/gin-swagger"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

func CreateDB() *gorm.DB {
	//criação do db
db, err := gorm.Open(sqlite.Open("todo.db"), &gorm.Config{})
    if err != nil {
        panic("Failed to connect database")
    }
	//migração
	db.AutoMigrate(&entities.Task{})
	db.AutoMigrate(&entities.Category{})

	return db
}

func main() {
	db := CreateDB()

	app := gin.Default()

	app.Use(middleware.WithDB(db))

	app.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:3000"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Accept", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
	}))

	routes.AppRoutes(app, db)

	// Rota para servir o Swagger JSON
	app.GET("/swagger.json", func(c *gin.Context) {
		fileContent, err := os.ReadFile("./api/swagger.json")
		if err != nil {
			fmt.Println("Erro ao carregar o Swagger JSON:", err)
			c.JSON(http.StatusInternalServerError, gin.H{
				"message": "Erro ao carregar a documentação",
			})
			return
		}
		c.Data(http.StatusOK, "application/json", fileContent)
	})

	// Rota para servir a interface do Swagger UI
	app.GET("/swagger/*any", ginSwagger.WrapHandler(swaggerFiles.Handler, ginSwagger.URL("/swagger.json")))

	app.Run("0.0.0.0:3001")
}
