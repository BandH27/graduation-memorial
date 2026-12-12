const STORAGE_KEYS = {
  profile: "gradMemorial_profile_v1",
  letter: "gradMemorial_letter_v1",
  timeline: "gradMemorial_timeline_v1",
  gallery: "gradMemorial_gallery_v1",
  guestbook: "gradMemorial_guestbook_v1",
};

// ============================================================
// EDIT THIS SECTION WITH YOUR REAL GRADUATION CONTENT
// ============================================================
const DEFAULTS = {
  profile: {
    name: "Kenneth Hildah Kagendi",
    degree: "Diploma in Law",
    institution: "Mount Kenya University",
    tagline: "Against all odds, I Kept going.Today I celebrate a journey of faith, determination and perseverance.Every step was worth it.",
    // Use format YYYY-MM-DDTHH:MM (24-hour time)
    datetime: "2026-12-04T00:00",
  },

  letter: `Dear Future Me,

I hope when you read this, you are proud of the woman you have become.
As I write this, I am celebrating a milestone that took more strength, patience and perseverance than I can put into words. The journey was not always smooth. There were moments of uncertainty, delays, disappointments and times when giving up seemed easier. But somehow, I kept going.
I hope you never forget this version of yourself  the one who kept showing up even when things were difficult, who held on to her dreams even when the journey took longer than expected, and who refused to let circumstances define her future.
I hope you have grown, explored, taken chances and achieved things that once seemed impossible. I hope you have found peace, financial freedom, genuine happiness and the courage to pursue everything your heart desires.
Never become so consumed by where you want to go that you forget how far you have come. Stay humble, stay kind, keep learning and never be afraid to start again.
Most importantly, remember that this graduation was not the finish line. It was the beginning of another chapter.
I am rooting for you, always.`,

  timeline: [
    {
      date: "8:00 AM",
      title: "Morning Gown & Family Photos",
      note: "Starting the day together before heading to the ceremony.",
    },
    {
      date: "10:30 AM",
      title: "Conferment & Turning the Tassel",
      note: "Officially conferred with the Diploma in Law.",
    },
    {
      date: "2:00 PM",
      title: "Celebration & Potraits",
      note: "Celebrating with family, friends, and classmates.",
    },
  ],

  gallery: [
    {
      src: "images/ceremony.jpg",
      caption: "Ceremony moment in academic regalia",
    },
    {
      src: "images/family.jpg",
      caption: "Celebrating with family after the event",
    },
  ],

  guestbook: [
    {
      name: "Mom & Dad",
      relation: "Parents",
      message: "We are endlessly proud of your dedication and discipline. Congratulations!",
    },
    {
      name: "Class of 2026",
      relation: "Law Cohort",
      message: "Here is to every moot court, group discussion, and late-night revision session.",
    },
  ],
};
// ============================================================

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// --- 1. Profile & Live Counter ---
let profile = loadJSON(STORAGE_KEYS.profile, DEFAULTS.profile);

const elName = document.getElementById("graduate-name");
const elDegree = document.getElementById("grad-degree");
const elInstitution = document.getElementById("grad-institution");
const elTagline = document.getElementById("grad-tagline");
const elDateDisplay = document.getElementById("grad-date-display");
const elCounterMode = document.getElementById("counter-mode");
const elDays = document.getElementById("days");
const elHours = document.getElementById("hours");
const elMinutes = document.getElementById("minutes");
const elSeconds = document.getElementById("seconds");

const customizeBtn = document.getElementById("customize-btn");
const customizeForm = document.getElementById("customize-form");
const cancelCustomizeBtn = document.getElementById("cancel-customize-btn");

function renderProfile() {
  elName.textContent = profile.name || DEFAULTS.profile.name;
  elDegree.textContent = profile.degree || DEFAULTS.profile.degree;
  elInstitution.textContent = profile.institution || DEFAULTS.profile.institution;
  elTagline.textContent = profile.tagline || DEFAULTS.profile.tagline;

  if (profile.datetime) {
    const dt = new Date(profile.datetime);
    elDateDisplay.textContent = `Ceremony Date: ${dt.toLocaleString()}`;
  } else {
    elDateDisplay.textContent = "Ceremony Date: Click Customize to set your date";
  }
  updateCounter();
}

