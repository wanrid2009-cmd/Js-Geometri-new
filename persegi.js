const ambilData = require("prompt-sync")({ sigint: true });

// MENENTUKAN LUAS PERSEGI
console.log("[ Sesi: Luas Persegi ]");
let sisiLuas = Number(ambilData("Input panjang sisi persegi: "));

let hasilLuas = Math.pow(sisiLuas, 2);
console.log("Luas persegi = " + hasilLuas + "\n");

// MENENTUKAN KELILING PERSEGI
console.log("[ Sesi: Keliling Persegi ]");
let sisiKeliling = Number(ambilData("Input panjang sisi persegi: "));

// Mengubah urutan dari (sisi * 4) menjadi (4 * sisi)
let hasilKeliling = 4 * sisiKeliling;
console.log("Keliling persegi = " + hasilKeliling);