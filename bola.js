const inputKeyboard = require("prompt-sync")({ sigint: true });

// 1. HITUNG LUAS PERMUKAAN BOLA
console.log("===[ Menu: Luas Bola ]===");
let radius1 = Number(inputKeyboard("Masukkan nilai jari-jari: "));

let nilaiPhi1 = (radius1 % 7 === 0) ? (22 / 7) : 3.14; 

let luasBola = nilaiPhi1 * (radius1 * radius1);
console.log("Hasil Luas Bola: " + luasBola + "\n");


// 2. HITUNG KELILING BOLA
console.log("===[ Menu: Keliling Bola ]===");
let radius2 = Number(inputKeyboard("Masukkan nilai jari-jari: "));

let nilaiPhi2 = (radius2 % 7 === 0) ? (22 / 7) : 3.14;

let kelilingBola = 2 * nilaiPhi2 * radius2;
console.log("Hasil Keliling Bola: " + kelilingBola + "\n");

// 3. HITUNG DIAMETER BOLA
console.log("===[ Menu: Diameter Bola ]===");
let radius3 = Number(inputKeyboard("Masukkan nilai jari-jari: "));

let diameterBola = radius3 * 2; // Dibalik dari 2 * r jadi r * 2
console.log("Hasil Diameter Bola: " + diameterBola);