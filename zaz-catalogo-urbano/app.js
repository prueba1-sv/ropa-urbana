// Base de datos estática del catálogo ZAZ (100% compatible con GitHub Pages sin backend)
const PRODUCTS = [
  {
    id: "ZAZ-001",
    name: "Chaqueta Parachute Nylon 2003",
    category: "archivo",
    categoryLabel: "Archivo",
    size: "L",
    price: 165,
    year: "2003",
    condition: "9.5/10 · Pieza única",
    measurements: "Pecho 62 cm · Largo 66 cm",
    description: "Chaqueta técnica con sistema de correas internas, cuello alto estructurado y cierres metálicos industriales.",
    accent: "#ccff00",
    silhouette: "jacket"
  },
  {
    id: "ZAZ-002",
    name: "Hoodie Heavyweight Boxy 520GSM",
    category: "streetwear",
    categoryLabel: "Streetwear",
    size: "XL",
    price: 95,
    year: "2026",
    condition: "Nuevo · Edición limitada",
    measurements: "Pecho 66 cm · Largo 69 cm",
    description: "Algodón francés de 520 gramos con lavado ácido, capucha doble sin cordones y gráfico trasero en serigrafía puff.",
    accent: "#ffffff",
    silhouette: "hoodie"
  },
  {
    id: "ZAZ-003",
    name: "Denim Carpenter Fade 90s",
    category: "vintage",
    categoryLabel: "Vintage",
    size: "32W",
    price: 110,
    year: "1997",
    condition: "8.5/10 · Pátina natural",
    measurements: "Cintura 41 cm · Largo 104 cm",
    description: "Pantalón carpintero de mezclilla gruesa con desgaste auténtico en rodillas, remaches de cobre y corte recto amplio.",
    accent: "#ffb86c",
    silhouette: "pants"
  },
  {
    id: "ZAZ-004",
    name: "Pantalón Cargo Articulated Knee",
    category: "archivo",
    categoryLabel: "Archivo",
    size: "M",
    price: 145,
    year: "2006",
    condition: "9/10 · Archivo japonés",
    measurements: "Cintura 39 cm · Largo 102 cm",
    description: "Construcción anatómica en rodillas con 8 bolsillos funcionales, cintas de ajuste en bastas y tejido ripstop.",
    accent: "#ccff00",
    silhouette: "pants"
  },
  {
    id: "ZAZ-005",
    name: "Tee Distressed Cyber-Sigil",
    category: "streetwear",
    categoryLabel: "Streetwear",
    size: "L",
    price: 55,
    year: "2026",
    condition: "Nuevo · Drop 04",
    measurements: "Pecho 59 cm · Largo 72 cm",
    description: "Camiseta boxy de cuello alto acanalado con costuras expuestas y desgaste manual en puños y ruedo.",
    accent: "#ffffff",
    silhouette: "tee"
  },
  {
    id: "ZAZ-006",
    name: "Biker Leather Cropped Jacket",
    category: "vintage",
    categoryLabel: "Vintage",
    size: "M/L",
    price: 190,
    year: "1994",
    condition: "9/10 · Cuero genuino",
    measurements: "Pecho 57 cm · Largo 61 cm",
    description: "Chaqueta de cuero pesado con forro acolchado, hombros caídos y herrajes envejecidos de época.",
    accent: "#ffb86c",
    silhouette: "jacket"
  },
  {
    id: "ZAZ-007",
    name: "Knit Sweater Deconstructed",
    category: "archivo",
    categoryLabel: "Archivo",
    size: "L",
    price: 130,
    year: "2001",
    condition: "9/10 · Tejido abierto",
    measurements: "Pecho 61 cm · Largo 68 cm",
    description: "Suéter de punto grueso con caídas intencionales de tejido, mangas extra largas y acabado raw edge.",
    accent: "#ccff00",
    silhouette: "hoodie"
  },
  {
    id: "ZAZ-008",
    name: "Baggy Track Pants Nylon",
    category: "streetwear",
    categoryLabel: "Streetwear",
    size: "L",
    price: 88,
    year: "2026",
    condition: "Nuevo · Drop 04",
    measurements: "Cintura elástica · Largo 106 cm",
    description: "Pantalón deportivo ultrawide con vivos reflectantes laterales, forro de malla y topes metálicos en tobillo.",
    accent: "#ffffff",
    silhouette: "pants"
  },
  {
    id: "ZAZ-009",
    name: "Crossbody Utility Sling Bag",
    category: "accesorios",
    categoryLabel: "Accesorios",
    size: "ONE SIZE",
    price: 68,
    year: "2025",
    condition: "Nuevo · Edición cápsula",
    measurements: "34 cm × 22 cm × 10 cm",
    description: "Bolso cruzado modular con hebilla de liberación rápida, compartimento acolchado y lona resistente al agua.",
    accent: "#7dd3fc",
    silhouette: "bag"
  }
];

