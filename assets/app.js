/* Ranga Sai & Aruna — frontend-only wedding invitation */
(() => {
  "use strict";
  const cfg = window.WEDDING_CONFIG;
  const $ = (id) => document.getElementById(id);
  const IST_OFFSET = "+05:30";
  const toast = (message) => {
    const el = $("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove("show"), 2800);
  };
  // Fill the invitation from the single editable configuration file.
  const textMap = {
    "groom-short": cfg.couple.groomShort,
    "bride-short": cfg.couple.brideShort,
    "groom-full": cfg.couple.groomFull,
    "bride-full": cfg.couple.brideFull,
    "groom-location": cfg.couple.groomLocation,
    "bride-location": cfg.couple.brideLocation,
    "groom-family-title": cfg.couple.groomFamily,
    "bride-family-title": cfg.couple.brideFamily,
    "dinner-venue": cfg.venues.dinner,
    "wedding-venue": cfg.venues.wedding,
    "closing-names": `${cfg.couple.groomShort} & ${cfg.couple.brideShort}`
  };
  Object.entries(textMap).forEach(([id, value]) => { const el = $(id); if (el) el.textContent = value; });
  const dinnerMapLink = $("dinner-map");
  const weddingMapLink = $("wedding-map");
  if (dinnerMapLink) dinnerMapLink.href = cfg.venues.dinnerMap;
  if (weddingMapLink) weddingMapLink.href = cfg.venues.weddingMap;
  const weddingDate = new Date(`${cfg.dates.wedding.date}T${cfg.dates.wedding.time}:00${IST_OFFSET}`);
  const monthName = weddingDate.toLocaleDateString("en-IN", { month: "long", timeZone: "Asia/Kolkata" }).toUpperCase();
  const weekdayName = weddingDate.toLocaleDateString("en-IN", { weekday: "long", timeZone: "Asia/Kolkata" }).toUpperCase();
  $("hero-day").textContent = weddingDate.toLocaleDateString("en-IN", { day: "2-digit", timeZone: "Asia/Kolkata" });
  $("hero-month").textContent = monthName;
  $("hero-weekday").textContent = `${weddingDate.getFullYear()} · ${weekdayName}`;
  $("closing-date").textContent = `${weddingDate.toLocaleDateString("en-IN", { day: "2-digit", timeZone: "Asia/Kolkata" })} · ${weddingDate.toLocaleDateString("en-IN", { month: "2-digit", timeZone: "Asia/Kolkata" })} · ${weddingDate.getFullYear()}`;
 const contactLink = $("contact-link");

if (contactLink && cfg.contact) {
    contactLink.textContent = cfg.contact.display;
    contactLink.href = `tel:${cfg.contact.whatsapp}`;
}
  // Countdown follows the wedding date and time in the editable configuration.
  const countdownTarget = new Date(
    `${cfg.dates.wedding.date}T${cfg.dates.wedding.time}:00${IST_OFFSET}`
  ).getTime();

function updateCountdown() {
    const now = Date.now();
    const difference = countdownTarget - now;

    const daysEl = $("days");
    const hoursEl = $("hours");
    const minutesEl = $("minutes");
    const secondsEl = $("seconds");
    const captionEl = $("countdown-caption");

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) {
        console.error("Countdown HTML elements are missing.");
        return;
    }

    if (difference <= 0) {
        daysEl.textContent = "00";
        hoursEl.textContent = "00";
        minutesEl.textContent = "00";
        secondsEl.textContent = "00";

        if (captionEl) {
            captionEl.textContent = "Today, we celebrate a beautiful beginning!";
        }
        return;
    }

    daysEl.textContent = Math.floor(difference / 86400000);
    hoursEl.textContent = String(
        Math.floor((difference % 86400000) / 3600000)
    ).padStart(2, "0");

    minutesEl.textContent = String(
        Math.floor((difference % 3600000) / 60000)
    ).padStart(2, "0");

    secondsEl.textContent = String(
        Math.floor((difference % 60000) / 1000)
    ).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

  // Mobile navigation: keep the button state, keyboard controls and menu in sync.
  const menuButton = $("menu-button");
  const navigation = $("navigation");
  const header = document.querySelector(".header");
  function setMenuOpen(open) {
    if (!menuButton || !navigation) return;
    navigation.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuButton.textContent = open ? "×" : "☰";
  }
  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      setMenuOpen(!navigation.classList.contains("open"));
    });
    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navigation.classList.contains("open")) {
        setMenuOpen(false);
        menuButton.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (navigation.classList.contains("open") && header && !header.contains(event.target)) {
        setMenuOpen(false);
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 650) setMenuOpen(false);
    }, { passive: true });
  }

  // Smooth entrance effects, reading progress and sticky header state.
  const revealItems = document.querySelectorAll(".section-pad, .event-card, .rsvp-panel, .countdown-content");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealItems.forEach((el) => { el.classList.add("reveal"); observer.observe(el); });
  } else revealItems.forEach((el) => el.classList.add("visible"));

  const progress = $("progress-bar"), backTop = $("back-top");
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.width = `${max > 0 ? scrollY / max * 100 : 0}%`;
      header.classList.toggle("is-scrolled", scrollY > 24);
      backTop.classList.toggle("visible", scrollY > 480);
      ticking = false;
    });
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  backTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  // Share or copy the invitation link.
  $("share-button").addEventListener("click", async () => {
    const shareData = { title: `${cfg.couple.groomShort} & ${cfg.couple.brideShort} — Wedding Invitation`, text: "You are warmly invited to celebrate our wedding.", url: location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard) { await navigator.clipboard.writeText(location.href); toast("Invitation link copied."); }
      else toast("Copy this page link to share the invitation.");
    } catch (error) { if (error.name !== "AbortError") toast("Sharing is unavailable in this browser."); }
  });

  // Download a correctly timed .ics calendar event in India Standard Time.
  function icsDate(date, time) { return `${date.replaceAll("-", "")}T${time.replace(":", "")}00`; }
  function downloadCalendar(kind) {
    const isDinner = kind === "dinner";
    const event = isDinner ? cfg.dates.dinner : cfg.dates.wedding;
    const venue = isDinner ? cfg.venues.dinner : cfg.venues.wedding;
    const start = isDinner ? event.date.replaceAll("-", "") : icsDate(event.date, event.time);
    const nextDinnerDay = new Date(`${event.date}T00:00:00Z`);
    nextDinnerDay.setUTCDate(nextDinnerDay.getUTCDate() + 1);
    const end = isDinner ? nextDinnerDay.toISOString().slice(0, 10).replaceAll("-", "") : icsDate(event.date, "06:00");
    const title = isDinner ? `${cfg.couple.groomShort} & ${cfg.couple.brideShort} — Wedding Dinner` : `${cfg.couple.groomShort} & ${cfg.couple.brideShort} — Wedding Muhurtham`;
    const description = isDinner ? "Wedding dinner celebration on the night of 18 December." : "Wedding muhurtham at 4:00 AM on Friday, 18 December.";
    const escapeICS = (value) => String(value).replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\n/g, "\\n");
    const dateFields = isDinner ? [`DTSTART;VALUE=DATE:${start}`, `DTEND;VALUE=DATE:${end}`] : [`DTSTART;TZID=Asia/Kolkata:${start}`, `DTEND;TZID=Asia/Kolkata:${end}`];
    const content = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Ranga Sai and Aruna//Wedding Invitation//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT", `UID:${kind}-ranga-sai-aruna-2026@wedding-invitation`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}`, ...dateFields, `SUMMARY:${escapeICS(title)}`, `LOCATION:${escapeICS(venue)}`, `DESCRIPTION:${escapeICS(description)}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob), anchor = document.createElement("a");
    anchor.href = url; anchor.download = `ranga-sai-aruna-${kind}.ics`; document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url);
    toast("Calendar event downloaded.");
  }
  document.querySelectorAll("[data-calendar]").forEach((button) => button.addEventListener("click", () => downloadCalendar(button.dataset.calendar)));

  // Wedding photo gallery: responsive WebP files keep mobile loading light.
  const galleryPhotos = [
    "TRK_2743",
    "TRK_2774",
    "TRK_2608",
    "TRK_2749",
    "TRK_2528",
    "TRK_2736"
  ];

  const gallery = $("photoGallery");
  const lightbox = $("lightbox");
  const lightboxImage = $("lightbox-image");
  const lightboxCounter = $("lightbox-counter");
  const lightboxClose = $("lightbox-close");
  const lightboxPrev = $("lightbox-prev");
  const lightboxNext = $("lightbox-next");
  let activePhotoIndex = 0;
  let lastFocusedElement = null;
  let touchStartX = null;

  if (gallery) {
    gallery.innerHTML = "";
    galleryPhotos.forEach((photoName, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "gallery-item";
      button.setAttribute("aria-label", `View wedding photo ${index + 1}`);

      const image = document.createElement("img");
      image.src = `assets/images/gallery/${photoName}-900.webp`;
      image.srcset = [
        `assets/images/gallery/${photoName}-900.webp 900w`,
        `assets/images/gallery/${photoName}-1600.webp 1600w`
      ].join(", ");
      image.sizes = "(max-width: 640px) 48vw, (max-width: 900px) 48vw, 31vw";
      image.alt = `Ranga Sai and Aruna wedding memory ${index + 1}`;
      image.width = 1600;
      image.height = 1067;
      image.loading = "lazy";
      image.decoding = "async";
      image.dataset.full = `assets/images/gallery/${photoName}-1600.webp`;

      // Fall back to the original camera photo if a WebP file is unavailable.
      image.addEventListener("error", () => {
        if (image.dataset.fallback !== "true") {
          image.dataset.fallback = "true";
          image.removeAttribute("srcset");
          image.src = `assets/wedding-photos/${photoName}.JPG`;
          image.dataset.full = image.src;
        } else {
          button.remove();
        }
      });

      button.appendChild(image);
      button.addEventListener("click", () => openPhoto(index));
      gallery.appendChild(button);
    });
  }

  function showPhoto(index) {
    const photoButtons = gallery ? [...gallery.querySelectorAll(".gallery-item")] : [];
    if (!photoButtons.length || !lightboxImage) return;
    activePhotoIndex = (index + photoButtons.length) % photoButtons.length;
    const thumbnail = photoButtons[activePhotoIndex].querySelector("img");
    lightboxImage.src = thumbnail.dataset.full || thumbnail.currentSrc || thumbnail.src;
    lightboxImage.alt = thumbnail.alt;
    if (lightboxCounter) {
      lightboxCounter.textContent = `${activePhotoIndex + 1} of ${photoButtons.length}`;
    }
  }

  function openPhoto(index) {
    if (!lightbox || !gallery) return;
    lastFocusedElement = document.activeElement;
    showPhoto(index);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    if (lightboxClose) lightboxClose.focus();
  }

  function closePhoto() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (lightboxImage) {
      lightboxImage.removeAttribute("src");
      lightboxImage.alt = "";
    }
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closePhoto();
    });
    if (lightboxClose) lightboxClose.addEventListener("click", closePhoto);
    if (lightboxPrev) lightboxPrev.addEventListener("click", () => showPhoto(activePhotoIndex - 1));
    if (lightboxNext) lightboxNext.addEventListener("click", () => showPhoto(activePhotoIndex + 1));

    lightbox.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closePhoto();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPhoto(activePhotoIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showPhoto(activePhotoIndex + 1);
      } else if (event.key === "Tab") {
        const controls = [lightboxClose, lightboxPrev, lightboxNext].filter(Boolean);
        if (!controls.length) return;
        const first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    // Swipe left/right to move between photos on touch screens.
    lightbox.addEventListener("touchstart", (event) => {
      touchStartX = event.changedTouches[0]?.clientX ?? null;
    }, { passive: true });
    lightbox.addEventListener("touchend", (event) => {
      if (touchStartX === null) return;
      const delta = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 45) {
        showPhoto(activePhotoIndex + (delta < 0 ? 1 : -1));
      }
      touchStartX = null;
    }, { passive: true });
  }
})();
