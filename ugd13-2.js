const navigasi= {
  tampilkanRute(data){ console.log(`${this.nama} menampilkan rute ke ${data}.`)}
}

const autopilot = {
  aktifkanAutopilot(data){ console.log(`${this.nama} mengaktifkan autopilot menuju ${data}.`)}
}


const hiburan = {
  putarMusik(data){ console.log(`${this.nama} memutar musik ${data}.`)}
}


function applyCapabilities(Kelas, ...kemampuan){
  Object.assign(Kelas.prototype, ...kemampuan);
}

class MobilPremium {
  constructor(nama) {
    this.nama = nama;
  }
}

class MobilKota {
  constructor(nama) {
    this.nama = nama;
  }
}

applyCapabilities(MobilPremium, navigasi, autopilot, hiburan);
applyCapabilities(MobilKota, navigasi);

function jalankanTugas(perangkat, tugas , data){
  if (typeof perangkat[tugas] !== "function") {
    throw new Error(`${perangkat.nama} tidak mendukung ${tugas}()`);
  }
  perangkat[tugas](data);
}

console.log('=== SMART CAR FEATURE ROUTER ===');

const mobilPremium = new MobilPremium("Premium_3346");
const mobilKota = new MobilKota("MobilKota_3346");


try {
  jalankanTugas(mobilPremium, "tampilkanRute", "Kampus");
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  jalankanTugas(mobilPremium, "aktifkanAutopilot", "Bandara");
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  jalankanTugas(mobilKota, "tampilkanRute", "Kampus");
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  jalankanTugas(mobilKota, "aktifkanAutopilot", "Bandara");
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  jalankanTugas(mobilKota, "putarMusik", "Lagu Santai");
} catch (error) {
  console.log("[GAGAL] " + error.message);
}