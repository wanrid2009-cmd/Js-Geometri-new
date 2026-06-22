const ambilInput = require("prompt-sync")({ sigint: true });

// 1. PROSES HITUNG VOLUME PRISMA SEGITIGA
console.log("<<< Hitung Volume Prisma Segitiga >>>");

let aSegitiga = Number(ambilInput("Masukkan panjang alas segitiga: "));
let tSegitiga = Number(ambilInput("Masukkan tinggi segitiga: "));
let tPrisma    = Number(ambilInput("Masukkan tinggi prisma: "));

let volumePrisma = (aSegitiga * tSegitiga * tPrisma) / 2;
console.log("Volume prisma = " + volumePrisma + "\n");

// 2. PROSES HITUNG LUAS PERMUKAAN PRISMA
console.log("<<< Hitung Luas Permukaan Prisma Segitiga >>>");

let aSegitiga2 = Number(ambilInput("Masukkan panjang alas segitiga: "));
let tSegitiga2 = Number(ambilInput("Masukkan tinggi segitiga: "));

let sA = Number(ambilInput("Masukkan ukuran Sisi Segitiga A: "));
let sB = Number(ambilInput("Masukkan ukuran Sisi Segitiga B: "));
let sC = Number(ambilInput("Masukkan ukuran Sisi Segitiga C: "));

let tPrisma2 = Number(ambilInput("Masukkan tinggi prisma: "));

let kelilingAlas = sA + sB + sC;
let lpPrisma = (aSegitiga2 * tSegitiga2) + (kelilingAlas * tPrisma2);

console.log("Luas permukaan prisma = " + lpPrisma);