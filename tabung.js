const ambilInput = require("prompt-sync")({ sigint: true });

// 1. PROSES HITUNG VOLUME TABUNG
console.log("▲▲▲ Menu: Volume Tabung ▲▲▲");
let rTabung = Number(ambilInput("Masukkan ukuran jari-jari: "));
let tTabung = Number(ambilInput("Masukkan ukuran tinggi: "));

let phi1 = (rTabung % 7 === 0) ? 22/7 : 3.14;

// Mengganti r ** 2 dengan perkalian manual (rTabung * rTabung)
let hasilVolume = phi1 * (rTabung * rTabung) * tTabung;
console.log("Volume tabung = " + hasilVolume + "\n");

// 2. PROSES HITUNG LUAS PERMUKAAN TABUNG
console.log("▲▲▲ Menu: Luas Permukaan Tabung ▲▲▲");
let rTabung2 = Number(ambilInput("Masukkan ukuran jari-jari: "));
let tTabung2 = Number(ambilInput("Masukkan ukuran tinggi: "));

let phi2 = (rTabung2 % 7 === 0) ? 22/7 : 3.14;

// Membongkar rumus 2 * phi * r * (r + t) menjadi (2 * phi * r * r) + (2 * phi * r * t)
let hasilLP = (2 * phi2 * rTabung2 * rTabung2) + (2 * phi2 * rTabung2 * tTabung2);
console.log("Luas permukaan tabung = " + hasilLP);