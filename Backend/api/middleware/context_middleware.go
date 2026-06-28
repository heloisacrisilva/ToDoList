package middleware

import (
	"context"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type contextKey string

const (
	DBContextKey contextKey = "DB"
)

func WithDB(db *gorm.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		ctx := context.WithValue(c.Request.Context(), DBContextKey, db)
		c.Request = c.Request.WithContext(ctx)
		c.Next()
	}
}

func GetDB(ctx context.Context) *gorm.DB {
	db, ok := ctx.Value(DBContextKey).(*gorm.DB)
	if !ok {
		return nil
	}
	return db
}