// Estado de la aplicación
let currentFilter = "all";
let searchQuery = "";
let sortOrder = "featured";
let selectedIds = JSON.parse(localStorage.getItem("zaz_selected_ids") || "[]");
let appointments = JSON.parse(localStorage.getItem("zaz_appointments") || "[]");

// Elementos del DOM
const productGrid = document.getElementById("productGrid");
const resultsCounter = document.getElementById("resultsCounter");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const filterButtons = document.querySelectorAll(".filter-btn");
const selectionCount = document.getElementById("selectionCount");
const drawer = document.getElementById("selectionDrawer");
const drawerList = document.getElementById("drawerList");
const drawerTotal = document.getElementById("drawerTotal");
const bookingSelectedList = document.getElementById("bookingSelectedList");
const modal = document.getElementById("productModal");
const modalBody = document.getElementById("modalBody");
const toastEl = document.getElementById("toast");

// Renderizar ilustración SVG técnica según tipo de prenda
function getGarmentSVG(item) {
  const c = item.accent;
  const shapes = {
    jacket: `
      <path d="M95 65 L140 82 L185 65 L195 92 L140 108 L85 92 Z" fill="#1d1d20"/>
      <path d="M85 92 L35 120 L22 230 L52 236 L70 148" fill="#18181b"/>
      <path d="M195 92 L245 120 L258 230 L228 236 L210 148" fill="#18181b"/>
      <path d="M70 135 L70 265 L210 265 L210 135 L195 92 L140 108 L85 92 Z" fill="#1f1f23"/>
      <line x1="140" y1="108" x2="140" y2="265" stroke="${c}" stroke-width="2.2"/>
      <rect x="84" y="190" width="40" height="48" fill="#141416"/>
      <rect x="156" y="190" width="40" height="48" fill="#141416"/>
    `,
    hoodie: `
      <path d="M105 58 Q140 35 175 58 L185 95 L95 95 Z" fill="#1d1d20"/>
      <path d="M95 90 L38 118 L26 232 L58 238 L74 148" fill="#18181b"/>
      <path d="M185 90 L242 118 L254 232 L222 238 L206 148" fill="#18181b"/>
      <path d="M74 135 L74 265 L206 265 L206 135 L185 90 L95 90 Z" fill="#1f1f23"/>
      <path d="M100 198 L180 198 L188 250 L92 250 Z" fill="#151518"/>
      <circle cx="140" cy="145" r="14" stroke="${c}" stroke-width="2"/>
    `,
    pants: `
      <path d="M88 55 L192 55 L205 275 L156 275 L140 140 L124 275 L75 275 Z" fill="#1f1f23"/>
      <line x1="88" y1="75" x2="192" y2="75" stroke="${c}" stroke-width="2"/>
      <rect x="82" y="145" width="32" height="46" fill="#141416"/>
      <rect x="166" y="145" width="32" height="46" fill="#141416"/>
      <line x1="140" y1="55" x2="140" y2="115" stroke="#888" stroke-width="1.5"/>
    `,
    tee: `
      <path d="M102 68 Q140 86 178 68 L235 102 L214 145 L192 132 L192 260 L88 260 L88 132 L66 145 L45 102 Z" fill="#1f1f23"/>
      <path d="M102 68 Q140 86 178 68" stroke="${c}" stroke-width="2.5"/>
      <path d="M115 135 L165 135 M125 155 L155 155 M140 120 L140 185" stroke="${c}" stroke-width="1.8"/>
    `,
    bag: `
      <path d="M75 115 L205 70" stroke="${c}" stroke-width="4"/>
      <rect x="68" y="115" width="144" height="105" rx="8" fill="#1f1f23"/>
      <rect x="82" y="132" width="116" height="35" fill="#141416"/>
      <rect x="95" y="178" width="40" height="26" stroke="${c}" stroke-width="1.8"/>
      <rect x="145" y="178" width="40" height="26" stroke="#888" stroke-width="1.5"/>
    `
  };

  return `
    <svg viewBox="0 0 280 310" aria-hidden="true">
      <rect width="280" height="310" fill="#101012"/>
      <g stroke="#222226" stroke-width="1">
        <line x1="0" y1="60" x2="280" y2="60"/>
        <line x1="0" y1="155" x2="280" y2="155"/>
        <line x1="0" y1="250" x2="280" y2="250"/>
        <line x1="70" y1="0" x2="70" y2="310"/>
        <line x1="210" y1="0" x2="210" y2="310"/>
      </g>
      <g stroke="#e4e4e7" stroke-width="2" fill="none" stroke-linejoin="round">
        ${shapes[item.silhouette] || shapes.jacket}
      </g>
      <text x="16" y="294" fill="#71717a" font-family="JetBrains Mono, monospace" font-size="10">${item.id} // ${item.year}</text>
    </svg>
  `;
}

