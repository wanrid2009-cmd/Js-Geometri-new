const ambilInput = require("prompt-sync")({ sigint: true });

// 1. MENGHITUNG VOLUME LIMAS
console.log("--- Sesi: Hitung Volume Limas ---");

let luasAlasLimas = Number(ambilInput("Masukkan nilai luas alas: "));
let tinggiLimas   = Number(ambilInput("Masukkan nilai tinggi limas: "));

// Mengubah pecahan 1/3 menjadi pembagian 3
let totalVolume = (luasAlasLimas * tinggiLimas) / 3;

console.log("Hasil Volume Limas = " + totalVolume + "\n");

// 2. MENGHITUNG LUAS ALAS PERSEGI (UNTUK LIMAS)
console.log("--- Sesi: Hitung Luas Alas Persegi ---");

let sisiAlas = Number(ambilInput("Masukkan panjang sisi persegi: "));
let luasPersegi = sisiAlas * sisiAlas;

console.log("Hasil Luas Alas Persegi = " + luasPersegi);