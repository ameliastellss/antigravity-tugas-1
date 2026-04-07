import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  fetchMahasiswa()
})

async function fetchMahasiswa() {
  const loadingElement = document.getElementById('loading');
  const errorElement = document.getElementById('error-message');
  const tableElement = document.getElementById('mahasiswa-table');
  const tableBody = document.getElementById('table-body');

  try {
    // Port 8080 or port from env (using API_URL) should be targeted.
    // Assuming backend runs on 8080 when running locally or in docker.
    // You can config proxy in vite or just point to localhost:8080.
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/mahasiswa';
    
    const response = await fetch(apiUrl);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Hide loading
    loadingElement.style.display = 'none';

    if (data && data.length > 0) {
      tableBody.innerHTML = '';
      data.forEach((mhs, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${index + 1}</td>
          <td><strong>${mhs.nama}</strong></td>
          <td><span class="badge">${mhs.nim}</span></td>
        `;
        // Add subtle load animation delay
        row.style.animationDelay = `${index * 0.1}s`;
        tableBody.appendChild(row);
      });
      // Show table
      tableElement.style.display = 'table';
    } else {
      errorElement.textContent = 'Tidak ada data mahasiswa ditemukan.';
      errorElement.style.display = 'block';
    }

  } catch (error) {
    loadingElement.style.display = 'none';
    errorElement.textContent = `Gagal menghubungkan ke server API. Pastikan Backend & Database menyala. Error: ${error.message}`;
    errorElement.style.display = 'block';
    console.error("Fetch error:", error);
  }
}
