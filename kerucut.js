const input = require("prompt-sync")({ sigint: true });

// 1. MENGHITUNG VOLUME KERUCUT
console.log("<<< Hitung Volume Kerucut >>>");
let rAlas = Number(input("Masukkan jari-jari alas: "));
let tKerucut = Number(input("Masukkan tinggi kerucut: "));

let phi1 = (rAlas % 7 === 0) ? 22/7 : 3.14;

// Rumus 1/3 diganti dengan membagi 3 di akhir operasi
let volKerucut = (phi1 * rAlas * rAlas * tKerucut) / 3;
console.log("Volume kerucut = " + volKerucut + "\n");

// 2. MENGHITUNG LUAS SELIMUT KERUCUT
console.log("<<< Hitung Luas Selimut Kerucut >>>");
let rSelimut = Number(input("Masukkan jari-jari alas: "));
let sPelukis = Number(input("Masukkan garis pelukis: "));

let phi2 = (rSelimut % 7 === 0) ? 22/7 : 3.14;

let luasSelimut = phi2 * rSelimut * sPelukis;
console.log("Luas selimut kerucut = " + luasSelimut + "\n");


// 3. MENGHITUNG LUAS PERMUKAAN KERUCUT
console.log("<<< Hitung Luas Permukaan Kerucut >>>");
let rPermu = Number(input("Masukkan jari-jari alas: "));
let sPermu = Number(input("Masukkan garis pelukis: "));

let phi3 = (rPermu % 7 === 0) ? 22/7 : 3.14;

// Menjabarkan rumus phi * r * (r + s) menjadi (phi * r * r) + (phi * r * s)
let lpKerucut = (phi3 * rPermu * rPermu) + (phi3 * rPermu * sPermu);
console.log("Luas permukaan kerucut = " + lpKerucut);