const input = require("prompt-sync")({ sigint: true });

// PERHITUNGAN LUAS PERSEGI PANJANG
console.log("■■■ Menghitung Luas Persegi Panjang ■■■");

let p_ruang = Number(input("Masukkan panjang (p): "));
let l_ruang = Number(input("Masukkan lebar (l): "));

let hasilLuas = p_ruang * l_ruang;
console.log("Total Luas = " + hasilLuas + "\n");

// PERHITUNGAN KELILING PERSEGI PANJANG
console.log("■■■ Menghitung Keliling Persegi Panjang ■■■");

let pjgBaru = Number(input("Masukkan nilai panjang: "));
let lbrBaru = Number(input("Masukkan nilai lebar: "));

let hasilKeliling = (2 * pjgBaru) + (2 * lbrBaru);
console.log("Total Keliling = " + hasilKeliling);