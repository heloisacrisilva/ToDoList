package controllers

import (
	"api/api/entities"
	"api/api/middleware"
	"errors"
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type taskController struct{}

func NewTaskController() *taskController {
	return &taskController{}
}

func (t *taskController) FindAll(ctx *gin.Context) {

	db := middleware.GetDB(ctx.Request.Context())
	if db == nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Banco de dados não configurado"})
		return
	}
	var tasks []entities.Task

	query := db.Model(&entities.Task{})

	if status := ctx.Query("status"); status != "" {
		query = query.Where("status = ?", status)
	}

	if priority := ctx.Query("priority"); priority != "" {
		query = query.Where("priority = ?", priority)
	}

	if categoryId := ctx.Query("categoryId"); categoryId != "" {
		query = query.Where("category_id = ?", categoryId)
	}

	if search := ctx.Query("search"); search != "" {
		searchPattern := "%" + search + "%"
		query = query.Where("title LIKE ?", searchPattern)
	}

	if err := query.Preload("Category").Find(&tasks).Error; err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	ctx.JSON(http.StatusOK, tasks)
}

func (t *taskController) FindByID(ctx *gin.Context) {

	db := middleware.GetDB(ctx.Request.Context())
	if db == nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Banco de dados não configurado"})
		return
	}

	var task entities.Task

	id := ctx.Param("id")

	if err := db.Preload("Category").First(&task, "id = ?", id).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			ctx.JSON(http.StatusNotFound, gin.H{"error": "Tarefa não encontrada"})
			return
		}
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	ctx.JSON(http.StatusOK, task)
}

func (t *taskController) Create(ctx *gin.Context) {

	db := middleware.GetDB(ctx.Request.Context())
	if db == nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Banco de dados não configurado"})
		return
	}

	var task entities.Task
	if err := ctx.BindJSON(&task); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	if task.Status == "" {
		task.Status = "pending"
	}

	if err := db.Create(&task).Error; err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Erro ao criar tarefa"})
		return
	}

	if err := db.Model(&task).Association("Category").Find(&task.Category); err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Erro ao carregar categoria associada"})
		return
	}

	ctx.JSON(http.StatusOK, task)
}

func (t *taskController) Delete(ctx *gin.Context) {
	db := middleware.GetDB(ctx.Request.Context())
	if db == nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Banco de dados não configurado"})
		return
	}

	idStr := ctx.Param("id")
	id, err := strconv.ParseUint(idStr, 10, 64)
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": "ID Inválido"})
		return
	}

	var task entities.Task
	if err := db.First(&task, id).Error; err != nil {
		if err == gorm.ErrRecordNotFound {
			ctx.JSON(http.StatusNotFound, gin.H{"error": "Tarefa não encontrada"})
		} else {
			ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Erro ao buscar a tarefa"})
		}
		return
	}

	if err := db.Delete(&task).Error; err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Erro ao remover tarefa do banco"})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"status": "Tarefa removida com sucesso"})
}

func (t *taskController) Update(ctx *gin.Context) {
	db := middleware.GetDB(ctx.Request.Context())
	if db == nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Banco de dados não configurado"})
		return
	}

	var task entities.Task
	id := ctx.Param("id")

	if err := db.First(&task, id).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			ctx.JSON(http.StatusNotFound, gin.H{"error": "Tarefa não encontrada"})
		} else {
			ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Erro ao buscar a tarefa"})
		}
		return
	}
	var input struct {
		Title       *string `json:"title"`
		Description *string `json:"description"`
		Status      *string `json:"status"`
		Priority    *string `json:"priority"`
		CategoryId  *uint   `json:"categoryId"`
	}

	if err := ctx.ShouldBindJSON(&input); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	updates := map[string]interface{}{}
	if input.Title != nil {
		updates["title"] = *input.Title
	}
	if input.Description != nil {
		updates["description"] = *input.Description
	}
	if input.Status != nil {
		if *input.Status != "pending" && *input.Status != "completed" {
			ctx.JSON(http.StatusBadRequest, gin.H{"error": "Status inválido"})
			return
		}
		updates["status"] = *input.Status
	}
	if input.Priority != nil {
		if *input.Priority != "low" && *input.Priority != "medium" && *input.Priority != "high" {
			ctx.JSON(http.StatusBadRequest, gin.H{"error": "Prioridade inválida"})
			return
		}
		updates["priority"] = *input.Priority
	}
	fmt.Println(input.CategoryId)
	if input.CategoryId != nil {
		var category entities.Category
		if err := db.First(&category, *input.CategoryId).Error; err != nil {
			fmt.Println(err)
			if errors.Is(err, gorm.ErrRecordNotFound) {
				ctx.JSON(http.StatusBadRequest, gin.H{"error": "Categoria não encontrada"})
				return
			}
			ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Erro ao buscar a categoria"})
			return
		}
		updates["category_id"] = *input.CategoryId
	}

	if err := db.Model(&task).Updates(updates).Error; err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Erro ao atualizar tarefa", "details": err.Error()})
		return
	}

	if err := db.Model(&task).Association("Category").Find(&task.Category); err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"error": "Erro ao carregar categoria associada"})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "Tarefa atualizada com sucesso", "tarefa": task})
}
