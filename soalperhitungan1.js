const ambilNilai = require("prompt-sync")();

let nilaiA = Number(ambilNilai("Masukkan nilai x: "));
let nilaiB = Number(ambilNilai("Masukkan nilai y: "));
let nilaiC = Number(ambilNilai("Masukkan nilai z: "));

let hasilK = nilaiA - nilaiC + nilaiB;

// (x * y) - (z + x) dibongkar kurung belakangnya menjadi: (x * y) - z - x
let hasilJ = (nilaiA * nilaiB) - nilaiC - nilaiA;

console.log("Nilai K = " + hasilK);
console.log("Nilai J = " + hasilJ);