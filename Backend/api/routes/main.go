package routes

import (
	"api/api/controllers"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

func AppRoutes(router *gin.Engine, db *gorm.DB) *gin.RouterGroup {
	taskController := controllers.NewTaskController()
	categoryController := controllers.NewCategoryController()

	todolist := router.Group("/todolist")
	{
		todolist.GET("/tasks", taskController.FindAll)
		todolist.GET("/tasks/:id", taskController.FindByID)
		todolist.POST("/tasks", taskController.Create)
		todolist.DELETE("/tasks/:id", taskController.Delete)
		todolist.PATCH("/tasks/:id", taskController.Update)

		todolist.GET("/categories", categoryController.FindAll)
		todolist.POST("/categories", categoryController.Create)
		todolist.DELETE("/categories/:id", categoryController.Delete)
	}
	return todolist
}
