package entities

import "gorm.io/gorm"

type Category struct {
	gorm.Model
	Name string `gorm:"not null;unique;type:varchar(50)"`
}

func NewCategory(name string, db *gorm.DB) *Category {
	category := &Category{
		Name: name,
	}
	return category
}