// Notificación flotante
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2600);
}

// Renderizar catálogo filtrado y ordenado
function renderCatalog() {
  let filtered = PRODUCTS.filter((item) => {
    const matchesCategory = currentFilter === "all" || item.category === currentFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q) ||
      item.size.toLowerCase().includes(q) ||
      item.year.includes(q) ||
      item.description.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  if (sortOrder === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  }

  resultsCounter.textContent = `Mostrando ${filtered.length} ${filtered.length === 1 ? "prenda" : "prendas"}`;

  if (filtered.length === 0) {
    productGrid.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 3rem; border: 1px dashed var(--border); text-align: center;">
        <p style="margin-bottom: 1rem; color: var(--muted);">No encontramos prendas con ese filtro o búsqueda.</p>
        <button class="btn btn--outline" onclick="resetFilters()">Restablecer filtros</button>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = filtered
    .map((item) => {
      const isSelected = selectedIds.includes(item.id);
      return `
        <article class="product-card">
          <div class="product-card__media" onclick="openModal('${item.id}')">
            ${getGarmentSVG(item)}
            <span class="tag-pill tag--${item.category}">${item.categoryLabel}</span>
            <span class="size-pill">TALLA ${item.size}</span>
          </div>
          <div class="product-card__body">
            <span class="product-card__code">${item.id} · ${item.condition}</span>
            <h3 class="product-card__title" onclick="openModal('${item.id}')">${item.name}</h3>
            <p class="product-card__desc">${item.description}</p>
            <div class="product-card__footer">
              <span class="price">$${item.price} USD</span>
              <div class="card-actions">
                <button type="button" class="btn-sm" onclick="openModal('${item.id}')">Ficha</button>
                <button
                  type="button"
                  class="btn-sm ${isSelected ? "is-selected" : ""}"
                  onclick="toggleSelection('${item.id}')"
                >
                  ${isSelected ? "✓ En cita" : "+ Seleccionar"}
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function resetFilters() {
  currentFilter = "all";
  searchQuery = "";
  sortOrder = "featured";
  searchInput.value = "";
  sortSelect.value = "featured";
  filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
  renderCatalog();
}

// Selección de prendas para agendar
function toggleSelection(id) {
  const item = PRODUCTS.find((p) => p.id === id);
  if (!item) return;

  if (selectedIds.includes(id)) {
    selectedIds = selectedIds.filter((itemId) => itemId !== id);
    showToast(`Quitado: ${item.name}`);
  } else {
    selectedIds.push(id);
    showToast(`Añadido a tu cita: ${item.name}`);
  }

  localStorage.setItem("zaz_selected_ids", JSON.stringify(selectedIds));
  renderCatalog();
  updateSelectionUI();
}

function updateSelectionUI() {
  selectionCount.textContent = selectedIds.length;
  const selectedProducts = PRODUCTS.filter((p) => selectedIds.includes(p.id));

  // Actualizar drawer
  if (selectedProducts.length === 0) {
    drawerList.innerHTML = `<p class="muted">Aún no has añadido prendas. Explora el catálogo y selecciona las piezas que te gustaría probarte o revisar.</p>`;
    drawerTotal.textContent = "$0 USD";
  } else {
    drawerList.innerHTML = selectedProducts
      .map(
        (p) => `
        <div class="drawer-item">
          <div>
            <h4>${p.name}</h4>
            <span>${p.categoryLabel} · Talla ${p.size} · $${p.price} USD</span>
          </div>
          <button type="button" class="btn-sm" onclick="toggleSelection('${p.id}')">Quitar</button>
        </div>
      `
      )
      .join("");

    const total = selectedProducts.reduce((sum, p) => sum + p.price, 0);
    drawerTotal.textContent = `$${total} USD`;
  }

  // Actualizar caja en sección Agendar
  if (selectedProducts.length === 0) {
    bookingSelectedList.innerHTML = `<p class="muted">Aún no has seleccionado prendas del catálogo (opcional).</p>`;
  } else {
    bookingSelectedList.innerHTML = selectedProducts
      .map(
        (p) => `
        <span class="chip">
          ${p.name} (${p.size})
          <button type="button" aria-label="Quitar ${p.name}" onclick="toggleSelection('${p.id}')">×</button>
        </span>
      `
      )
      .join("");
  }
}

// Modal detalle
function openModal(id) {
  const item = PRODUCTS.find((p) => p.id === id);
  if (!item) return;
  const isSelected = selectedIds.includes(item.id);

  modalBody.innerHTML = `
    <div class="modal-grid">
      <div style="border: 1px solid var(--border);">${getGarmentSVG(item)}</div>
      <div>
        <span class="mono-tag">${item.id} // ${item.categoryLabel.toUpperCase()}</span>
        <h2 style="font-family: var(--font-display); font-size: 1.6rem; margin-bottom: 0.5rem;">${item.name}</h2>
        <p class="price" style="color: var(--accent); font-size: 1.25rem; margin-bottom: 1rem;">$${item.price} USD</p>
        <p style="color: var(--muted); font-size: 0.92rem;">${item.description}</p>
        <table class="specs-table">
          <tr><td>ESTILO</td><td>${item.categoryLabel}</td></tr>
          <tr><td>TALLA</td><td>${item.size}</td></tr>
          <tr><td>AÑO / ERA</td><td>${item.year}</td></tr>
          <tr><td>ESTADO</td><td>${item.condition}</td></tr>
          <tr><td>MEDIDAS</td><td>${item.measurements}</td></tr>
        </table>
        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <button type="button" class="btn btn--primary" onclick="toggleSelection('${item.id}'); openModal('${item.id}');">
            ${isSelected ? "✓ Seleccionada para cita" : "+ Añadir a mi cita"}
          </button>
          <a href="#agendar" class="btn btn--outline" onclick="closeModal()">Ir a agendar</a>
        </div>
      </div>
    </div>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

// Gestión de Citas (LocalStorage)
function renderAppointments() {
  const listEl = document.getElementById("appointmentsList");
  if (appointments.length === 0) {
    listEl.innerHTML = `<p class="muted">No tienes citas registradas todavía. Completa el formulario superior para reservar tu horario.</p>`;
    return;
  }

  listEl.innerHTML = appointments
    .map(
      (appt) => `
      <div class="appointment-card">
        <div class="appointment-card__top">
          <span>${appt.date} · ${appt.time}</span>
          <span>#${appt.code}</span>
        </div>
        <h4>${appt.name}</h4>
        <p><strong>Modalidad:</strong> ${appt.type}</p>
        <p><strong>Enfoque:</strong> ${appt.interest}</p>
        <p><strong>Prendas:</strong> ${appt.items.length > 0 ? appt.items.join(", ") : "Exploración libre en showroom"}</p>
        ${appt.notes ? `<p><strong>Notas:</strong> ${appt.notes}</p>` : ""}
        <button type="button" class="cancel-appt" onclick="cancelAppointment('${appt.code}')">Cancelar cita</button>
      </div>
    `
    )
    .join("");
}

function cancelAppointment(code) {
  appointments = appointments.filter((a) => a.code !== code);
  localStorage.setItem("zaz_appointments", JSON.stringify(appointments));
  renderAppointments();
  showToast("Cita cancelada");
}

// Eventos
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderCatalog();
  });
});

document.querySelectorAll("[data-filter-trigger]").forEach((card) => {
  card.addEventListener("click", () => {
    const targetFilter = card.dataset.filterTrigger;
    currentFilter = targetFilter;
    filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.filter === targetFilter));
    renderCatalog();
    document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
  });
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderCatalog();
});

