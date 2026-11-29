let daftarPeminjaman = JSON.parse(localStorage.getItem("daftarPeminjaman")) || [];

function ajukanPeminjaman() {
  const nama = document.getElementById("nama-mahasiswa").value.trim();
  const ruang = document.getElementById("nama-ruang").value;
  const tanggal = document.getElementById("tanggal-peminjaman").value;

  const dataBaru = {
    id: Date.now(),
    nama,
    ruang,
    tanggal,
    status: "Diajukan"
  };

  // Gunakan modul validasi jadwal jika sudah tersedia (Putaran 3)
  if (typeof cekValidasiJadwal === "function") {
    const hasil = cekValidasiJadwal(dataBaru, daftarPeminjaman);
    if (!hasil.valid) {
      kirimNotifikasi(hasil.pesan, "error");
      return;
    }
  } else if (!nama || !tanggal) {
    kirimNotifikasi("Nama mahasiswa dan tanggal peminjaman wajib diisi!", "error");
    return;
  }

  daftarPeminjaman.push(dataBaru);
  localStorage.setItem("daftarPeminjaman", JSON.stringify(daftarPeminjaman));
  renderStatusPengajuan();
  document.getElementById("tanggal-peminjaman").value = "";
  kirimNotifikasi(`Pengajuan peminjaman ${ruang} pada ${tanggal} berhasil!`, "success");
}

function hapusPengajuan(id) {
  daftarPeminjaman = daftarPeminjaman.filter((item) => item.id !== id);
  localStorage.setItem("daftarPeminjaman", JSON.stringify(daftarPeminjaman));
  renderStatusPengajuan();
  kirimNotifikasi("Pengajuan peminjaman telah dibatalkan.", "info");
}

function renderStatusPengajuan() {
  const wadah = document.getElementById("status-pengajuan");
  if (!wadah) return;

  if (daftarPeminjaman.length === 0) {
    wadah.innerHTML = "<p>Belum ada data pengajuan peminjaman.</p>";
    return;
  }

  const baris = daftarPeminjaman
    .map(
      (item, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${item.nama}</td>
        <td>${item.ruang}</td>
        <td>${item.tanggal}</td>
        <td>${item.status}</td>
        <td><button type="button" onclick="hapusPengajuan(${item.id})">Batalkan</button></td>
      </tr>
    `
    )
    .join("");

  wadah.innerHTML = `
    <table border="1" cellpadding="6" cellspacing="0">
      <thead>
        <tr>
          <th>No</th>
          <th>Nama Mahasiswa</th>
          <th>Nama Ruang</th>
          <th>Tanggal</th>
          <th>Status</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>${baris}</tbody>
    </table>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  const btnAjukan = document.getElementById("btn-ajukan");
  if (btnAjukan) {
    btnAjukan.addEventListener("click", ajukanPeminjaman);
  }
  renderStatusPengajuan();
});