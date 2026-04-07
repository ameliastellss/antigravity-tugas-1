# Tugas Antigravity 1 - Fullstack Docker

Aplikasi ini adalah tugas implementasi fullstack menggunakan Golang, Vite (JavaScript), dan database PostgreSQL, yang semuanya dikemas dalam Docker.

## Alur Development ke Production

Dalam siklus pembuatan perangkat lunak ini, alur Development ke Production (Dev->Prod) dikemas menjadi proses yang mulus menggunakan Docker:

### 1. Development (Pengembangan Lokal)
- **Database**: Struktur tabel dan data dummy didefinisikan dalam file `database/init.sql`.
- **Backend (Golang)**: Dapat dijalankan menggunakan `go run main.go` dengan variabel environment lokal. Backend bertugas sebagai API yang mengambil data dari database lalu menyajikannya via endpoint `/api/mahasiswa`.
- **Frontend (Vite)**: Dapat dijalankan dengan `npm run dev`. Memiliki fitur Hot Module Replacement (HMR) sehingga setiap perubahan CSS/JS akan langsung terlihat di browser tanpa harus memuat ulang.

### 2. Mem-build Image Docker (Kompilasi)
Apabila kode sudah selesai dan siap untuk mode "Production", Docker memainkan perannya:
- **Backend Dockerfile**: Menggunakan teknik *Multi-stage Build*. Tahap 1, ia memakai sistem operasi yang memiliki kompilator Go untuk membangun file binary `main`. Tahap 2, ia men-copy file binary tersebut ke OS Linux super kecil (Alpine) agar image production sangat ringan dan aman.
- **Frontend Dockerfile**: Vite akan mem-build statis file (HTML/CSS/JS) yang siap rilis via perintah `npm run build`. File `dist/` ini lalu disajikan dengan Nginx, sebuah web server ringan berkinerja tinggi, sehingga kita tidak perlu menjalankan runtime Node.js di production.

### 3. Production (Deployment via Docker Compose)
Perintah pamungkas untuk environment Production (bisa di server lokal maupun cloud/VPS) adalah:

```bash
docker-compose up --build -d
```

**Apa yang terjadi saat Production berjalan?**
1. Docker Compose menarik image *PostgreSQL*, membuat container database, dan menjalankan script `init.sql` (karena ter-mapping ke `docker-entrypoint-initdb.d`).
2. Docker Compose membangun arsitektur Backend alpine dan segera mencoba terhubung ke database. Ia menunggu sampai status database `service_healthy`.
3. Terakhir, Docker Compose membangun Frontend versi final (Production Build) yang dihidangkan lewat Nginx di port `80`. 

Developer / Dosen penguji cukup mengakses `http://localhost` di browser, dan voila, UI modern glassmorphism akan menarik data dari backend via API.