sortSelect.addEventListener("change", (e) => {
  sortOrder = e.target.value;
  renderCatalog();
});

document.getElementById("openDrawerBtn").addEventListener("click", () => {
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
});

function closeDrawer() {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

document.getElementById("closeDrawerBtn").addEventListener("click", closeDrawer);
document.getElementById("closeDrawerBackdrop").addEventListener("click", closeDrawer);
document.getElementById("goToBookingBtn").addEventListener("click", closeDrawer);

document.getElementById("clearSelectionBtn").addEventListener("click", () => {
  selectedIds = [];
  localStorage.setItem("zaz_selected_ids", "[]");
  renderCatalog();
  updateSelectionUI();
  showToast("Selección vaciada");
});

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closeDrawer();
  }
});

// Menú móvil
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});

// Formulario de agendamiento
const dateInput = document.getElementById("appointmentDate");
const todayISO = new Date().toISOString().split("T")[0];
dateInput.min = todayISO;
dateInput.value = todayISO;

document.getElementById("bookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const selectedProducts = PRODUCTS.filter((p) => selectedIds.includes(p.id));

  const newAppt = {
    code: "ZAZ-" + Math.floor(1000 + Math.random() * 9000),
    name: document.getElementById("clientName").value.trim(),
    contact: document.getElementById("clientContact").value.trim(),
    type: document.getElementById("sessionType").value,
    date: document.getElementById("appointmentDate").value,
    time: document.getElementById("appointmentTime").value,
    interest: document.getElementById("styleInterest").value,
    notes: document.getElementById("clientNotes").value.trim(),
    items: selectedProducts.map((p) => `${p.name} (${p.size})`)
  };

  appointments.unshift(newAppt);
  localStorage.setItem("zaz_appointments", JSON.stringify(appointments));
  renderAppointments();

  e.target.reset();
  dateInput.value = todayISO;
  showToast(`¡Cita ${newAppt.code} confirmada!`);
  document.getElementById("appointmentsSection").scrollIntoView({ behavior: "smooth" });
});

// Inicializar
renderCatalog();
updateSelectionUI();
renderAppointments();
