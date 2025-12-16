const user = JSON.parse(localStorage.getItem("user"));
if (!user || user.role !== "admin") location.href = "index.html";


document.getElementById("data").innerHTML = `
<p>Admin: ${user.nama}</p>
<p>(Prototype) Data pengguna & poin tersimpan di LocalStorage</p>
`;
