const dapatkanInput = require("prompt-sync")({ sigint: true });

// 1. PROSES HITUNG LUAS LAYANG-LAYANG
console.log("..:: Menghitung Luas Layang-Layang ::..");

let diagSatu = Number(dapatkanInput("Input panjang Diagonal 1: "));
let diagDua  = Number(dapatkanInput("Input panjang Diagonal 2: "));

// Mengubah format 1/2 * d1 * d2 menjadi (d1 * d2) / 2
let luasLayang = (diagSatu * diagDua) / 2;
console.log("Luas total = " + luasLayang + "\n");

// 2. PROSES HITUNG KELILING LAYANG-LAYANG
console.log("..:: Menghitung Keliling Layang-Layang ::..");

let sisiA = Number(dapatkanInput("Input ukuran Sisi Pendek (s1): "));
let sisiB = Number(dapatkanInput("Input ukuran Sisi Panjang (s2): "));

// Membongkar rumus 2 * (s1 + s2) menjadi penjumlahan mandiri ke empat sisinya
let kelilingLayang = sisiA + sisiA + sisiB + sisiB;
console.log("Keliling total = " + kelilingLayang);