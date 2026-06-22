const ambilData = require("prompt-sync")({ sigint: true });

// 1. PROSES HITUNG LUAS SEGITIGA
console.log("/// Hitung Luas Segitiga ///");

let alasSegi  = Number(ambilData("Masukkan panjang alas: "));
let tinggiSegi = Number(ambilData("Masukkan tinggi segitiga: "));

// Mengubah pecahan 1/2 menjadi desimal 0.5
let totalLuas = 0.5 * alasSegi * tinggiSegi;
console.log("Hasil Luas Segitiga = " + totalLuas + "\n");

// 2. PROSES HITUNG KELILING SEGITIGA
console.log("/// Hitung Keliling Segitiga ///");

let sisiA = Number(ambilData("Masukkan panjang Sisi A: "));
let sisiB = Number(ambilData("Masukkan panjang Sisi B: "));
let sisiC = Number(ambilData("Masukkan panjang Sisi C: "));

let totalKeliling = sisiA + sisiB + sisiC;

console.log("Hasil Keliling Segitiga = " + totalKeliling);