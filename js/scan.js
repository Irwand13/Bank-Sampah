const user = JSON.parse(localStorage.getItem("user"));
const jenis = localStorage.getItem("jenisSampah");


if (!user || !jenis) window.location.href = "index.html";


const poinMap = {
PLASTIK: 20,
KERTAS: 15,
LOGAM: 30,
ORGANIK: 10
};


function onScanSuccess(text) {
if (text === "BIN_" + jenis) {
user.poin += poinMap[jenis];
localStorage.setItem("user", JSON.stringify(user));
document.getElementById("status").innerText =
`✔ Sampah sesuai! +${poinMap[jenis]} poin`;
} else {
document.getElementById("status").innerText =
"❌ Sampah tidak sesuai tempatnya";
}
}


new Html5Qrcode("reader").start(
{ facingMode: "environment" },
{ fps: 10, qrbox: 250 },
onScanSuccess
);