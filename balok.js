const input = require("prompt-sync")({ sigint: true });

// 1. Rumus-Rumus Perhitungan Balok (Dibuat jadi fungsi terpisah)
const hitungVolBalok = (panjang, lebar, tinggi) => panjang * lebar * tinggi;

const hitungLuasPermukaanBalok = (p, l, t) => {
    return 2 * (p * l + p * t + l * t);
};

const hitungKelilingBalok = (p, l, t) => 4 * (p + l + t);

// 2. Fungsi Utama untuk Menjalankan Program
function jalankanAplikasiBalok() {
    // --- SESI 1: MENGHITUNG VOLUME ---
    console.log(">> PROGRAM HITUNG VOLUME BALOK <<");
    const valPanjang = Number(input("Input nilai Panjang (cm): "));
    const valLebar   = Number(input("Input nilai Lebar (cm): "));
    const valTinggi  = Number(input("Input nilai Tinggi (cm): "));
    
    const hasilVolume = hitungVolBalok(valPanjang, valLebar, valTinggi);
    console.log(`Hasil Volume Balok = ${hasilVolume} cm³\n`);

    // --- SESI 2: MENGHITUNG LUAS PERMUKAAN ---
    console.log(">> PROGRAM HITUNG LUAS PERMUKAAN BALOK <<");
    const p_lp = Number(input("Masukkan ukuran Panjang: "));
    const l_lp = Number(input("Masukkan ukuran Lebar: "));
    const t_lp = Number(input("Masukkan ukuran Tinggi: "));
    
    const hasilLP = hitungLuasPermukaanBalok(p_lp, l_lp, t_lp);
    console.log(`Hasil Luas Permukaan = ${hasilLP}\n`);

    // --- SESI 3: MENGHITUNG KELILING ---
    console.log(">> PROGRAM HITUNG KELILING BALOK <<");
    const p_kel = Number(input("Berapa Panjang balok?: "));
    const l_kel = Number(input("Berapa Lebar balok?: "));
    const t_kel = Number(input("Berapa Tinggi balok?: "));
    
    const hasilKeliling = hitungKelilingBalok(p_kel, l_kel, t_kel);
    console.log(`Hasil Keliling Balok = ${hasilKeliling}\n`);
}

// Jalankan program
jalankanAplikasiBalok();