/* =========================================
   LALBAUGCHA RAJA — main.js
   Vanilla interactions for the immersive site
   ========================================= */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----------- PRE-LOADER ----------- */
  const preloader = document.querySelector(".preloader");
  if (preloader) {
    window.addEventListener("load", () => {
      setTimeout(() => preloader.classList.add("gone"), 600);
    });
    // safety: never leave loader visible forever
    setTimeout(() => preloader.classList.add("gone"), 3000);
  }

  /* ----------- MOBILE NAV TOGGLE ----------- */
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navEl = document.querySelector(".nav");
  function setMenuOpen(open) {
    if (!navToggle || !navLinks) return;
    navLinks.classList.toggle("open", open);
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    navToggle.textContent = open ? "✕" : "☰";
    document.body.classList.toggle("nav-open", open);
  }
  if (navToggle && navLinks) {
    setMenuOpen(false);
    navToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setMenuOpen(!navLinks.classList.contains("open"));
    });
    // close when a nav link is clicked (mobile)
    navLinks.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => setMenuOpen(false));
    });
    // close when clicking outside the menu
    document.addEventListener("click", (e) => {
      if (!navLinks.classList.contains("open")) return;
      if (navEl && !navEl.contains(e.target)) setMenuOpen(false);
    });
    // close on Escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navLinks.classList.contains("open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
    // close if the viewport is resized above mobile breakpoint
    window.addEventListener("resize", () => {
      if (window.innerWidth > 1024 && navLinks.classList.contains("open")) {
        setMenuOpen(false);
      }
    });
  }

  /* ----------- ACTIVE NAV LINK ----------- */
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    const href = a.getAttribute("href");
    if (href === path || (path === "" && href === "index.html") ||
        (path === "/" && href === "index.html")) {
      a.classList.add("active");
    }
  });

  /* ----------- LENIS SMOOTH SCROLL ----------- */
  if (!prefersReducedMotion && window.Lenis) {
    const lenis = new window.Lenis({
      duration: 1.1,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false
    });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
  }

  /* ----------- INTERSECTION REVEAL ----------- */
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -10% 0px" });
    reveals.forEach(el => io.observe(el));
  }

  /* ----------- PARALLAX ON HERO ----------- */
  const heroLayers = document.querySelectorAll("[data-parallax]");
  if (heroLayers.length && !prefersReducedMotion) {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY;
          heroLayers.forEach(el => {
            const speed = parseFloat(el.dataset.parallax) || 0.3;
            el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
          });
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ----------- MARIGOLD PETALS ----------- */
  const petalsHost = document.querySelector(".petals");
  if (petalsHost && !prefersReducedMotion) {
    const COUNT = 14;
    for (let i = 0; i < COUNT; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      p.style.left = Math.random() * 100 + "%";
      p.style.animationDuration = (8 + Math.random() * 10) + "s";
      p.style.animationDelay = (Math.random() * 8) + "s";
      p.style.transform = `scale(${0.7 + Math.random() * 0.8})`;
      p.style.opacity = String(0.4 + Math.random() * 0.4);
      petalsHost.appendChild(p);
    }
  }

  /* ----------- VANILLA TILT ----------- */
  if (window.VanillaTilt && !prefersReducedMotion) {
    const tiltables = document.querySelectorAll(".tilt-card");
    if (tiltables.length) {
      window.VanillaTilt.init(tiltables, {
        max: 6,
        speed: 600,
        glare: true,
        "max-glare": 0.18,
        perspective: 1400,
        scale: 1.01
      });
    }
  }

  /* ----------- GLIGHTBOX ----------- */
  if (window.GLightbox) {
    window.GLightbox({ selector: ".glightbox", touchNavigation: true, loop: true });
  }

  /* ----------- LOTTIE DIYA (if available) ----------- */
  // We render a CSS-animated SVG by default. If the user adds a Lottie file later,
  // it can be loaded into [data-lottie="diya"] via lottie-web.

  /* ----------- SHANKH (conch) sound trigger ----------- */
  const shankhBtn = document.querySelector(".darshan-toggle");
  let shankhAudio;
  if (shankhBtn) {
    shankhBtn.addEventListener("click", () => {
      if (!shankhAudio) {
        // Embedded short shankh sound — fallback: try local file if present
        shankhAudio = new Audio("assets/audio/shankh.mp3");
        shankhAudio.preload = "auto";
      }
      shankhBtn.classList.add("playing");
      shankhAudio.currentTime = 0;
      const playPromise = shankhAudio.play();
      if (playPromise && playPromise.catch) {
        playPromise.catch(() => {
          // No audio file present — that's fine, the click still acts as "consent"
        });
      }
      setTimeout(() => shankhBtn.classList.remove("playing"), 2000);
    });
  }

  /* ----------- AARTI REMINDER (.ics download) ----------- */
  document.querySelectorAll(".aarti-reminder").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const name = btn.dataset.name || "Aarti";
      const time = btn.dataset.time || "07:00";          // HH:MM
      const date = btn.dataset.date || todayPlus(0);     // YYYYMMDD
      const ics = buildIcs(name, date, time);
      const blob = new Blob([ics], { type: "text/calendar" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = `${name.replace(/\s+/g, "-").toLowerCase()}.ics`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  });

  function todayPlus(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.getFullYear().toString() +
           String(d.getMonth() + 1).padStart(2, "0") +
           String(d.getDate()).padStart(2, "0");
  }

  function buildIcs(name, date, time) {
    const [hh, mm] = time.split(":");
    const dt = `${date}T${hh.padStart(2,"0")}${mm.padStart(2,"0")}00`;
    return `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Lalbaugcha Raja Tribute//EN
BEGIN:VEVENT
UID:${dt}-${name}@lalbaugcha-raja-tribute
DTSTAMP:${dt}
DTSTART:${dt}
DURATION:PT30M
SUMMARY:${name} — Lalbaugcha Raja
DESCRIPTION:Live aarti from Lalbaugcha Raja. Watch live on the Mandal's YouTube channel.
END:VEVENT
END:VCALENDAR`;
  }

  /* ----------- "TOP" smooth scroll for footer links ----------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    });
  });

  /* ----------- VIRTUAL POOJA (Sri Mandir-style devotee section) ----------- */
  const poojaSection = document.getElementById("virtual-pooja");
  if (poojaSection) {
    const bappa = document.getElementById("poojaBappa");
    const flowerOverlay = document.getElementById("flowerOverlay");
    const statusText = document.getElementById("poojaStatusText");
    const gantiEl = document.getElementById("gantiBell");
    const shankhEl = document.getElementById("shankhWave");

    /* Real recorded audio from Wikimedia Commons (CC-licensed),
       downloaded and shipped locally for reliability and offline use.
       Sources:
         ganti  — Bells of Versoix Protestant Temple (Wikimedia CC-BY-SA)
         shankh — Didgeridoo drone (Wikimedia CC-BY-SA), as conch substitute
         aarti  — Aarti Puja Ganpati Vandana chant (Wikimedia CC-BY-SA)
         flower — Trinity College Great Court chime (Wikimedia CC-BY-SA)
    */
    const audioFiles = {
      ganti:  "assets/audio/ganti.ogg",
      shankh: "assets/audio/shankh.ogg",
      aarti:  "assets/audio/aarti.ogg",
      flower: "assets/audio/flower.ogg"
    };
    /* Track every active audio clone PER action so we can stop them
       on a second tap of the same button. */
    const active = { ganti: [], shankh: [], aarti: [], flower: [] };
    const audioCache = {};
    function preload(name) {
      if (audioCache[name]) return audioCache[name];
      const a = new Audio(audioFiles[name]);
      a.preload = "auto";
      audioCache[name] = a;
      return a;
    }
    function playClip(name, volume, loop) {
      const a = preload(name).cloneNode();
      a.volume = volume == null ? 0.85 : volume;
      if (loop) a.loop = true;
      active[name].push(a);
      a.addEventListener("ended", () => {
        const i = active[name].indexOf(a);
        if (i >= 0) active[name].splice(i, 1);
      });
      const p = a.play();
      if (p && p.catch) p.catch(() => {});
      return a;
    }
    /* Stop every active clip for one action (or all). */
    function stopClips(name) {
      const list = active[name];
      if (!list) return;
      list.forEach(a => { try { a.pause(); a.currentTime = 0; } catch (e) {} });
      list.length = 0;
    }
    // Tab-close safety: stop everything if user navigates away
    window.addEventListener("pagehide", () => {
      Object.keys(active).forEach(stopClips);
    });

    function setStatus(text) { if (statusText) statusText.textContent = text; }

    function dropFlowers(count) {
      if (!flowerOverlay) return;
      const variants = ["", "rose", "white"];
      for (let i = 0; i < count; i++) {
        const f = document.createElement("span");
        f.className = "flower " + variants[Math.floor(Math.random() * variants.length)];
        f.style.left = (2 + Math.random() * 96) + "%";
        f.style.top = (-Math.random() * 8) + "%";
        f.style.animationDelay = (Math.random() * 2.0) + "s";
        f.style.animationDuration = (3.0 + Math.random() * 2.0) + "s";
        const size = 22 + Math.random() * 22;
        f.style.width = size + "px";
        f.style.height = size + "px";
        flowerOverlay.appendChild(f);
        setTimeout(() => f.remove(), 6000);
      }
    }

    function flashGanti() {
      if (!gantiEl) return;
      gantiEl.classList.remove("ringing");
      // force reflow so the animation restarts
      void gantiEl.offsetWidth;
      gantiEl.classList.add("ringing");
      setTimeout(() => gantiEl.classList.remove("ringing"), 1700);
    }

    function flashShankh() {
      if (!shankhEl) return;
      // Up to 3 expanding ripples for that "echo" feel
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          const w = shankhEl.cloneNode();
          w.id = "";
          w.className = "shankh-wave blowing";
          shankhEl.parentNode.appendChild(w);
          setTimeout(() => w.remove(), 2100);
        }, i * 350);
      }
    }

    /* Per-action state. Each is a toggle: first tap = start, second = stop. */
    const onState = { ganti: false, shankh: false, aarti: false, flower: false };

    function stopGanti() {
      stopClips("ganti");
      if (gantiEl) gantiEl.classList.remove("ringing");
      onState.ganti = false;
    }
    function stopShankh() {
      stopClips("shankh");
      if (shankhEl) {
        // remove all transient ripple clones we appended to .pooja-bappa
        shankhEl.parentNode && shankhEl.parentNode.querySelectorAll(".shankh-wave.blowing").forEach(w => {
          if (w !== shankhEl) w.remove();
        });
      }
      onState.shankh = false;
    }
    function stopAarti() {
      stopClips("aarti");
      if (bappa) bappa.classList.remove("aarti-on");
      onState.aarti = false;
    }
    function stopFlower() {
      stopClips("flower");
      if (flowerOverlay) flowerOverlay.innerHTML = "";
      onState.flower = false;
    }
    function stopAll(except) {
      if (except !== "ganti")  stopGanti();
      if (except !== "shankh") stopShankh();
      if (except !== "aarti")  stopAarti();
      if (except !== "flower") stopFlower();
      poojaSection.querySelectorAll(".pooja-btn").forEach(b => {
        if (b.dataset.pooja !== except) b.classList.remove("active");
      });
    }

    function startGanti(btn) {
      stopAll("ganti");
      onState.ganti = true;
      btn.classList.add("active");
      setStatus("🔔 Ganti is ringing for Bappa…");
      flashGanti();
      // play once and loop with delay so user clearly knows it's playing
      playClip("ganti", 0.95, true);
    }
    function startShankh(btn) {
      stopAll("shankh");
      onState.shankh = true;
      btn.classList.add("active");
      setStatus("🐚 Shankh echoes through the pandal…");
      flashShankh();
      playClip("shankh", 0.9, true);
    }
    function startAarti(btn) {
      stopAll("aarti");
      onState.aarti = true;
      btn.classList.add("active");
      if (bappa) bappa.classList.add("aarti-on");
      setStatus("🪔 Aarti is being performed for Bappa");
      playClip("aarti", 0.8, true);
    }
    function startFlower(btn) {
      stopAll("flower");
      onState.flower = true;
      btn.classList.add("active");
      setStatus("🌺 Flowers being offered at Bappa's feet");
      dropFlowers(28);
      playClip("flower", 0.75, true);
    }

    poojaSection.querySelectorAll(".pooja-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const kind = btn.dataset.pooja;
        // Toggle: if already on, stop; otherwise start (which also stops others)
        if (onState[kind]) {
          if (kind === "ganti")  stopGanti();
          if (kind === "shankh") stopShankh();
          if (kind === "aarti")  stopAarti();
          if (kind === "flower") stopFlower();
          btn.classList.remove("active");
          setStatus("Stopped. Tap any option to begin your seva.");
        } else {
          if (kind === "ganti")  startGanti(btn);
          if (kind === "shankh") startShankh(btn);
          if (kind === "aarti")  startAarti(btn);
          if (kind === "flower") startFlower(btn);
        }
      });
    });
  }

  /* ----------- HORIZONTAL GALLERY DRAG ----------- */
  document.querySelectorAll(".gallery-track").forEach(track => {
    let isDown = false, startX, scrollLeft;
    track.addEventListener("mousedown", (e) => {
      isDown = true; track.style.cursor = "grabbing";
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });
    ["mouseleave","mouseup"].forEach(ev => track.addEventListener(ev, () => {
      isDown = false; track.style.cursor = "grab";
    }));
    track.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      track.scrollLeft = scrollLeft - (x - startX) * 1.6;
    });
  });

})();
