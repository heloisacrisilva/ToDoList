FROM golang:1.23-alpine AS builder

RUN apk add --no-cache gcc musl-dev

WORKDIR /app

COPY . .

RUN go mod tidy

RUN CGO_ENABLED=1 go build -o main .

FROM alpine:latest

RUN apk add --no-cache ca-certificates

WORKDIR /root/

COPY --from=builder /app/main .

COPY --from=builder /app/api/swagger.json ./api/swagger.json

EXPOSE 3001

CMD ["./main"]
