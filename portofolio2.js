// JavaScript untuk Portofolio Pinky - Versi Bootstrap Keren

// 1. Scroll Progress Bar
window.addEventListener("scroll", function () {
  const scrollTop = window.pageYOffset;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  document.getElementById("progress-bar").style.width = scrollPercent + "%";
});

// 2. Parallax Multilayer Effect
window.addEventListener("scroll", function () {
  const scrollTop = window.pageYOffset;

  // Layer 1: Kecepatan lambat (0.5x)
  document.querySelector(".layer-1").style.transform = `translateY(${
    scrollTop * 0.5
  }px)`;

  // Layer 2: Kecepatan sedang (0.3x)
  document.querySelector(".layer-2").style.transform = `translateY(${
    scrollTop * 0.3
  }px)`;

  // Layer 3: Kecepatan cepat (0.1x)
  document.querySelector(".layer-3").style.transform = `translateY(${
    scrollTop * 0.1
  }px)`;
});

// 3. Auto-Scroll ke Section Aktif (Highlight Nav)
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", function () {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100; // Offset untuk navbar fixed
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

// Smooth Scroll untuk Nav Links
navLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    const targetSection = document.querySelector(targetId);
    const offsetTop = targetSection.offsetTop - 70; // Offset untuk navbar
    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    });
  });
});

// 4. Modal untuk Gambar (Bootstrap Modal)
function setModalImage(src) {
  document.getElementById("modal-image").src = src;
}

// 5. Form Validation dan Submit
document
  .getElementById("contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    const name = this.querySelector('input[placeholder="Nama Lengkap"]').value;
    const email = this.querySelector('input[placeholder="Email"]').value;
    const subject = this.querySelector('input[placeholder="Subjek"]').value;
    const message = this.querySelector("textarea").value;

    if (name && email && subject && message) {
      // Simulasi kirim (ganti dengan API jika perlu)
      alert("Pesan berhasil dikirim! Terima kasih.");
      this.reset();
    } else {
      alert("Harap isi semua field.");
    }
  });

// 6. Animasi Fade-In saat Scroll (Opsional untuk Card)
const observerOptions = {
  threshold: 0.1,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

document.querySelectorAll(".card").forEach((card) => {
  card.style.opacity = 0;
  card.style.transform = "translateY(20px)";
  card.style.transition = "opacity 0.6s, transform 0.6s";
  observer.observe(card);
});

// 7. Dark Mode Toggle (Opsional, jika ingin tambah)
let darkMode = false;
document.addEventListener("keydown", function (e) {
  if (e.key === "d") {
    // Tekan 'D' untuk toggle dark mode
    darkMode = !darkMode;
    document.body.classList.toggle("dark-mode", darkMode);
  }
});
