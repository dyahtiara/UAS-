document
  .getElementById("contact-form")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Pesan berhasil dikirim! (Simulasi)");
    // Dalam dunia nyata, kirim data ke server atau layanan email.
  });
