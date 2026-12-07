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
const photoGallery = document.getElementById("photoGallery");

// Add your photo filenames here
const photos = [
    "TRK_2627.JPG",
    "TRK_2743.JPG",
    "TRK_2625.JPG",
    "TRK_2632.JPG",
    "TRK_2620.JPG",
    "TRK_2774.JPG",
    "TRK_2616.JPG",
    "TRK_2519.JPG",
    "TRK_2609.JPG",
    "TRK_2773.JPG",
    "TRK_2626.JPG",
    "TRK_2638.JPG",
    "TRK_2608.JPG",
    "TRK_2612.JPG",
    "TRK_2749.JPG",
    "TRK_2619.JPG",
    "TRK_2630.JPG",
    "TRK_2528.JPG",
    "TRK_2736.JPG",
    "TRK_2623.JPG",
    "TRK_2613.JPG",
    "TRK_2728.JPG",
    "TRK_2615.JPG",
    "TRK_2735.JPG",
    "TRK_2639.JPG",
    "TRK_2621.JPG",
    "TRK_2633.JPG"
];

photos.forEach((photo, index) => {
    const img = document.createElement("img");

    img.src = `assets/wedding-photos/${photo}`;
    img.alt = `Wedding memory ${index + 1}`;
    img.loading = "lazy";

    photoGallery.appendChild(img);
});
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
  $("dinner-map").href = cfg.venues.dinnerMap;
  $("wedding-map").href = cfg.venues.weddingMap;
  const weddingDate = new Date(`${cfg.dates.wedding.date}T${cfg.dates.wedding.time}:00${IST_OFFSET}`);
  const monthName = weddingDate.toLocaleDateString("en-IN", { month: "long", timeZone: "Asia/Kolkata" }).toUpperCase();
  const weekdayName = weddingDate.toLocaleDateString("en-IN", { weekday: "long", timeZone: "Asia/Kolkata" }).toUpperCase();
  $("hero-day").textContent = weddingDate.toLocaleDateString("en-IN", { day: "2-digit", timeZone: "Asia/Kolkata" });
  $("hero-month").textContent = monthName;
  $("hero-weekday").textContent = `${weddingDate.getFullYear()} · ${weekdayName}`;
  $("closing-date").textContent = `${weddingDate.toLocaleDateString("en-IN", { day: "2-digit", timeZone: "Asia/Kolkata" })} · ${weddingDate.toLocaleDateString("en-IN", { month: "2-digit", timeZone: "Asia/Kolkata" })} · ${weddingDate.getFullYear()}`;
  $("contact-link").textContent = cfg.contact.display;
  $("contact-link").href = `tel:${cfg.contact.whatsapp}`;

  // Countdown to the wedding muhurtham (India Standard Time, UTC+05:30).
  // Build the target explicitly from the editable config and update every second.
  const countdownIds = ["days", "hours", "minutes", "seconds"];
  const countdownCaption = $("countdown-caption");
  const weddingDateValue = cfg?.dates?.wedding?.date || "2026-12-19";
  const weddingTimeValue = cfg?.dates?.wedding?.time || "04:00";
  const weddingTarget = new Date(`${weddingDateValue}T${weddingTimeValue}:00+05:30`);

  function updateCountdown() {
    if (Number.isNaN(weddingTarget.getTime())) {
      countdownIds.forEach((id) => { if ($(id)) $(id).textContent = "--"; });
      if (countdownCaption) countdownCaption.textContent = "Please check the wedding date and time in assets/config.js.";
      return;
    }

    const remaining = weddingTarget.getTime() - Date.now();
    if (remaining <= 0) {
      countdownIds.forEach((id) => { if ($(id)) $(id).textContent = "00"; });
      if (countdownCaption) {
        countdownCaption.textContent = "Today, we celebrate a beautiful beginning. Thank you for being part of it.";
      }
      return;
    }

    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    [days, hours, minutes, seconds].forEach((value, index) => {
      const node = $(countdownIds[index]);
      if (node) node.textContent = String(value).padStart(2, "0");
    });
    if (countdownCaption) {
      countdownCaption.textContent = `Until the wedding muhurtham · ${weddingDateValue} · ${weddingTimeValue} AM (IST)`;
    }
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // Mobile navigation.
  const menuButton = $("menu-button"), navigation = $("navigation");
  menuButton.addEventListener("click", () => {
    const open = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuButton.textContent = open ? "×" : "☰";
  });
  navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    navigation.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false"); menuButton.textContent = "☰";
  }));

  // Smooth entrance effects, reading progress and sticky header state.
  const revealItems = document.querySelectorAll(".section-pad, .event-card, .rsvp-panel, .countdown-content");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealItems.forEach((el) => { el.classList.add("reveal"); observer.observe(el); });
  } else revealItems.forEach((el) => el.classList.add("visible"));

  const header = document.querySelector(".header"), progress = $("progress-bar"), backTop = $("back-top");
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

  // RSVP opens WhatsApp; no guest information is stored by this static site.
  $("rsvp-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    if (!name) return toast("Please enter your name.");
    const message = `Namaste! I am ${name}. I would like to RSVP for ${cfg.couple.groomShort} & ${cfg.couple.brideShort}'s wedding.\nEvent: ${form.get("event")}\nGuests: ${form.get("guests")}\nMessage: ${form.get("message") || "No additional message"}\nThank you.`;
    window.open(`https://wa.me/${cfg.contact.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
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
    const description = isDinner ? "Wedding dinner celebration on the night of 18 December." : "Wedding muhurtham at 4:00 AM on 19 December.";
    const escapeICS = (value) => String(value).replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\n/g, "\\n");
    const dateFields = isDinner ? [`DTSTART;VALUE=DATE:${start}`, `DTEND;VALUE=DATE:${end}`] : [`DTSTART;TZID=Asia/Kolkata:${start}`, `DTEND;TZID=Asia/Kolkata:${end}`];
    const content = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Ranga Sai and Aruna//Wedding Invitation//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT", `UID:${kind}-ranga-sai-aruna-2026@wedding-invitation`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}`, ...dateFields, `SUMMARY:${escapeICS(title)}`, `LOCATION:${escapeICS(venue)}`, `DESCRIPTION:${escapeICS(description)}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob), anchor = document.createElement("a");
    anchor.href = url; anchor.download = `ranga-sai-aruna-${kind}.ics`; document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url);
    toast("Calendar event downloaded.");
  }
  document.querySelectorAll("[data-calendar]").forEach((button) => button.addEventListener("click", () => downloadCalendar(button.dataset.calendar)));

  // Local image preview and lightbox.
  const gallery = $("gallery-grid"), upload = $("photo-upload"), lightbox = $("lightbox"), lightboxImage = $("lightbox-image");
  upload.addEventListener("change", (event) => {
    const files = [...event.target.files].filter((file) => file.type.startsWith("image/"));
    files.forEach((file) => {
      const tile = document.createElement("button"); tile.className = "gallery-photo"; tile.type = "button"; tile.setAttribute("aria-label", `Open ${file.name}`);
      const image = document.createElement("img"); image.src = URL.createObjectURL(file); image.alt = file.name.replace(/\.[^.]+$/, ""); tile.appendChild(image); gallery.prepend(tile);
      tile.addEventListener("click", () => { lightboxImage.src = image.src; lightboxImage.alt = image.alt; lightbox.classList.add("open"); document.body.classList.add("no-scroll"); $("lightbox-close").focus(); });
    });
    if (files.length) toast(`${files.length} photo(s) added to this preview.`);
    event.target.value = "";
  });
  function closeLightbox() { lightbox.classList.remove("open"); document.body.classList.remove("no-scroll"); }
  $("lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeLightbox(); });
})();
