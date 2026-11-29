function cekValidasiJadwal(dataBaru, daftarExisting) {
  // 1. Pastikan semua field terisi
  if (!dataBaru.nama || !dataBaru.ruang || !dataBaru.tanggal) {
    return {
      valid: false,
      pesan: "Validasi Gagal: Nama mahasiswa, ruang, dan tanggal wajib diisi!"
    };
  }

  // 2. Validasi tanggal tidak boleh sebelum hari ini
  const sekarang = new Date();
  const tahun = sekarang.getFullYear();
  const bulan = String(sekarang.getMonth() + 1).padStart(2, "0");
  const hari = String(sekarang.getDate()).padStart(2, "0");
  const hariIni = `${tahun}-${bulan}-${hari}`;

  if (dataBaru.tanggal < hariIni) {
    return {
      valid: false,
      pesan: "Validasi Gagal: Tanggal peminjaman tidak boleh tanggal yang sudah lewat!"
    };
  }

  // 3. Cek bentrok jadwal (ruang sama & tanggal sama)
  const bentrok = daftarExisting.find(
    (item) => item.ruang === dataBaru.ruang && item.tanggal === dataBaru.tanggal
  );

  if (bentrok) {
    return {
      valid: false,
      pesan: `Jadwal Bentrok! ${dataBaru.ruang} pada tanggal ${dataBaru.tanggal} sudah dipinjam oleh ${bentrok.nama}.`
    };
  }

  return { valid: true, pesan: "Jadwal tersedia." };
}