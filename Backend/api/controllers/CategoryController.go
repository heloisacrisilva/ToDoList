package controllers

import (
	"api/api/entities"
	"api/api/middleware"
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type categoryController struct{}

func NewCategoryController() *categoryController {
	return &categoryController{}
}

func (c *categoryController) FindAll(ctx *gin.Context) {
	db := middleware.GetDB(ctx.Request.Context())
	if db == nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Banco de dados não configurado"})
		return
	}

	var categories []entities.Category

	if err := db.Find(&categories).Error; err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	ctx.JSON(http.StatusOK, categories)
}

func (c *categoryController) Create(ctx *gin.Context) {
	db := middleware.GetDB(ctx.Request.Context())
	if db == nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Banco de dados não configurado"})
		return
	}

	var category entities.Category

	if err := ctx.BindJSON(&category); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	if err := db.Create(&category).Error; err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	ctx.JSON(http.StatusOK, category)
}

func (c *categoryController) Delete(ctx *gin.Context) {
	db := middleware.GetDB(ctx.Request.Context())
	if db == nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Banco de dados não configurado"})
		return
	}

	id := ctx.Param("id")

	var category entities.Category
	if err := db.First(&category, id).Error; err != nil {
		if err == gorm.ErrRecordNotFound {
			ctx.JSON(http.StatusNotFound, gin.H{"error": "Categoria não encontrada"})
		} else {
			ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Erro ao buscar a categoria"})
		}
		return
	}

	if err := db.Delete(&category).Error; err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Erro ao remover categoria do banco"})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"status": "Categoria removida com sucesso"})
}
