const ambilData = require("prompt-sync")({ sigint: true });

// 1. PROSES HITUNG KELILING TRAPESIUM
console.log("◆◆◆ Hitung Keliling Trapesium ◆◆◆");

// Mengubah nama variabel alfabet (a, b, c, d) jadi lebih deskriptif
let sSatu  = Number(ambilData("Masukkan panjang sisi ke-1: "));
let sDua   = Number(ambilData("Masukkan panjang sisi ke-2: "));
let sTiga  = Number(ambilData("Masukkan panjang sisi ke-3: "));
let sEmpat = Number(ambilData("Masukkan panjang sisi ke-4: "));

let totalKeliling = sSatu + sDua + sTiga + sEmpat;
console.log("Hasil Keliling Trapesium = " + totalKeliling + "\n");

// 2. PROSES HITUNG LUAS TRAPESIUM
console.log("◆◆◆ Hitung Luas Trapesium ◆◆◆");

let sisiAtas  = Number(ambilData("Masukkan panjang sisi sejajar 1: "));
let sisiBawah = Number(ambilData("Masukkan panjang sisi sejajar 2: "));
let tTrapesium = Number(ambilData("Masukkan ukuran tinggi trapesium: "));

let totalLuas = 0.5 * (sisiAtas + sisiBawah) * tTrapesium;
console.log("Hasil Luas Trapesium = " + totalLuas);