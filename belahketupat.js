const ambilInput = require("prompt-sync")({ sigint: true });

// BAGIAN 1: PROSES HITUNG LUAS BELAH KETUPAT
console.log("--- Hitung Luas Belah Ketupat ---");

let diagonalSatu = +ambilInput("Masukkan ukuran Diagonal 1 : ");
let diagonalDua  = +ambilInput("Masukkan ukuran Diagonal 2 : ");

// Rumus dikalikan 0.5
let totalLuas = 0.5 * diagonalSatu * diagonalDua;

console.log("Hasil perhitungan luas = " + totalLuas + " cm\n");


// BAGIAN 2: PROSES HITUNG KELILING BELAH KETUPAT
console.log("--- Hitung Keliling Belah Ketupat ---");

let sisiMiring = +ambilInput("Masukkan nilai panjang Sisi : ");
let totalKeliling = 4 * sisiMiring;

console.log("Hasil perhitungan keliling = " + totalKeliling + " cm");