function updateCounter() {
  if (!profile.datetime) {
    elCounterMode.textContent = "Set Ceremony Date in Customize";
    elDays.textContent = "0";
    elHours.textContent = "00";
    elMinutes.textContent = "00";
    elSeconds.textContent = "00";
    return;
  }

  const targetMs = new Date(profile.datetime).getTime();
  const nowMs = Date.now();
  const diffMs = nowMs - targetMs;
  const isPast = diffMs >= 0;
  const absSec = Math.floor(Math.abs(diffMs) / 1000);

  const days = Math.floor(absSec / 86400);
  const hours = Math.floor((absSec % 86400) / 3600);
  const minutes = Math.floor((absSec % 3600) / 60);
  const seconds = absSec % 60;

  elCounterMode.textContent = isPast ? "Time Since Graduation" : "Time Until Graduation";
  elDays.textContent = String(days);
  elHours.textContent = String(hours).padStart(2, "0");
  elMinutes.textContent = String(minutes).padStart(2, "0");
  elSeconds.textContent = String(seconds).padStart(2, "0");
}

customizeBtn.addEventListener("click", () => {
  document.getElementById("input-name").value = profile.name;
  document.getElementById("input-degree").value = profile.degree;
  document.getElementById("input-institution").value = profile.institution;
  document.getElementById("input-tagline").value = profile.tagline;
  document.getElementById("input-datetime").value = profile.datetime;
  customizeForm.classList.remove("hidden");
});

cancelCustomizeBtn.addEventListener("click", () => {
  customizeForm.classList.add("hidden");
});

customizeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  profile = {
    name: document.getElementById("input-name").value.trim(),
    degree: document.getElementById("input-degree").value.trim(),
    institution: document.getElementById("input-institution").value.trim(),
    tagline: document.getElementById("input-tagline").value.trim(),
    datetime: document.getElementById("input-datetime").value,
  };
  saveJSON(STORAGE_KEYS.profile, profile);
  customizeForm.classList.add("hidden");
  renderProfile();
  launchConfetti();
});

// --- 2. Letter to My Future Self ---
const letterTextarea = document.getElementById("letter-text");
const saveLetterBtn = document.getElementById("save-letter-btn");
const letterStatus = document.getElementById("letter-status");

letterTextarea.value = loadJSON(STORAGE_KEYS.letter, DEFAULTS.letter);

saveLetterBtn.addEventListener("click", () => {
  saveJSON(STORAGE_KEYS.letter, letterTextarea.value);
  letterStatus.textContent = "Saved to browser storage.";
  setTimeout(() => {
    letterStatus.textContent = "";
  }, 2500);
});

// --- 3. Milestones Timeline ---
let timeline = loadJSON(STORAGE_KEYS.timeline, [...DEFAULTS.timeline]);
const timelineForm = document.getElementById("timeline-form");
const timelineList = document.getElementById("timeline-list");

function renderTimeline() {
  timelineList.innerHTML = "";
  if (timeline.length === 0) {
    timelineList.innerHTML = '<li class="section-note">No milestones added yet.</li>';
    return;
  }

  timeline.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "timeline-item";

    const content = document.createElement("div");
    content.innerHTML = `
      <div class="timeline-time">${escapeHTML(item.date)}</div>
      <div class="timeline-title">${escapeHTML(item.title)}</div>
      ${item.note ? `<p class="timeline-note">${escapeHTML(item.note)}</p>` : ""}
    `;

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn btn-danger";
    delBtn.textContent = "Remove";
    delBtn.addEventListener("click", () => {
      timeline.splice(index, 1);
      saveJSON(STORAGE_KEYS.timeline, timeline);
      renderTimeline();
    });

    li.append(content, delBtn);
    timelineList.appendChild(li);
  });
}

timelineForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const dateVal = document.getElementById("milestone-date").value.trim();
  const titleVal = document.getElementById("milestone-title").value.trim();
  const noteVal = document.getElementById("milestone-note").value.trim();
  if (!dateVal || !titleVal) return;

  timeline.push({ date: dateVal, title: titleVal, note: noteVal });
  saveJSON(STORAGE_KEYS.timeline, timeline);
  timelineForm.reset();
  renderTimeline();
});

// --- 4. Photo Gallery ---
let gallery = loadJSON(STORAGE_KEYS.gallery, [...DEFAULTS.gallery]);
const galleryForm = document.getElementById("gallery-form");
const galleryGrid = document.getElementById("gallery-grid");

function renderGallery() {
  galleryGrid.innerHTML = "";
  if (gallery.length === 0) {
    galleryGrid.innerHTML = '<p class="section-note">No photos added yet.</p>';
    return;
  }

  gallery.forEach((photo, index) => {
    const card = document.createElement("article");
    card.className = "photo-card";

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.caption;

    const captionBar = document.createElement("div");
    captionBar.className = "photo-caption";

    const span = document.createElement("span");
    span.textContent = photo.caption;

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn btn-danger";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      gallery.splice(index, 1);
      saveJSON(STORAGE_KEYS.gallery, gallery);
      renderGallery();
    });

    captionBar.append(span, delBtn);
    card.append(img, captionBar);
    galleryGrid.appendChild(card);
  });
}

galleryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const fileInput = document.getElementById("photo-file");
  const urlInput = document.getElementById("photo-url");
  const captionInput = document.getElementById("photo-caption");

  const caption = captionInput.value.trim();
  const url = urlInput.value.trim();
  const file = fileInput.files[0];

  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      gallery.push({ src: reader.result, caption });
      saveJSON(STORAGE_KEYS.gallery, gallery);
      galleryForm.reset();
      renderGallery();
    };
    reader.readAsDataURL(file);
  } else if (url) {
    gallery.push({ src: url, caption });
    saveJSON(STORAGE_KEYS.gallery, gallery);
    galleryForm.reset();
    renderGallery();
  }
});

// --- 5. Guestbook ---
let guestbook = loadJSON(STORAGE_KEYS.guestbook, [...DEFAULTS.guestbook]);
const guestbookForm = document.getElementById("guestbook-form");
const guestbookList = document.getElementById("guestbook-list");

function renderGuestbook() {
  guestbookList.innerHTML = "";
  if (guestbook.length === 0) {
    guestbookList.innerHTML = '<p class="section-note">No guestbook notes yet.</p>';
    return;
  }

  guestbook.forEach((entry, index) => {
    const card = document.createElement("article");
    card.className = "guest-card";

    const relationText = entry.relation ? ` · ${escapeHTML(entry.relation)}` : "";
    card.innerHTML = `
      <div class="guest-header">
        <div>
          <strong>${escapeHTML(entry.name)}</strong>
          <span class="guest-meta">${relationText}</span>
        </div>
        <button type="button" class="btn btn-danger">Remove</button>
      </div>
      <p class="timeline-note">${escapeHTML(entry.message)}</p>
    `;

    card.querySelector("button").addEventListener("click", () => {
      guestbook.splice(index, 1);
      saveJSON(STORAGE_KEYS.guestbook, guestbook);
      renderGuestbook();
    });

    guestbookList.appendChild(card);
  });
}

guestbookForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("guest-name").value.trim();
  const relation = document.getElementById("guest-relation").value.trim();
  const message = document.getElementById("guest-message").value.trim();
  if (!name || !message) return;

  guestbook.unshift({ name, relation, message });
  saveJSON(STORAGE_KEYS.guestbook, guestbook);
  guestbookForm.reset();
  renderGuestbook();
});

// --- 6. Confetti Celebration ---
const confettiLayer = document.getElementById("confetti-layer");
const celebrateBtn = document.getElementById("celebrate-btn");

function launchConfetti() {
  const colors = ["#162a45", "#b88b2a", "#2b5b84", "#e2b857", "#4f772d"];
  for (let i = 0; i < 45; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.animationDuration = `${1.8 + Math.random() * 1.5}s`;
    piece.style.animationDelay = `${Math.random() * 0.4}s`;
    confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 3600);
  }
}

celebrateBtn.addEventListener("click", launchConfetti);

function escapeHTML(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// --- 7. JSON Backup Export & Import ---
const exportBtn = document.getElementById("export-btn");
const importBtn = document.getElementById("import-btn");
const importFileInput = document.getElementById("import-file-input");

exportBtn.addEventListener("click", () => {
  const backupData = {
    version: 1,
    exportedAt: new Date().toISOString(),
    profile,
    letter: letterTextarea.value,
    timeline,
    gallery,
    guestbook,
  };

  const blob = new Blob([JSON.stringify(backupData, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "graduation-memorial-backup.json";
  link.click();
  URL.revokeObjectURL(url);
});

importBtn.addEventListener("click", () => {
  importFileInput.click();
});

importFileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (data.profile) {
        profile = { ...DEFAULTS.profile, ...data.profile };
        saveJSON(STORAGE_KEYS.profile, profile);
      }
      if (typeof data.letter === "string") {
        letterTextarea.value = data.letter;
        saveJSON(STORAGE_KEYS.letter, data.letter);
      }
      if (Array.isArray(data.timeline)) {
        timeline = data.timeline;
        saveJSON(STORAGE_KEYS.timeline, timeline);
      }
      if (Array.isArray(data.gallery)) {
        gallery = data.gallery;
        saveJSON(STORAGE_KEYS.gallery, gallery);
      }
      if (Array.isArray(data.guestbook)) {
        guestbook = data.guestbook;
        saveJSON(STORAGE_KEYS.guestbook, guestbook);
      }

      renderProfile();
      renderTimeline();
      renderGallery();
      renderGuestbook();
      launchConfetti();
      alert("Backup restored successfully!");
    } catch {
      alert("Could not read that JSON file. Please select a valid backup file.");
    } finally {
      importFileInput.value = "";
    }
  };
  reader.readAsText(file);
});

// Initial render & 1-second timer tick
renderProfile();
renderTimeline();
renderGallery();
renderGuestbook();
setInterval(updateCounter, 1000);