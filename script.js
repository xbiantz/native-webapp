const form = document.getElementById('dataForm');
const htmlOutput = document.getElementById('htmlOutput');
const consoleOutput = document.getElementById('consoleOutput');
const cuacaOutput = document.getElementById('cuacaOutput');
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

const dataCuaca = {
    Samarinda: "Cerah, 32°C",
    Balikpapan: "Berawan, 29°C",
    Tenggarong: "Hujan ringan, 28°C"
};
const dataLog = [];

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const nama = form.nama.value.trim();
    const email = form.email.value.trim();
    const lokasi = form.lokasi.value;
    const pesan = form.pesan.value.trim();
    const nohp = form.noHp ? form.noHp.value.trim() : '-';
    const password = form.password ? form.password.value : '-';
    const tanggal = new Date();

    let cuaca = "Data cuaca tidak tersedia";
    if (lokasi && dataCuaca[lokasi]) {
        cuaca = dataCuaca[lokasi];
    }

    const tanggalStr = tanggal.toLocaleDateString('id-ID');
    const waktuStr = tanggal.toLocaleTimeString('id-ID');

    htmlOutput.innerHTML = `
<table border="1" cellpadding="6" style="border-collapse:collapse;width:100%;max-width:400px;">
    <tr><th>Field</th><th>Detail</th></tr>
    <tr><td>Nama</td><td>${nama}</td></tr>
    <tr><td>Email</td><td>${email}</td></tr>
    <tr><td>Nomor HP</td><td>${nohp}</td></tr>
    <tr><td>Password</td><td>${password}</td></tr>
    <tr><td>Lokasi</td><td>${lokasi || '-'}</td></tr>
    <tr><td>Cuaca</td><td>${cuaca}</td></tr>
    <tr><td>Pesan</td><td>${pesan || '-'}</td></tr>
    <tr><td>Tanggal</td><td>${tanggalStr}</td></tr>
    <tr><td>Waktu</td><td>${waktuStr}</td></tr>
</table>
    `.trim();

    cuacaOutput.textContent = lokasi ? `Cuaca di ${lokasi}: ${cuaca}` : "--- Cuaca akan tampil di sini ---";

    const logMsg = 
`Nama: ${nama}
Email: ${email}
Nomor HP: ${nohp}
Password: ${password}
Lokasi: ${lokasi || '-'}
Cuaca: ${cuaca}
Pesan: ${pesan || '-'}
Tanggal: ${tanggalStr}
Waktu: ${waktuStr}`;

    dataLog.push(logMsg);
    consoleOutput.textContent = dataLog.join('\n\n---------------------\n\n');
    console.log(logMsg);
});

togglePassword.addEventListener('click', function () {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    togglePassword.textContent = isPassword ? '🙈' : '👁️';
});