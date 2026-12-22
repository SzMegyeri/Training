// ---------- 1. ADAT ----------
const lessons = [
  { id: 1, title: "HTML szemantika", minutes: 25, done: true },
  { id: 2, title: "CSS Flexbox", minutes: 40, done: true },
  { id: 3, title: "JavaScript tömbfüggvények", minutes: 35, done: false },
  { id: 4, title: "React komponensek", minutes: 30, done: false },
  { id: 5, title: "State és props", minutes: 45, done: false },
];

const filterOptions = [
  { value: "all", label: "Mind" },
  { value: "todo", label: "Hátralévő" },
  { value: "done", label: "Kész" },
];

// ---------- 2. ÁLLAPOT (ami változhat) ----------
let filter = "all";
let alertVisible = true;

// ---------- 3. HIVATKOZÁSOK A HTML-RE ----------
const progressEl = document.querySelector("#progress");
const alertSlot = document.querySelector("#alert-slot");
const filtersEl = document.querySelector("#filters");
const listSlot = document.querySelector("#list-slot");

// ---------- 4. SZÁMOLÁSOK ----------
function getVisibleLessons() {
  if (filter === "todo") return lessons.filter((lesson) => !lesson.done);
  if (filter === "done") return lessons.filter((lesson) => lesson.done);
  return lessons;
}

// ---------- 5. KIRAJZOLÁS ----------
function render() {
  // Fejléc: haladás
  const doneCount = lessons.filter((lesson) => lesson.done).length;
  const minutesLeft = lessons
    .filter((lesson) => !lesson.done)
    .reduce((sum, lesson) => sum + lesson.minutes, 0);

  progressEl.textContent = `${doneCount} / ${lessons.length} lecke kész · még ${minutesLeft} perc van hátra`;

  // Alert: csak akkor van, ha alertVisible igaz
  alertSlot.innerHTML = alertVisible
    ? `<div class="alert" role="status">
         <span>Üdv újra! Ott folytatod, ahol abbahagytad.</span>
         <button class="alert-close" aria-label="Értesítés bezárása">×</button>
       </div>`
    : "";

  // Szűrőgombok
  filtersEl.innerHTML = filterOptions
    .map(
      (option) => `
        <button
          class="btn ${option.value === filter ? "active" : ""}"
          aria-pressed="${option.value === filter}"
          data-filter="${option.value}"
        >
          ${option.label}
        </button>`
    )
    .join("");

  // Lista vagy üres állapot
  const visibleLessons = getVisibleLessons();

  if (visibleLessons.length === 0) {
    listSlot.innerHTML = `<p class="empty">Ebben a szűrőben nincs lecke.</p>`;
  } else {
    listSlot.innerHTML = `
      <ul class="lesson-list">
        ${visibleLessons
          .map(
            (lesson) => `
              <li class="lesson ${lesson.done ? "done" : ""}">
                <div>
                  <p class="lesson-title">${lesson.title}</p>
                  <p class="lesson-meta">${lesson.minutes} perc</p>
                </div>
                <button class="btn" data-id="${lesson.id}">
                  ${lesson.done ? "Visszavonás" : "Kész"}
                </button>
              </li>`
          )
          .join("")}
      </ul>`;
  }

  // Az innerHTML minden gombot újra létrehozott,
  // ezért az eseményeket is újra rá kell kötni.
  addEvents();
}

// ---------- 6. ESEMÉNYEK ----------
function addEvents() {
  // Alert bezárása
  const closeButton = document.querySelector(".alert-close");
  if (closeButton) {
    closeButton.addEventListener("click", () => {
      alertVisible = false;
      render();
    });
  }

  // Szűrő váltása
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      filter = button.dataset.filter;
      render();
    });
  });

  // Lecke készre állítása / visszavonása
  document.querySelectorAll("[data-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.id);
      const lesson = lessons.find((lesson) => lesson.id === id);
      lesson.done = !lesson.done;
      render();
    });
  });
}

// ---------- 7. INDULÁS ----------
render();
