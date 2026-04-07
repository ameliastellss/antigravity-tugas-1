# Tahap 1: Build binary Go
FROM golang:1.21-alpine AS builder

WORKDIR /app

# Menyalin module go
COPY go.mod ./

# Mengunduh dependensi
RUN go mod download

# Menyalin source code
COPY . .

# Melakukan build dengan non-CGO (untuk keamanan & agar bisa berjalan standalone di alpine)
RUN CGO_ENABLED=0 GOOS=linux go build -o main .

# Tahap 2: Menjalankan aplikasi (Production Image)
FROM alpine:latest  

WORKDIR /root/

# Menambahkan ca-certificates untuk keamanan jaringan (opsional tapi disarankan)
RUN apk --no-cache add ca-certificates

# Mengambil file binary dari tahap builder
COPY --from=builder /app/main .

EXPOSE 8080

CMD ["./main"]
