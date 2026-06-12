const grid = document.getElementById("grid");
const overlay = document.getElementById("modal-overlay");
const modalClose = document.getElementById("modal-close");
const modalContent = document.getElementById("modal-content");

let activeFilter = "all";

function buildCard(d, idx) {
  const p = PHASES[d.phase];
  const card = document.createElement("div");
  card.className = "day-card";
  card.dataset.phase = d.phase;
  card.style.setProperty("--phase-color", p.color);
  card.style.setProperty("--phase-bg", p.bg);
  card.style.setProperty("--phase-text", p.text);
  card.style.setProperty("--phase-border", p.border);

  card.innerHTML = `
    <div class="card-top">
      <div class="card-date-row">
        <span class="card-day-label">${d.day}</span>
        <span class="card-date">${d.date}</span>
        <span class="phase-pill" style="background:${p.bg};color:${p.text};border-color:${p.border}">P${d.phase === 4 ? "★" : d.phase + 1}</span>
      </div>
      <h3 class="card-title">${d.title}</h3>
    </div>
    <div class="card-chips">
      <span class="chip chip-dsa"><i class="fa-solid fa-code"></i>${d.dsa}</span>
    </div>
    <div class="card-footer">
      <span class="project-label"><i class="fa-solid fa-flask"></i>${d.project.length > 30 ? d.project.slice(0, 28) + "…" : d.project}</span>
      <span class="open-btn">Details <i class="fa-solid fa-arrow-up-right-from-square"></i></span>
    </div>
  `;
  card.addEventListener("click", () => openModal(d));
  return card;
}

function openModal(d) {
  const p = PHASES[d.phase];
  modalContent.innerHTML = `
    <div class="modal-header" style="border-left:4px solid ${p.color}">
      <div class="modal-meta">
        <span class="modal-date">${d.day}, ${d.date}</span>
        <span class="modal-phase-pill" style="background:${p.bg};color:${p.text};border:1px solid ${p.border}">${p.label}</span>
      </div>
      <h2 class="modal-title">${d.title}</h2>
    </div>

    <div class="modal-section">
      <div class="modal-section-label"><i class="fa-solid fa-book-open"></i> Topics</div>
      <div class="topic-grid">
        ${d.topics.map(t => `<span class="topic-tag">${t}</span>`).join("")}
      </div>
    </div>

    <div class="modal-row">
      <div class="modal-section half">
        <div class="modal-section-label"><i class="fa-solid fa-code"></i> DSA</div>
        <p class="modal-text">${d.dsa}</p>
      </div>
      <div class="modal-section half">
        <div class="modal-section-label"><i class="fa-solid fa-clock"></i> Time</div>
        <p class="modal-text">${d.time}</p>
      </div>
    </div>

    <div class="modal-section">
      <div class="modal-section-label"><i class="fa-solid fa-flask"></i> Mini project</div>
      <p class="modal-text project-text">${d.project}</p>
    </div>

    <div class="modal-section">
      <div class="modal-section-label"><i class="fa-brands fa-youtube" style="color:#E24B4A"></i> YouTube resources</div>
      <div class="yt-list">
        ${d.yt.map(y => `
          <a class="yt-item" href="${y.url}" target="_blank" rel="noopener">
            <span class="yt-thumb"><i class="fa-brands fa-youtube"></i></span>
            <span class="yt-label">${y.label}</span>
            <i class="fa-solid fa-arrow-up-right-from-square yt-ext"></i>
          </a>
        `).join("")}
      </div>
    </div>

    <div class="modal-section">
      <div class="modal-section-label"><i class="fa-solid fa-calendar-day"></i> Daily schedule</div>
      <div class="schedule-grid">
        <div class="sched-item"><span class="sched-time">6:00 – 8:00 AM</span><span class="sched-task">Core theory</span></div>
        <div class="sched-item"><span class="sched-time">9:00 – 12:00 PM</span><span class="sched-task">Coding / practice</span></div>
        <div class="sched-item"><span class="sched-time">1:00 – 4:00 PM</span><span class="sched-task">Projects / implementation</span></div>
        <div class="sched-item"><span class="sched-time">5:00 – 7:00 PM</span><span class="sched-task">Striver DSA</span></div>
        <div class="sched-item"><span class="sched-time">8:00 – 10:00 PM</span><span class="sched-task">Revision + notes</span></div>
      </div>
    </div>
  `;
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
overlay.addEventListener("click", e => { if (e.target === overlay) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

function renderCards() {
  grid.innerHTML = "";
  DAYS.forEach((d, i) => {
    if (activeFilter !== "all" && String(d.phase) !== activeFilter) return;
    grid.appendChild(buildCard(d, i));
  });
}

document.querySelectorAll(".phase-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".phase-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.phase;
    renderCards();
  });
});

renderCards();
