const adminUser = JSON.parse(localStorage.getItem("user"));
if (!adminUser || adminUser.role !== "admin") {
    window.location.href = "index.html";
}

let allUsers = [];
for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    // Asumsi kita menyimpan banyak item yang berbeda di localStorage
    // jadi kita perlu memeriksa apakah item tersebut adalah pengguna.
    // Cara sederhana untuk melakukan ini adalah dengan memeriksa apakah nilai yang di-parse memiliki properti 'nama' dan 'poin'.
    try {
        const data = JSON.parse(localStorage.getItem(key));
        if (data && data.nama && typeof data.poin !== 'undefined') {
            // Kita juga dapat menambahkan pemeriksaan untuk memastikan kita tidak menampilkan admin.
            if (data.role !== 'admin') {
                allUsers.push(data);
            }
        }
    } catch (e) {
        // Abaikan item yang bukan JSON valid
    }
}

// Untuk tujuan pengujian dan contoh, mari kita tambahkan beberapa data pengguna palsu
// jika tidak ada pengguna lain yang ditemukan.
if (allUsers.length === 0) {
    const fakeUsers = [
        { nama: "Pengguna Contoh 1", poin: 120, role: "user" },
        { nama: "Pengguna Contoh 2", poin: 75, role: "user" },
        { nama: "Pengguna Contoh 3", poin: 200, role: "user" },
    ];
    fakeUsers.forEach(u => {
        localStorage.setItem(`user_${u.nama}`, JSON.stringify(u)); // Simpan dengan kunci unik
        allUsers.push(u);
    });
}

// Urutkan pengguna berdasarkan poin mereka dalam urutan menurun
allUsers.sort((a, b) => b.poin - a.poin);

const dataContainer = document.getElementById("data");
let tableHTML = `
    <h3>Selamat datang, ${adminUser.nama}!</h3>
    <p>Berikut adalah data pengguna terdaftar dan poin mereka:</p>
    <table class="user-table">
        <thead>
            <tr>
                <th>Peringkat</th>
                <th>Nama Pengguna</th>
                <th>Poin</th>
            </tr>
        </thead>
        <tbody>
`;

allUsers.forEach((user, index) => {
    tableHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${user.nama}</td>
            <td>${user.poin}</td>
        </tr>
    `;
});

tableHTML += `
        </tbody>
    </table>
`;

dataContainer.innerHTML = tableHTML;
