const input = require("prompt-sync")({ sigint: true });

// HITUNG LUAS JAJAR GENJANG
console.log("-> Hitung Luas Jajar Genjang <-");

let alasJG   = Number(input("Masukkan panjang alas: "));
let tinggiJG = Number(input("Masukkan ukuran tinggi: "));

// Rumus luas standar
let totalLuas = alasJG * tinggiJG;
console.log("Luas jajar genjang = " + totalLuas + "\n");



// HITUNG KELILING JAJAR GENJANG
console.log("-> Hitung Keliling Jajar Genjang <-");

let sAlas   = Number(input("Masukkan nilai alas: "));
let sMiring = Number(input("Masukkan nilai sisi miring: "));

// Rumus keliling dijabarkan (2 * alas + 2 * sisi miring)
let totalKeliling = (2 * sAlas) + (2 * sMiring);
console.log("Keliling jajar genjang = " + totalKeliling);