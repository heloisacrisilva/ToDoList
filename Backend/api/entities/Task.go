package entities

import (
	"fmt"

	"gorm.io/gorm"
)

type Task struct {
	gorm.Model
	Title       string `gorm:"type:varchar(50);not null"`
	Description string `gorm:"type:text;not null"`
	Status      string `gorm:"not null;check:status IN ('completed', 'pending')"`
	CategoryID  uint
	Category    Category `gorm:"foreignKey:CategoryID"`
	Priority    string   `gorm:"not null;check:priority IN ('low', 'medium', 'high')"`
}

type TaskParams struct {
	Title       string `gorm:"size:50;not null"`
	Description string `gorm:"type:text"`
	CategoryID  uint   `gorm:"foreignKey:CategoryID"`
	Priority    string `gorm:"not null;check:priority IN ('low', 'medium', 'high')"`
}

func NewTask(db *gorm.DB, params TaskParams) (*Task, error) {
	var category Category
	if err := db.First(&category, params.CategoryID).Error; err != nil {
		if err == gorm.ErrRecordNotFound {

			return nil, fmt.Errorf("categoria com ID %d não encontrada", params.CategoryID)
		}
		return nil, fmt.Errorf("erro ao verificar categoria: %v", err)
	}

	task := &Task{
		Title:       params.Title,
		Description: params.Description,
		CategoryID:  params.CategoryID,
		Priority:    params.Priority,
	}

	if err := db.Create(task).Error; err != nil {
		return nil, fmt.Errorf("erro ao criar tarefa: %v", err)
	}

	return task, nil
}
