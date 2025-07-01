// ambil semua elemen yg dibutuhin
const hariElement = document.getElementById('hari');
const jamElement = document.getElementById('jam');
const menitElement = document.getElementById('menit');
const detikElement = document.getElementById('detik');

const inputJam = document.getElementById('input-jam');
const inputMenit = document.getElementById('input-menit');
const inputDetik = document.getElementById('input-detik');

const tombolMulai = document.getElementById('tombol-mulai');

// tambahan tombol baru
const tombolReset = document.createElement('button');
tombolReset.textContent = "Reset";
tombolReset.style.marginLeft = "10px";
tombolReset.style.backgroundColor = "#e53935";
tombolReset.style.border = "none";
tombolReset.style.color = "#fff";
tombolReset.style.borderRadius = "6px";
tombolReset.style.padding = "10px 20px";
tombolReset.style.cursor = "pointer";

const tombolPause = document.createElement('button');
tombolPause.textContent = "Pause";
tombolPause.style.marginLeft = "10px";
tombolPause.style.backgroundColor = "#fbc02d";
tombolPause.style.border = "none";
tombolPause.style.color = "#000";
tombolPause.style.borderRadius = "6px";
tombolPause.style.padding = "10px 20px";
tombolPause.style.cursor = "pointer";

document.querySelector('.tempat-input').appendChild(tombolPause);
document.querySelector('.tempat-input').appendChild(tombolReset);

let hitunganMundurBerkurang; // buat nyimpen intervalnya
let waktuSisa = 0;            // nyimpen waktu sisa kalo dipause
let lagiJalan = false;        // buat cek apakah lagi jalan

// fungsi buat mulai timer
function mulaiWaktu() {
    // ambil nilai input user, kalo kosong ya diisi 0
    let jam = parseInt(inputJam.value) || 0;
    let menit = parseInt(inputMenit.value) || 0;
    let detik = parseInt(inputDetik.value) || 0;

    // ubah semua jadi detik
    waktuSisa = jam * 3600 + menit * 60 + detik;

    // kalo gak masukin apa-apa ya stop aja
    if (waktuSisa <= 0) {
        tampilkanPesan("⚠️ Isi waktunya dulu lah");
        return;
    }

    // kosongin input biar gak bisa diedit pas jalan
    inputJam.value = '';
    inputMenit.value = '';
    inputDetik.value = '';

    // disable tombol biar gak diklik terus
    tombolMulai.disabled = true;
    tombolMulai.textContent = "Jalan...";

    // mulai jalanin intervalnya
    jalaninTimer();
}

// ini fungsi inti yg jalan tiap detik
function jalaninTimer() {
    lagiJalan = true;
    hitunganMundurBerkurang = setInterval(() => {
        const hari = Math.floor(waktuSisa / 86400);
        const jam = Math.floor((waktuSisa % 86400) / 3600);
        const menit = Math.floor((waktuSisa % 3600) / 60);
        const detik = waktuSisa % 60;

        // update tampilan
        hariElement.textContent = hari.toString().padStart(2, '0');
        jamElement.textContent = jam.toString().padStart(2, '0');
        menitElement.textContent = menit.toString().padStart(2, '0');
        detikElement.textContent = detik.toString().padStart(2, '0');

        waktuSisa--; // kurangi waktu sisa

        // kalo udah abis waktunya
        if (waktuSisa < 0) {
            clearInterval(hitunganMundurBerkurang);
            tampilkanPesan("⏰ Waktu habis, brayy!");
            bunyiBeep();
            tombolMulai.disabled = false;
            tombolMulai.textContent = "Mulai";
            lagiJalan = false;
        }
    }, 1000);
}

// buat nampilin pesan di bawah kontainer
function tampilkanPesan(teks) {
    let notif = document.createElement("div");
    notif.textContent = teks;
    notif.style.padding = "12px";
    notif.style.backgroundColor = "#ffefc2";
    notif.style.color = "#333";
    notif.style.border = "1px solid #ffd86b";
    notif.style.borderRadius = "6px";
    notif.style.marginTop = "15px";
    notif.style.fontWeight = "bold";
    notif.style.animation = "fadein 0.5s ease";
    document.querySelector(".kontener").appendChild(notif);
    setTimeout(() => notif.remove(), 3000);
}

// bunyi beep kalo udah selesai
function bunyiBeep() {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(1000, audioCtx.currentTime);
    oscillator.connect(audioCtx.destination);
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.2);
}

// kalo tombol MULAI diklik
tombolMulai.addEventListener('click', () => {
    clearInterval(hitunganMundurBerkurang); // biar gak dobel
    mulaiWaktu();
});

// tombol PAUSE / LANJUT
tombolPause.addEventListener('click', () => {
    if (lagiJalan) {
        // kalo lagi jalan, ya pause dulu
        clearInterval(hitunganMundurBerkurang);
        tombolPause.textContent = "Lanjut";
        lagiJalan = false;
    } else {
        // kalo udah dipause, ya lanjut lagi
        jalaninTimer();
        tombolPause.textContent = "Pause";
    }
});

// tombol RESET buat balikin semuanya
tombolReset.addEventListener('click', () => {
    clearInterval(hitunganMundurBerkurang);
    waktuSisa = 0;
    lagiJalan = false;
    tombolMulai.disabled = false;
    tombolMulai.textContent = "Mulai";
    tombolPause.textContent = "Pause";

    // reset tampilan waktu ke 00 semua
    hariElement.textContent = "00";
    jamElement.textContent = "00";
    menitElement.textContent = "00";
    detikElement.textContent = "00";
});
