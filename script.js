document.addEventListener("DOMContentLoaded", () => {
  const SLIDE_DURATION = 5000;
  const heroContainer = document.getElementById("hero-container");
  const heroBg = document.getElementById("hero-bg");
  const slideCounter = document.getElementById("slide-counter");
  const dots = Array.from(document.querySelectorAll(".slide-dot"));

  const slides = ["slide-1", "slide-2", "slide-3", "slide-4", "slide-5", "slide-6"];
  let currentIndex = 0;
  let remainingTime = SLIDE_DURATION;
  let lastTick = Date.now();
  let isPaused = false;

  // Preload keenam gambar agar pergantian mulus
  ["Cover.png", "Cover2.png", "Cover3.png", "Cover4.png", "Cover5.png", "Cover6.png"].forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  function restartDotAnimation(index) {
    dots.forEach((dot, idx) => {
      dot.classList.remove("active");
      const fill = dot.querySelector(".dot-fill");
      if (fill) {
        fill.style.animation = "none";
        void fill.offsetWidth; // trigger reflow agar animasi ulang dari 0%
        fill.style.animation = "";
      }
      if (idx === index) {
        dot.classList.add("active");
      }
    });
  }

  function goToSlide(index, resetTimer = true) {
    currentIndex = ((index % slides.length) + slides.length) % slides.length;

    if (heroBg) {
      heroBg.classList.remove("slide-1", "slide-2", "slide-3", "slide-4", "slide-5", "slide-6");
      heroBg.classList.add(slides[currentIndex]);
    }

    if (slideCounter) {
      slideCounter.textContent = `0${currentIndex + 1} / 0${slides.length}`;
    }

    restartDotAnimation(currentIndex);

    if (resetTimer) {
      remainingTime = SLIDE_DURATION;
      lastTick = Date.now();
    }
  }

  // Klik indikator untuk berpindah slide secara manual
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const targetIndex = Number(dot.dataset.index);
      if (!Number.isNaN(targetIndex)) {
        goToSlide(targetIndex, true);
      }
    });
  });

  // Jeda otomatis saat kursor berada di area teks atau tombol
  const pauseTargets = document.querySelectorAll(".text-box, .slide-controls");
  function setPaused(paused) {
    if (isPaused === paused) return;
    if (!paused) {
      lastTick = Date.now();
    }
    isPaused = paused;
    if (heroContainer) {
      heroContainer.classList.toggle("paused", isPaused);
    }
  }

  pauseTargets.forEach((el) => {
    el.addEventListener("mouseenter", () => setPaused(true));
    el.addEventListener("mouseleave", () => setPaused(false));
  });

  // Loop interval 5 detik yang sinkron dengan status jeda
  setInterval(() => {
    const now = Date.now();
    if (!isPaused) {
      remainingTime -= now - lastTick;
      if (remainingTime <= 0) {
        goToSlide(currentIndex + 1, false);
        remainingTime = SLIDE_DURATION;
      }
    }
    lastTick = now;
  }, 100);

  goToSlide(0, true);

  // 2. Toggle Menu Mobile
  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");

  if (menuBtn && navLinks) {
    const menuIcon = menuBtn.querySelector("i");

    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      const isOpen = navLinks.classList.contains("open");
      if (menuIcon) {
        menuIcon.className = isOpen ? "ri-close-line" : "ri-menu-line";
      }
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        if (menuIcon) {
          menuIcon.className = "ri-menu-line";
        }
      });
    });
  }

  // 3. Aksi tombol BELI SEKARANG
  const readNowBtn = document.getElementById("read-now-btn");
  if (readNowBtn) {
    readNowBtn.addEventListener("click", () => {
      alert("Membuka Operation Code: Eriko...");
    });
  }
});