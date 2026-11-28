class PenyimpananData{
  simpan(namaFile, isi){
    throw Error (`Method simpan() wajib diimplementasikan!`)
  }
}

class SimpanLokal extends PenyimpananData{
  constructor(nama){
    super()
    this.nama=nama}
  simpan(namaFile, isi){
    console.log(`[LOKAL] ${this.nama} menyimpan ${namaFile} -> ${isi}`)
  }
}
class SimpanCloud extends PenyimpananData{
  constructor(nama){
    super()
    this.nama=nama}
  simpan(namaFile, isi){
    console.log(`[CLOUD] ${this.nama} menyimpan ${namaFile} -> ${isi}`)
  }
}

class FlashdiskRusak extends PenyimpananData{
  constructor(nama){
    super()
    this.nama=nama}
}

class LayananLaporan{
  constructor(penyimpanan){
    LayananLaporan.validasi(penyimpanan);
    this.penyimpanan = penyimpanan;
  }

  static validasi(penyimpanan) {
    if (!(penyimpanan instanceof PenyimpananData)) {
      throw new Error("Penyimpanan harus turunan PenyimpananData!");
    }
  }

  gantiPenyimpanan(penyimpananBaru) {
    LayananLaporan.validasi(penyimpananBaru);
    this.penyimpanan = penyimpananBaru;
    console.log(`[INFO] Penyimpanan diganti ke ${this.penyimpanan.nama}.`);
  }

  buatLaporan(npm, nilai) {
    console.log(`[LAPORAN] Nilai ${npm} = ${nilai}`);
    this.penyimpanan.simpan(`nilai_${npm}.txt`, `nilai ${nilai}`);
  }
}

console.log("=== GRADE REPORT STORAGE SERVICE ===");

let layanan;

try {
  const lokal = new SimpanLokal("Lokal_3346");
  layanan = new LayananLaporan(lokal);
  layanan.buatLaporan("230711001", 85);
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  const cloud = new SimpanCloud("Cloud_3346");
  layanan.gantiPenyimpanan(cloud);
  layanan.buatLaporan("230711002", 92);
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  const flashdisk = new FlashdiskRusak("Flashdisk_3346");
  layanan.gantiPenyimpanan(flashdisk);
  layanan.buatLaporan("230711003", 78);
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  const layananGagal = new LayananLaporan({ simpan() {} });
} catch (error) {
  console.log("[GAGAL] " + error.message);
}