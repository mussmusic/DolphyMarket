
const grid = document.getElementById("plugin-grid");
const search = document.getElementById("search");
const filters = document.getElementById("filters");
const empty = document.getElementById("empty");
const count = document.getElementById("plugin-count");
const dialog = document.getElementById("details");

let category = "Все";

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}[c]));

function render() {
  const q = search.value.trim().toLowerCase();

  const items = PLUGINS.filter(p =>
    (category === "Все" || p.category === category) &&
    [p.name, p.description, p.author, p.category]
      .join(" ").toLowerCase().includes(q)
  );

  grid.innerHTML = items.map(p => `
    <article class="plugin-card">
      <div class="card-top">
        <div class="plugin-icon">
          <span class="material-symbols-rounded">${esc(p.icon || "extension")}</span>
        </div>
        <span class="version">v${esc(p.version)}</span>
      </div>
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.description)}</p>
      <div class="card-bottom">
        <span class="category">${esc(p.category)}</span>
        <button class="details-btn" data-id="${esc(p.id)}">
          Подробнее
          <span class="material-symbols-rounded">arrow_forward</span>
        </button>
      </div>
    </article>
  `).join("");

  empty.classList.toggle("hidden", items.length !== 0);
  count.textContent = `${items.length} ${word(items.length)}`;

  grid.querySelectorAll(".details-btn").forEach(button => {
    button.addEventListener("click", () => openDetails(button.dataset.id));
  });
}

function word(n) {
  return n % 10 === 1 && n % 100 !== 11 ? "плагин" :
    n % 10 >= 2 && n % 10 <= 4 &&
    (n % 100 < 12 || n % 100 > 14) ? "плагина" : "плагинов";
}

function openDetails(id) {
  const p = PLUGINS.find(x => x.id === id);
  if (!p) return;

  document.getElementById("detail-icon").innerHTML =
    `<span class="material-symbols-rounded">${esc(p.icon || "extension")}</span>`;

  document.getElementById("detail-category").textContent = p.category;
  document.getElementById("detail-name").textContent = p.name;
  document.getElementById("detail-description").textContent = p.description;

  document.getElementById("detail-meta").innerHTML =
    `<span>Версия ${esc(p.version)}</span><span>${esc(p.author)}</span>`;

  const link = document.getElementById("detail-download");

  link.removeAttribute("download");
  link.removeAttribute("target");

  if (p.file) {
    link.href = new URL(p.file, document.baseURI).href;
    link.setAttribute("download", p.file.split("/").pop());
    link.classList.remove("disabled");
    link.style.opacity = "1";
    link.style.pointerEvents = "auto";
    link.innerHTML = 'Скачать плагин <span class="material-symbols-rounded">download</span>';
  } else {
    link.href = "#";
    link.classList.add("disabled");
    link.style.opacity = ".45";
    link.style.pointerEvents = "none";
    link.innerHTML = "Файл пока не добавлен";
  }

  dialog.showModal();
}

search.addEventListener("input", render);

filters.querySelectorAll("button").forEach(button => {
  button.addEventListener("click", () => {
    category = button.dataset.category;
    filters.querySelectorAll("button").forEach(x =>
      x.classList.toggle("active", x === button)
    );
    render();
  });
});

document.getElementById("close-dialog").addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("click", e => {
  if (e.target === dialog) dialog.close();
});

render();
