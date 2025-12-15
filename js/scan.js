const user = JSON.parse(localStorage.getItem("user"));
const jenis = localStorage.getItem("jenisSampah");


if (!user || !jenis) window.location.href = "index.html";


const poinMap = {
PLASTIK: 20,
KERTAS: 15,
LOGAM: 30,
ORGANIK: 10
};


const statusEl = document.getElementById("status");
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(frequency, type, duration) {
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);

    gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration / 1000);

    oscillator.start();
    setTimeout(() => oscillator.stop(), duration);
}

function playSuccessSound() {
    playSound(600, 'sine', 200);
    setTimeout(() => playSound(800, 'sine', 200), 100);
}

function playErrorSound() {
    playSound(200, 'square', 300);
}

function onScanSuccess(text) {
    statusEl.classList.remove('success', 'error', 'scanning');
    void statusEl.offsetWidth; // Trigger reflow to restart animation

    if (text === "BIN_" + jenis) {
        user.poin += poinMap[jenis];
        localStorage.setItem("user", JSON.stringify(user));
        statusEl.innerHTML = `<i class="fas fa-check-circle"></i> Sampah sesuai! +${poinMap[jenis]} poin`;
        statusEl.classList.add('success');
        playSuccessSound();
    } else {
        statusEl.innerHTML = `<i class="fas fa-times-circle"></i> Sampah tidak sesuai tempatnya`;
        statusEl.classList.add('error');
        playErrorSound();
    }
}


new Html5Qrcode("reader").start(
{ facingMode: "environment" },
{ fps: 10, qrbox: 250 },
onScanSuccess
);