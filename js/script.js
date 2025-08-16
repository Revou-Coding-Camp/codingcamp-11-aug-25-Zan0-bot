document.getElementById("messageForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let nama = document.getElementById("nama").value;
    let tanggal = document.getElementById("tanggal").value;
    let gender = document.querySelector("input[name='gender']:checked")?.value;
    let pesan = document.getElementById("pesan").value;

    let waktu = new Date();

    document.getElementById("output").innerHTML = `
      <p><strong>Current time :</strong> ${waktu}</p>
      <p><strong>Nama :</strong> ${nama}</p>
      <p><strong>Tanggal Lahir :</strong> ${tanggal}</p>
      <p><strong>Jenis Kelamin :</strong> ${gender}</p>
      <p><strong>Pesan :</strong> ${pesan}</p>
    `;
});