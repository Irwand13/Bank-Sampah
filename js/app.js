function login(e) {
  e.preventDefault();

  const nama = document.getElementById("username").value;
  const id = document.getElementById("userId").value;

  const user = {
    nama: nama,
    id: id,
    poin: 0
  };

  localStorage.setItem("user", JSON.stringify(user));

  window.location.href = "pilih-sampah.html";
}
function pilihSampah(jenis) {
  localStorage.setItem("jenisSampah", jenis);
  window.location.href = "scan.html";
}
// ===== DATA QR & POIN =====
const qrMap = {
  "ECSR-PLS-001": "PLASTIK",
  "ECSR-KRT-002": "KERTAS",
  "ECSR-LGM-003": "LOGAM",
  "ECSR-ORG-004": "ORGANIK"
};

const poinMap = {
  "PLASTIK": 20,
  "KERTAS": 15,
  "LOGAM": 25,
  "ORGANIK": 10
};

// ===== SCAN QR =====
if (document.getElementById("reader")) {
  const jenisDipilih = localStorage.getItem("jenisSampah");
  const status = document.getElementById("scanStatus");
  const user = JSON.parse(localStorage.getItem("user"));

  const qr = new Html5Qrcode("reader");

  qr.start(
    { facingMode: "environment" },
    { fps: 10, qrbox: 250 },
    (text) => {
      qr.stop();

      const kode = text.trim().toUpperCase();
      const jenisQR = qrMap[kode];

      if (!jenisQR) {
        status.innerHTML = "❌ QR Code tidak dikenali";
        status.className = "scan-status error";
        return;
      }

      if (jenisQR === jenisDipilih) {
        const poin = poinMap[jenisQR];
        user.poin += poin;
        localStorage.setItem("user", JSON.stringify(user));

        status.innerHTML = `🎉 Berhasil! +${poin} poin ditambahkan`;
        status.className = "scan-status success";

        setTimeout(() => {
          window.location.href = "dashboard-user.html";
        }, 2000);
      } else {
        status.innerHTML = "⚠️ Sampah tidak sesuai dengan tempatnya";
        status.className = "scan-status error";
      }
    }
  );
}

// ===== NAVIGASI =====
function kembali() {
  window.location.href = "pilih-sampah.html";
}
// ===== DASHBOARD USER =====
if (document.getElementById("poinUser")) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    window.location.href = "login.html";
  }

  document.getElementById("namaUser").innerText = user.nama;
  document.getElementById("idUser").innerText = user.id;
  document.getElementById("poinUser").innerText = user.poin;

  const persen = Math.min((user.poin / 200) * 100, 100);
  const bar = document.getElementById("progressPoin");

  bar.style.width = persen + "%";
  bar.innerText = Math.floor(persen) + "%";
}

// ===== LOGOUT =====
function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}
// ===== DASHBOARD ADMIN =====
if (document.getElementById("userTable")) {

  // simulasi data (bisa dikembangkan ke backend)
  let users = JSON.parse(localStorage.getItem("adminUsers"));

  // jika belum ada, masukkan user login ke list admin
  const currentUser = JSON.parse(localStorage.getItem("user"));

  if (!users) users = [];

  if (currentUser && !users.find(u => u.id === currentUser.id)) {
    users.push(currentUser);
    localStorage.setItem("adminUsers", JSON.stringify(users));
  }

  // render tabel
  const table = document.getElementById("userTable");
  let totalPoin = 0;

  users.forEach(u => {
    totalPoin += u.poin;

    table.innerHTML += `
      <tr>
        <td>${u.nama}</td>
        <td>${u.id}</td>
        <td>${u.poin}</td>
      </tr>
    `;
  });

  document.getElementById("totalUser").innerText = users.length;
  document.getElementById("totalPoin").innerText = totalPoin;
  document.getElementById("totalScan").innerText = users.length * 1; // simulasi
}
// =======================================================
// Simulasi Data Poin Pengguna (Menggunakan Local Storage)
// =======================================================

function getUserPoin() {
    // Ambil poin dari Local Storage. Jika belum ada, default 0 (nol).
    // Ganti 'userPoin' dengan kunci yang Anda gunakan di dashboard
    return parseInt(localStorage.getItem('userPoin')) || 0; 
}

function updatePoin(newPoin) {
    // Simpan poin baru ke Local Storage
    localStorage.setItem('userPoin', newPoin);
    
    // Perbarui tampilan poin di halaman tukar reward
    const displayElement = document.getElementById('userPoinDisplay');
    if (displayElement) {
        // Menggunakan format angka Indonesia (misal: 1.250)
        displayElement.textContent = newPoin.toLocaleString('id-ID'); 
    }
}

// =======================================================
// Fungsi Utama Logika Penukaran
// =======================================================

function handleRedeem(event) {
    const button = event.target;
    // Ambil biaya penukaran dari atribut data-cost
    const cost = parseInt(button.getAttribute('data-cost'));
    // Ambil nama hadiah untuk pesan konfirmasi/sukses
    const rewardName = button.closest('.reward-card').querySelector('h5').textContent;
    let currentPoin = getUserPoin();

    // 1. Cek Kecukupan Poin
    if (currentPoin < cost) {
        alert(`❌ Maaf, poin Anda (${currentPoin.toLocaleString('id-ID')}) tidak cukup! Anda butuh ${cost.toLocaleString('id-ID')} Poin untuk menukar ${rewardName}.`);
        return;
    }

    // 2. Konfirmasi Penukaran
    const isConfirmed = confirm(`Apakah Anda yakin ingin menukar ${rewardName} seharga ${cost.toLocaleString('id-ID')} Poin?`);

    if (isConfirmed) {
        // 3. Kurangi Poin
        const newPoin = currentPoin - cost;
        updatePoin(newPoin);

        // 4. Beri Feedback Sukses
        alert(`✅ SELAMAT! Anda berhasil menukar ${rewardName}. Sisa Poin Anda: ${newPoin.toLocaleString('id-ID')}. Mohon tunggu konfirmasi kode voucher dari admin.`);

        // --- Di sini adalah tempat Anda mengirim data ke server/API ---
        console.log(`Pencatatan Sisi Klien: User menukar ${rewardName}. Sisa Poin: ${newPoin}`);
    }
}

// =======================================================
// Listener (Panggilan Saat Halaman Tukar Reward Dimuat)
// =======================================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Tampilkan Poin Pengguna saat halaman dimuat
    updatePoin(getUserPoin());

    // 2. Tambahkan Event Listener ke semua tombol redeem
    const redeemButtons = document.querySelectorAll('.reward-card button');
    
    redeemButtons.forEach(button => {
        button.addEventListener('click', handleRedeem);
    });
});