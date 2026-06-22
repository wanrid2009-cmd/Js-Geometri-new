const dapatkanInput = require("prompt-sync")({ sigint: true });

// HITUNG VOLUME KUBUS
console.log(":: Hitung Volume Kubus ::");
let sKubus = Number(dapatkanInput("Masukkan ukuran panjang sisi: "));

// Mengganti pangkat s ** 3 dengan perkalian manual 3 kali
let hasilVolume = sKubus * sKubus * sKubus;
console.log("Volume kubus = " + hasilVolume + " cm³\n");

// HITUNG LUAS PERMUKUAN KUBUS
console.log(":: Hitung Luas Permukaan Kubus ::");
let sPermukaan = Number(dapatkanInput("Masukkan ukuran panjang sisi: "));

let hasilLuasPermukaan = 6 * (sPermukaan * sPermukaan);
console.log("Luas permukaan kubus = " + hasilLuasPermukaan);