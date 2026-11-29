const AKUN_MAHASISWA = [
  { nim: "2023001", password: "123", nama: "Ridho" },
  { nim: "2023002", password: "123", nama: "Budi" }
];

function kirimNotifikasi(pesan, tipe = "info") {
  if (typeof tampilkanNotifikasi === "function") {
    tampilkanNotifikasi(pesan, tipe);
  } else {
    alert(pesan);
  }
}

function renderLogin() {
  const userAktif = JSON.parse(localStorage.getItem("userLogin"));
  const loginBox = document.getElementById("login-box");
  const kontenUtama = document.getElementById("konten-utama");

  if (userAktif) {
    loginBox.innerHTML = `
      <p>
        Login sebagai: <strong>${userAktif.nama} (${userAktif.nim})</strong>
        <button type="button" onclick="logout()">Logout</button>
      </p>
      <hr>
    `;
    kontenUtama.style.display = "block";

    const inputNama = document.getElementById("nama-mahasiswa");
    if (inputNama) inputNama.value = userAktif.nama;
  } else {
    loginBox.innerHTML = `
      <h2>Login Mahasiswa</h2>
      <label>NIM</label>
      <input type="text" id="login-nim" placeholder="Contoh: 2023001">
      <br><br>
      <label>Password</label>
      <input type="password" id="login-password" placeholder="Contoh: 123">
      <br><br>
      <button type="button" onclick="prosesLogin()">Masuk</button>
    `;
    kontenUtama.style.display = "none";
  }
}

function prosesLogin() {
  const nim = document.getElementById("login-nim").value.trim();
  const password = document.getElementById("login-password").value.trim();

  const akun = AKUN_MAHASISWA.find(
    (item) => item.nim === nim && item.password === password
  );

  if (!akun) {
    kirimNotifikasi("Login gagal! NIM atau password salah.", "error");
    return;
  }

  localStorage.setItem("userLogin", JSON.stringify(akun));
  kirimNotifikasi(`Selamat datang, ${akun.nama}!`, "success");
  renderLogin();
}

function logout() {
  localStorage.removeItem("userLogin");
  kirimNotifikasi("Anda berhasil logout.", "info");
  renderLogin();
}

document.addEventListener("DOMContentLoaded", renderLogin);