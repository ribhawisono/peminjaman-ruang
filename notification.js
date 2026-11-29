const riwayatNotifikasi = [];

function tampilkanNotifikasi(pesan, tipe = "info") {
  const notifArea = document.getElementById("notif-area");
  let warnaLatar = "#e0f2fe";
  let warnaTeks = "#075985";

  if (tipe === "success") {
    warnaLatar = "#dcfce7";
    warnaTeks = "#166534";
  } else if (tipe === "error") {
    warnaLatar = "#fee2e2";
    warnaTeks = "#991b1b";
  }

  if (notifArea) {
    notifArea.innerHTML = `
      <div style="padding: 10px; margin-bottom: 10px; background: ${warnaLatar}; color: ${warnaTeks}; border: 1px solid ${warnaTeks};">
        <strong>[${tipe.toUpperCase()}]</strong> ${pesan}
      </div>
    `;
  }

  const waktu = new Date().toLocaleTimeString("id-ID");
  riwayatNotifikasi.unshift(`[${waktu}] ${pesan}`);
  renderLogNotifikasi();
}

function renderLogNotifikasi() {
  const wadahLog = document.getElementById("log-notifikasi");
  if (!wadahLog) return;

  wadahLog.innerHTML = riwayatNotifikasi
    .map((item) => `<li>${item}</li>`)
    .join("");
}