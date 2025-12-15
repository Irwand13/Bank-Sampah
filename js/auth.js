function login() {
const nama = document.getElementById("nama").value;
const role = document.getElementById("role").value;


if (!nama) return alert("Nama wajib diisi");


const user = {
nama: nama,
role: role,
poin: 0
};


localStorage.setItem("user", JSON.stringify(user));


if (role === "admin") {
window.location.href = "admin.html";
} else {
window.location.href = "pilih.html";
}
}