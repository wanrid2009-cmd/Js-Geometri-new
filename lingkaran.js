const dapatkanInput = require("prompt-sync")({ sigint: true });

// 1. MENGHITUNG LUAS LINGKARAN
console.log("(( Menu: Luas Lingkaran ))");
let r1 = Number(dapatkanInput("Masukkan panjang jari-jari: "));

let nilaiPhi1 = (r1 % 7 === 0) ? 22/7 : 3.14;

// Mengganti r ** 2 dengan perkalian manual (r1 * r1)
let luasLingkaran = nilaiPhi1 * (r1 * r1);
console.log("Hasil Luas Lingkaran = " + luasLingkaran + "\n");

// 2. MENGHITUNG KELILING LINGKARAN
console.log("(( Menu: Keliling Lingkaran ))");
let r2 = Number(dapatkanInput("Masukkan panjang jari-jari: "));

let nilaiPhi2 = (r2 % 7 === 0) ? 22/7 : 3.14;

let kelilingLingkaran = 2 * nilaiPhi2 * r2;
console.log("Hasil Keliling Lingkaran = " + kelilingLingkaran + "\n");

// 3. MENGHITUNG DIAMETER LINGKARAN
console.log("(( Menu: Diameter Lingkaran ))");
let r3 = Number(dapatkanInput("Masukkan panjang jari-jari: "));

// Membalik urutan perkalian rumus diameter dari 2 * r menjadi r * 2
let diameterLingkaran = r3 * 2;
console.log("Hasil Diameter Lingkaran = " + diameterLingkaran);