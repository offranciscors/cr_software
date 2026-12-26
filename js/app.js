(() => {
  const STORAGE_KEY = "guzsi_control_diario_v2";
  const API_BASE =
    location.hostname === "localhost" || location.hostname === "127.0.0.1"
      ? "http://localhost:3000"
      : "https://cr-software.onrender.com";
  const API_TOKEN = "YyIeRBHrj2E3P5LV"; // Déjalo vacío si no usas cabecera en el frontend, o pon tu token si lo habilitaste
  let syncTimer = null;
  async function pullEstadoAtlas(fecha) {
    try {
      const res = await fetch(`${API_BASE}/api/estado/${fecha}`, {
        headers: {
          ...(API_TOKEN ? { "x-api-token": API_TOKEN } : {}),
        },
      });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  }
  async function sincronizarFecha(fecha) {
    const remoto = await pullEstadoAtlas(fecha);
    if (remoto && remoto.data) {
      state = migrateState(remoto.data);
      state.fecha = fecha;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      renderInventario();
      renderOperaciones();
      resetOperacionForm();
      loadAperturaInputs();
      renderVentaSelect();
      renderVentas();
      renderModificaciones();
      loadCierreInputs();
      renderReporte();
    }
  }
  function schedulePushAtlas(fecha, data) {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(async () => {
      try {
        await fetch(`${API_BASE}/api/estado/${fecha}`, {
          method: "PUT",
          headers: {
            "content-type": "application/json",
            ...(API_TOKEN ? { "x-api-token": API_TOKEN } : {}),
          },
          body: JSON.stringify(data),
        });
      } catch {
        // Queda seguro en localStorage
      }
    }, 600);
  }
  const DEFAULT_INVENTORY = [
    {
      id: 1,
      nombre: "Calculadora Casio",
      variante: "-",
      categoria: "Accesorio",
      cantidad: 5,
      nota: "",
    },
    {
      id: 2,
      nombre: "Cabeza Samsung 65W Trío",
      variante: "65W",
      categoria: "Accesorio",
      cantidad: 5,
      nota: "",
    },
    {
      id: 3,
      nombre: "Cargador Samsung Trío 65W",
      variante: "65W",
      categoria: "Accesorio",
      cantidad: 4,
      nota: "",
    },
    {
      id: 4,
      nombre: "Cargador genérico",
      variante: "-",
      categoria: "Accesorio",
      cantidad: 30,
      nota: "",
    },
    {
      id: 5,
      nombre: "Convertidor HDMI",
      variante: "-",
      categoria: "Accesorio",
      cantidad: 9,
      nota: "",
    },
    {
      id: 6,
      nombre: "Cabezal iPhone",
      variante: "-",
      categoria: "Accesorio",
      cantidad: 15,
      nota: "",
    },
    {
      id: 7,
      nombre: "Honor Play 20A",
      variante: "64x4",
      categoria: "Equipo",
      cantidad: 2,
      nota: "",
    },
    {
      id: 8,
      nombre: "Honor Play 20A",
      variante: "128x4",
      categoria: "Equipo",
      cantidad: 1,
      nota: "",
    },
    {
      id: 9,
      nombre: "Honor X5D",
      variante: "256GB",
      categoria: "Equipo",
      cantidad: 1,
      nota: "",
    },
    {
      id: 10,
      nombre: "Honor Choice T10",
      variante: "128x4",
      categoria: "Equipo",
      cantidad: 2,
      nota: "",
    },
    {
      id: 11,
      nombre: "Honor Choice T10",
      variante: "64x4",
      categoria: "Equipo",
      cantidad: 2,
      nota: "",
    },
    {
      id: 12,
      nombre: "Honor 600 Élite",
      variante: "256x8",
      categoria: "Equipo",
      cantidad: 1,
      nota: "Con audífonos",
    },
    {
      id: 13,
      nombre: "Honor X5c",
      variante: "256GB",
      categoria: "Equipo",
      cantidad: 1,
      nota: "",
    },
    {
      id: 14,
      nombre: "Honor X6e",
      variante: "256GB",
      categoria: "Equipo",
      cantidad: 1,
      nota: "",
    },
    {
      id: 15,
      nombre: "Honor Play 10",
      variante: "64GB",
      categoria: "Equipo",
      cantidad: 2,
      nota: "",
    },
    {
      id: 16,
      nombre: "Hotwav A17 Pro Max",
      variante: "128x4",
      categoria: "Equipo",
      cantidad: 2,
      nota: "",
    },
    {
      id: 17,
      nombre: "Hotwav X100 SE",
      variante: "64x4",
      categoria: "Equipo",
      cantidad: 1,
      nota: "",
    },
    {
      id: 18,
      nombre: "Infinix Smart 20",
      variante: "64x4",
      categoria: "Equipo",
      cantidad: 4,
      nota: "Salió 20e",
    },
    {
      id: 19,
      nombre: "Luz neón",
      variante: "-",
      categoria: "Accesorio",
      cantidad: 3,
      nota: "",
    },
    {
      id: 20,
      nombre: "Manos libres T37",
      variante: "T37",
      categoria: "Accesorio",
      cantidad: 1,
      nota: "",
    },
    {
      id: 21,
      nombre: "Micrófono SX8",
      variante: "SX8",
      categoria: "Accesorio",
      cantidad: 1,
      nota: "",
    },
    {
      id: 22,
      nombre: "Mini UPS Olax",
      variante: "20000",
      categoria: "Energía",
      cantidad: 1,
      nota: "",
    },
    {
      id: 23,
      nombre: "Mini UPS Calax",
      variante: "10400",
      categoria: "Energía",
      cantidad: 2,
      nota: "",
    },
    {
      id: 24,
      nombre: "Oukitel G7",
      variante: "-",
      categoria: "Equipo",
      cantidad: 1,
      nota: "",
    },
    {
      id: 25,
      nombre: "Oukitel WP53 Pro",
      variante: "-",
      categoria: "Equipo",
      cantidad: 1,
      nota: "",
    },
    {
      id: 26,
      nombre: "Oukitel WP56",
      variante: "-",
      categoria: "Equipo",
      cantidad: 1,
      nota: "",
    },
    {
      id: 27,
      nombre: "Oukitel C72",
      variante: "128x4",
      categoria: "Equipo",
      cantidad: 2,
      nota: "",
    },
    {
      id: 28,
      nombre: "Oukitel C62 GT",
      variante: "128x4",
      categoria: "Equipo",
      cantidad: 2,
      nota: "",
    },
  ];

  function nowLocalDatetime() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  const DEFAULT_STATE = {
    fecha: "2026-12-24",
    inventario: DEFAULT_INVENTORY,
    operaciones: [
      {
        id: 101,
        fechaHora: "2026-12-24T18:13",
        dealer: "009BN",
        lineasActivadas: 11,
        esim: 0,
        montoRecarga: 22200,
        disponibleGre: 33240.19,
        desconectadas: 0,
        recuperadas: 0,
        stockUsim: 63,
        stockEsim: 8,
        notas: "Corte inicial del día",
      },
    ],
    apertura: {
      fechaHora: "2026-12-24T08:30",
      bs: 0,
      usd: 0,
      nota: "",
    },
    ventas: [],
    modificaciones: [],
    cierre: {
      bsEfectivo: 0,
      puntoVenta: 209700,
      transferencias: 0,
      divisas: 0,
      comprobante: 209700,
      detalleDivisas: "",
    },
  };

  let state = migrateState(loadState());

  function loadState() {
    try {
      const saved =
        localStorage.getItem(STORAGE_KEY) ||
        localStorage.getItem("guzsi_control_diario_v1");
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn("No se pudo leer localStorage, usando datos base.", e);
    }
    return structuredClone(DEFAULT_STATE);
  }

  function migrateState(raw) {
    const base = structuredClone(DEFAULT_STATE);
    if (!raw || typeof raw !== "object") return base;
    return {
      fecha: raw.fecha || base.fecha,
      inventario: Array.isArray(raw.inventario)
        ? raw.inventario
        : base.inventario,
      operaciones: Array.isArray(raw.operaciones)
        ? raw.operaciones
        : raw.operacion
          ? [
              {
                id: Date.now(),
                fechaHora: `${raw.fecha || base.fecha}T18:00`,
                ...raw.operacion,
              },
            ]
          : base.operaciones,
      apertura: { ...base.apertura, ...(raw.apertura || {}) },
      ventas: Array.isArray(raw.ventas) ? raw.ventas : [],
      modificaciones: Array.isArray(raw.modificaciones)
        ? raw.modificaciones
        : [],
      cierre: { ...base.cierre, ...(raw.cierre || {}) },
    };
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    schedulePushAtlas(state.fecha, state);
  }

  function getEl(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatBs(value) {
    const num = Number(value) || 0;
    return `${num.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Bs`;
  }

  function formatUsd(value) {
    const num = Number(value) || 0;
    return `$${num.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  function formatFechaES(isoDate) {
    if (!isoDate) return "--/--/----";
    const [y, m, d] = isoDate.split("-");
    return `${d}/${m}/${y}`;
  }

  function formatFechaHoraES(dt) {
    if (!dt) return "--/--/---- --:--";
    const [datePart, timePart = ""] = dt.split("T");
    return `${formatFechaES(datePart)} ${timePart.slice(0, 5)}`.trim();
  }

  // ==================== PESTAÑAS ====================
  function activarPestana(tabId) {
    document
      .querySelectorAll(".tab-btn")
      .forEach((b) => b.classList.toggle("active", b.dataset.tab === tabId));
    document
      .querySelectorAll(".tab-panel")
      .forEach((p) => p.classList.toggle("active", p.id === tabId));
    if (tabId === "tab-cierre") {
      renderVentaSelect();
      renderVentas();
      renderModificaciones();
      renderReporte();
    }
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => activarPestana(btn.dataset.tab));
  });

  // ==================== FECHA GLOBAL ====================
  const fechaInput = getEl("fechaOperacion");
  fechaInput.value = state.fecha;
  fechaInput.addEventListener("change", () => {
    state.fecha = fechaInput.value;
    saveState();
    renderReporte();
  });

  // ==================== INVENTARIO ====================
  const tablaInvBody = getEl("tablaInventarioBody");
  const buscarInput = getEl("buscarProducto");
  const filtroCat = getEl("filtroCategoria");

  function renderInventario() {
    const q = buscarInput.value.trim().toLowerCase();
    const cat = filtroCat.value;

    const filtrados = state.inventario.filter((item) => {
      const matchCat = cat === "todos" || item.categoria === cat;
      const texto =
        `${item.nombre} ${item.variante} ${item.nota}`.toLowerCase();
      return matchCat && (!q || texto.includes(q));
    });

    tablaInvBody.innerHTML = "";
    if (!filtrados.length) {
      tablaInvBody.innerHTML = `<tr><td colspan="6" class="text-center">No se encontraron productos.</td></tr>`;
      return;
    }

    filtrados.forEach((item) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${escapeHtml(item.nombre)}</strong></td>
        <td>${escapeHtml(item.variante || "-")}</td>
        <td>${escapeHtml(item.categoria)}</td>
        <td class="text-center">
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}">-</button>
            <strong>${item.cantidad}</strong>
            <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
          </div>
        </td>
        <td>${escapeHtml(item.nota || "")}</td>
        <td class="text-center no-print">
          <div class="action-group">
            <button type="button" class="btn-sell" data-action="sell" data-id="${item.id}" ${item.cantidad <= 0 ? "disabled" : ""}>Vender</button>
            <button type="button" class="btn-delete" data-action="del" data-id="${item.id}">Eliminar</button>
          </div>
        </td>
      `;
      tablaInvBody.appendChild(tr);
    });
  }

  tablaInvBody.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const action = btn.dataset.action;
    const item = state.inventario.find((i) => i.id === id);
    if (!item) return;

    if (action === "inc") {
      item.cantidad += 1;
    } else if (action === "dec") {
      item.cantidad = Math.max(0, item.cantidad - 1);
    } else if (action === "sell") {
      activarPestana("tab-cierre");
      renderVentaSelect(item.id);
      getEl("ventaCantidad").value = 1;
      getEl("ventaCantidad").focus();
      return;
    } else if (action === "del") {
      if (!confirm(`¿Eliminar "${item.nombre}" del inventario?`)) return;
      state.inventario = state.inventario.filter((i) => i.id !== id);
    }

    saveState();
    renderInventario();
    renderVentaSelect();
    renderReporte();
  });

  buscarInput.addEventListener("input", renderInventario);
  filtroCat.addEventListener("change", renderInventario);

  getEl("formNuevoProducto").addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = getEl("prodNombre").value.trim();
    if (!nombre) return;

    state.inventario.unshift({
      id: Date.now(),
      nombre,
      variante: getEl("prodVariante").value.trim() || "-",
      categoria: getEl("prodCategoria").value,
      cantidad: Math.max(0, Number(getEl("prodCantidad").value) || 0),
      nota: getEl("prodNota").value.trim(),
    });

    saveState();
    e.target.reset();
    getEl("prodCantidad").value = 1;
    renderInventario();
    renderVentaSelect();
    renderReporte();
  });

  // ==================== OPERACIÓN / LÍNEAS (HISTORIAL) ====================
  const tablaOpBody = getEl("tablaOperacionesBody");

  function resetOperacionForm() {
    getEl("opEditId").value = "";
    getEl("opFechaHora").value = nowLocalDatetime();
    getEl("opDealer").value = state.operaciones[0]?.dealer || "009BN";
    getEl("opLineasActivadas").value = 0;
    getEl("opEsim").value = 0;
    getEl("opMontoRecarga").value = 0;
    getEl("opDisponibleGre").value = state.operaciones[0]?.disponibleGre || 0;
    getEl("opDesconectadas").value = 0;
    getEl("opRecuperadas").value = 0;
    getEl("opStockUsim").value = state.operaciones[0]?.stockUsim || 0;
    getEl("opStockEsim").value = state.operaciones[0]?.stockEsim || 0;
    getEl("opNotas").value = "";
    getEl("btnGuardarOperacion").textContent = "+ Agregar operación";
    getEl("btnCancelarEdicionOp").hidden = true;
  }

  function renderOperaciones() {
    tablaOpBody.innerHTML = "";
    if (!state.operaciones.length) {
      tablaOpBody.innerHTML = `<tr><td colspan="9" class="text-center">No hay operaciones registradas.</td></tr>`;
      return;
    }

    const ordenadas = [...state.operaciones].sort((a, b) =>
      (b.fechaHora || "").localeCompare(a.fechaHora || ""),
    );
    ordenadas.forEach((op) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${escapeHtml(formatFechaHoraES(op.fechaHora))}</td>
        <td>${escapeHtml(op.dealer)}</td>
        <td class="text-center"><strong>${op.lineasActivadas}</strong></td>
        <td class="text-center">${op.esim}</td>
        <td>${formatBs(op.montoRecarga)}</td>
        <td>${formatBs(op.disponibleGre)}</td>
        <td class="text-center">${op.stockUsim} / ${op.stockEsim}</td>
        <td>${escapeHtml(op.notas || "")}</td>
        <td class="text-center no-print">
          <div class="action-group">
            <button type="button" class="btn-edit" data-action="edit" data-id="${op.id}">Editar</button>
            <button type="button" class="btn-delete" data-action="del" data-id="${op.id}">Eliminar</button>
          </div>
        </td>
      `;
      tablaOpBody.appendChild(tr);
    });
  }

  getEl("formOperacion").addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = getEl("opEditId").value;
    const payload = {
      id: editId ? Number(editId) : Date.now(),
      fechaHora: getEl("opFechaHora").value || nowLocalDatetime(),
      dealer: getEl("opDealer").value.trim() || "009BN",
      lineasActivadas: Number(getEl("opLineasActivadas").value) || 0,
      esim: Number(getEl("opEsim").value) || 0,
      montoRecarga: Number(getEl("opMontoRecarga").value) || 0,
      disponibleGre: Number(getEl("opDisponibleGre").value) || 0,
      desconectadas: Number(getEl("opDesconectadas").value) || 0,
      recuperadas: Number(getEl("opRecuperadas").value) || 0,
      stockUsim: Number(getEl("opStockUsim").value) || 0,
      stockEsim: Number(getEl("opStockEsim").value) || 0,
      notas: getEl("opNotas").value.trim(),
    };

    if (editId) {
      state.operaciones = state.operaciones.map((op) =>
        op.id === payload.id ? payload : op,
      );
    } else {
      state.operaciones.unshift(payload);
    }

    saveState();
    resetOperacionForm();
    renderOperaciones();
    renderReporte();
  });

  tablaOpBody.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const action = btn.dataset.action;

    if (action === "edit") {
      const op = state.operaciones.find((o) => o.id === id);
      if (!op) return;
      getEl("opEditId").value = op.id;
      getEl("opFechaHora").value = op.fechaHora || nowLocalDatetime();
      getEl("opDealer").value = op.dealer;
      getEl("opLineasActivadas").value = op.lineasActivadas;
      getEl("opEsim").value = op.esim;
      getEl("opMontoRecarga").value = op.montoRecarga;
      getEl("opDisponibleGre").value = op.disponibleGre;
      getEl("opDesconectadas").value = op.desconectadas;
      getEl("opRecuperadas").value = op.recuperadas;
      getEl("opStockUsim").value = op.stockUsim;
      getEl("opStockEsim").value = op.stockEsim;
      getEl("opNotas").value = op.notas || "";
      getEl("btnGuardarOperacion").textContent = "Guardar cambios";
      getEl("btnCancelarEdicionOp").hidden = false;
      getEl("formOperacion").scrollIntoView({ behavior: "smooth" });
    } else if (action === "del") {
      if (!confirm("¿Eliminar esta operación del historial?")) return;
      state.operaciones = state.operaciones.filter((o) => o.id !== id);
      saveState();
      renderOperaciones();
      renderReporte();
    }
  });

  getEl("btnCancelarEdicionOp").addEventListener("click", resetOperacionForm);

  // ==================== APERTURA DE CAJA ====================
  const aperturaBindings = [
    ["aperturaFechaHora", "fechaHora"],
    ["aperturaBs", "bs"],
    ["aperturaUsd", "usd"],
    ["aperturaNota", "nota"],
  ];

  function loadAperturaInputs() {
    aperturaBindings.forEach(([id, key]) => {
      getEl(id).value =
        state.apertura[key] ?? (key === "fechaHora" ? nowLocalDatetime() : "");
    });
  }

  aperturaBindings.forEach(([id, key]) => {
    getEl(id).addEventListener("input", () => {
      state.apertura[key] =
        key === "bs" || key === "usd"
          ? Number(getEl(id).value) || 0
          : getEl(id).value;
      saveState();
      renderReporte();
    });
  });

  // ==================== VENTAS DE INVENTARIO ====================
  const ventaSelect = getEl("ventaProductoId");
  const tablaVentasBody = getEl("tablaVentasBody");

  function renderVentaSelect(selectedId = "") {
    ventaSelect.innerHTML = `<option value="">Selecciona un producto...</option>`;
    state.inventario.forEach((item) => {
      const opt = document.createElement("option");
      opt.value = item.id;
      opt.textContent = `${item.nombre} (${item.variante}) — Stock: ${item.cantidad}`;
      opt.disabled = item.cantidad <= 0;
      if (String(item.id) === String(selectedId)) opt.selected = true;
      ventaSelect.appendChild(opt);
    });
  }

  function renderVentas() {
    tablaVentasBody.innerHTML = "";
    if (!state.ventas.length) {
      tablaVentasBody.innerHTML = `<tr><td colspan="6" class="text-center">Sin ventas registradas hoy.</td></tr>`;
      return;
    }

    state.ventas.forEach((v) => {
      const montoTxt =
        [
          v.montoBs ? formatBs(v.montoBs) : "",
          v.montoUsd ? formatUsd(v.montoUsd) : "",
        ]
          .filter(Boolean)
          .join(" / ") || "-";

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${escapeHtml(v.hora)}</td>
        <td><strong>${escapeHtml(v.nombre)}</strong> <small>(${escapeHtml(v.variante)})</small></td>
        <td class="text-center">${v.cantidad}</td>
        <td>${escapeHtml(montoTxt)}</td>
        <td>${escapeHtml(v.nota || "")}</td>
        <td class="text-center">
          <button type="button" class="btn-delete" data-action="del-venta" data-id="${v.id}">Anular</button>
        </td>
      `;
      tablaVentasBody.appendChild(tr);
    });
  }

  getEl("formVentaInventario").addEventListener("submit", (e) => {
    e.preventDefault();
    const prodId = Number(ventaSelect.value);
    const cant = Math.max(1, Number(getEl("ventaCantidad").value) || 1);
    const item = state.inventario.find((i) => i.id === prodId);

    if (!item) {
      alert("Selecciona un producto válido.");
      return;
    }
    if (item.cantidad < cant) {
      alert(`Stock insuficiente. Solo quedan ${item.cantidad} unidades.`);
      return;
    }

    item.cantidad -= cant;
    const now = new Date();
    const hora = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

    state.ventas.unshift({
      id: Date.now(),
      productoId: item.id,
      nombre: item.nombre,
      variante: item.variante,
      cantidad: cant,
      montoBs: Number(getEl("ventaMontoBs").value) || 0,
      montoUsd: Number(getEl("ventaMontoUsd").value) || 0,
      nota: getEl("ventaNota").value.trim(),
      hora,
    });

    saveState();
    e.target.reset();
    getEl("ventaCantidad").value = 1;
    renderInventario();
    renderVentaSelect();
    renderVentas();
    renderReporte();
  });

  tablaVentasBody.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action='del-venta']");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const venta = state.ventas.find((v) => v.id === id);
    if (!venta) return;

    if (
      !confirm(
        `¿Anular la venta de ${venta.cantidad}x ${venta.nombre} y devolver el stock?`,
      )
    )
      return;

    const item = state.inventario.find((i) => i.id === venta.productoId);
    if (item) item.cantidad += venta.cantidad;

    state.ventas = state.ventas.filter((v) => v.id !== id);
    saveState();
    renderInventario();
    renderVentaSelect();
    renderVentas();
    renderReporte();
  });

  // ==================== MODIFICACIONES / NOVEDADES ====================
  const modFechaInput = getEl("modFechaHora");
  modFechaInput.value = nowLocalDatetime();
  const listaModEl = getEl("listaModificaciones");

  function renderModificaciones() {
    listaModEl.innerHTML = "";
    if (!state.modificaciones.length) {
      listaModEl.innerHTML = `<li class="mod-item"><span class="muted">Sin novedades registradas durante el día.</span></li>`;
      return;
    }

    state.modificaciones.forEach((m) => {
      const li = document.createElement("li");
      li.className = "mod-item";
      li.innerHTML = `
        <div>
          <span class="mod-meta">${escapeHtml(formatFechaHoraES(m.fechaHora))}</span>
          <span>${escapeHtml(m.anotacion)}</span>
        </div>
        <button type="button" class="btn-delete" data-id="${m.id}">Eliminar</button>
      `;
      listaModEl.appendChild(li);
    });
  }

  getEl("formModificacion").addEventListener("submit", (e) => {
    e.preventDefault();
    const anotacion = getEl("modAnotacion").value.trim();
    if (!anotacion) return;

    state.modificaciones.unshift({
      id: Date.now(),
      fechaHora: modFechaInput.value || nowLocalDatetime(),
      anotacion,
    });

    saveState();
    getEl("modAnotacion").value = "";
    modFechaInput.value = nowLocalDatetime();
    renderModificaciones();
    renderReporte();
  });

  listaModEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-id]");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    state.modificaciones = state.modificaciones.filter((m) => m.id !== id);
    saveState();
    renderModificaciones();
    renderReporte();
  });

  // ==================== CIERRE Y REPORTE ====================
  const cierreBindings = [
    ["cierreBsEfectivo", "bsEfectivo"],
    ["cierrePuntoVenta", "puntoVenta"],
    ["cierreTransferencias", "transferencias"],
    ["cierreDivisas", "divisas"],
    ["cierreComprobante", "comprobante"],
    ["cierreDetalleDivisas", "detalleDivisas"],
  ];

  function loadCierreInputs() {
    cierreBindings.forEach(([id, key]) => {
      getEl(id).value = state.cierre[key] ?? "";
    });
  }

  cierreBindings.forEach(([id, key]) => {
    getEl(id).addEventListener("input", () => {
      state.cierre[key] =
        key === "detalleDivisas"
          ? getEl(id).value
          : Number(getEl(id).value) || 0;
      saveState();
      renderReporte();
    });
  });

  function calcularTotalesOperacion() {
    const ops = state.operaciones;
    if (!ops.length) {
      return {
        cantidad: 0,
        dealer: "009BN",
        lineas: 0,
        esim: 0,
        recarga: 0,
        gre: 0,
        desconectadas: 0,
        recuperadas: 0,
        stockUsim: 0,
        stockEsim: 0,
        notas: "",
      };
    }

    const latest = [...ops].sort((a, b) =>
      (b.fechaHora || "").localeCompare(a.fechaHora || ""),
    )[0];
    return {
      cantidad: ops.length,
      dealer: latest.dealer || "009BN",
      lineas: ops.reduce((s, o) => s + (Number(o.lineasActivadas) || 0), 0),
      esim: ops.reduce((s, o) => s + (Number(o.esim) || 0), 0),
      recarga: ops.reduce((s, o) => s + (Number(o.montoRecarga) || 0), 0),
      gre: Number(latest.disponibleGre) || 0,
      desconectadas: ops.reduce(
        (s, o) => s + (Number(o.desconectadas) || 0),
        0,
      ),
      recuperadas: ops.reduce((s, o) => s + (Number(o.recuperadas) || 0), 0),
      stockUsim: Number(latest.stockUsim) || 0,
      stockEsim: Number(latest.stockEsim) || 0,
      notas: ops
        .map((o) => o.notas)
        .filter(Boolean)
        .join(" | "),
    };
  }

  function renderReporte() {
    const totOp = calcularTotalesOperacion();
    const c = state.cierre;
    const ap = state.apertura;

    const totalBs =
      (Number(c.bsEfectivo) || 0) +
      (Number(c.puntoVenta) || 0) +
      (Number(c.transferencias) || 0);
    const diff = totalBs - (Number(c.comprobante) || 0);
    const totalUnidades = state.inventario.reduce(
      (acc, item) => acc + (Number(item.cantidad) || 0),
      0,
    );

    getEl("repFecha").textContent = `Fecha: ${formatFechaES(state.fecha)}`;
    getEl("repDealer").textContent = totOp.dealer;

    getEl("repAperturaBs").textContent = formatBs(ap.bs);
    getEl("repAperturaUsd").textContent = formatUsd(ap.usd);
    getEl("repBsEfectivo").textContent = formatBs(c.bsEfectivo);
    getEl("repPv").textContent = formatBs(c.puntoVenta);
    getEl("repTransf").textContent = formatBs(c.transferencias);
    getEl("repTotalBs").textContent = formatBs(totalBs);
    getEl("repComprobante").textContent = formatBs(c.comprobante);

    const diffEl = getEl("repDiferencia");
    diffEl.textContent = formatBs(diff);
    diffEl.className = Math.abs(diff) < 0.01 ? "diff-ok" : "diff-warn";

    getEl("repDivisas").textContent = formatUsd(c.divisas);
    getEl("repDetalleDivisas").textContent = c.detalleDivisas
      ? `Detalle: ${c.detalleDivisas}`
      : "";

    getEl("repCantOperaciones").textContent = totOp.cantidad;
    getEl("repLineas").textContent = totOp.lineas;
    getEl("repEsim").textContent = totOp.esim;
    getEl("repRecarga").textContent = formatBs(totOp.recarga);
    getEl("repGre").textContent = formatBs(totOp.gre);
    getEl("repDesconectadas").textContent = String(
      totOp.desconectadas,
    ).padStart(2, "0");
    getEl("repRecuperadas").textContent = totOp.recuperadas;
    getEl("repStockSim").textContent =
      `${totOp.stockUsim} / ${totOp.stockEsim}`;

    const repVentas = getEl("repListaVentas");
    repVentas.innerHTML = state.ventas.length
      ? state.ventas
          .map(
            (v) =>
              `<li>[${escapeHtml(v.hora)}] ${v.cantidad}x ${escapeHtml(v.nombre)} (${escapeHtml(v.variante)})${v.nota ? ` — ${escapeHtml(v.nota)}` : ""}</li>`,
          )
          .join("")
      : "<li>Sin ventas registradas.</li>";

    const repMods = getEl("repListaModificaciones");
    repMods.innerHTML = state.modificaciones.length
      ? state.modificaciones
          .map(
            (m) =>
              `<li>[${escapeHtml(formatFechaHoraES(m.fechaHora))}] ${escapeHtml(m.anotacion)}</li>`,
          )
          .join("")
      : "<li>Sin novedades registradas.</li>";

    getEl("repNotas").textContent = totOp.notas ? `Notas: ${totOp.notas}` : "";
    getEl("repTotalItems").textContent = totalUnidades;
  }

  // ==================== EXPORTACIONES ====================
  getEl("btnCopiarTexto").addEventListener("click", async () => {
    const totOp = calcularTotalesOperacion();
    const c = state.cierre;
    const totalBs =
      (Number(c.bsEfectivo) || 0) +
      (Number(c.puntoVenta) || 0) +
      (Number(c.transferencias) || 0);

    const lineas = [
      "Buenas tardes ,",
      formatFechaES(state.fecha),
      "Guzsi2022 C.A.",
      `-Dealer: ${totOp.dealer}`,
      `-Cantidad de lineas activadas:${totOp.lineas}`,
      "-Actualización:",
      `-ESIM=${totOp.esim}`,
      `-Monto Recarga: ${totOp.recarga}Bs`,
      `-Disponible en GRE: ${totOp.gre}Bs`,
      `-Líneas desconectadas: ${String(totOp.desconectadas).padStart(2, "0")}`,
      `-Recuperación de Líneas Procesadas:${totOp.recuperadas}`,
      `-Stock de USIM: ${totOp.stockUsim}`,
      `-Stock ESIM: ${totOp.stockEsim}`,
      `-Total Caja Bs: ${totalBs.toFixed(2)}Bs`,
      `-Divisas: $${(Number(c.divisas) || 0).toFixed(2)}`,
    ];

    if (state.ventas.length) {
      lineas.push(
        "-Ventas inventario:",
        ...state.ventas.map(
          (v) => `  * ${v.cantidad}x ${v.nombre} (${v.hora})`,
        ),
      );
    }
    if (state.modificaciones.length) {
      lineas.push(
        "-Novedades:",
        ...state.modificaciones.map((m) => `  * ${m.anotacion}`),
      );
    }

    const texto = lineas.join("\n");
    try {
      await navigator.clipboard.writeText(texto);
      alert("Reporte copiado. Listo para pegar en WhatsApp.");
    } catch {
      prompt("Copia este texto para WhatsApp:", texto);
    }
  });

  getEl("btnDescargarPng").addEventListener("click", async () => {
    const card = getEl("reporteExportable");
    if (typeof html2canvas === "undefined") {
      alert("No se cargó html2canvas. Verifica tu conexión a internet.");
      return;
    }
    const canvas = await html2canvas(card, {
      scale: 2,
      backgroundColor: "#ffffff",
    });
    const link = document.createElement("a");
    link.download = `reporte-guzsi-${state.fecha}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  });

  getEl("btnImprimirPdf").addEventListener("click", () => window.print());

  // ==================== BACKUP JSON ====================
  getEl("btnExportJson").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    });
    const link = document.createElement("a");
    link.download = `backup-guzsi-${state.fecha}.json`;
    link.href = URL.createObjectURL(blob);
    link.click();
  });

  getEl("inputImportJson").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = migrateState(parsed);
        saveState();
        fechaInput.value = state.fecha;
        renderInventario();
        renderOperaciones();
        resetOperacionForm();
        loadAperturaInputs();
        renderVentaSelect();
        renderVentas();
        renderModificaciones();
        loadCierreInputs();
        renderReporte();
        alert("Copia de seguridad cargada correctamente.");
      } catch {
        alert("No se pudo leer el archivo JSON.");
      }
    };
    reader.readAsText(file);
  });

  // ==================== INICIALIZAR ====================
  renderInventario();
  renderOperaciones();
  resetOperacionForm();
  loadAperturaInputs();
  renderVentaSelect();
  renderVentas();
  renderModificaciones();
  loadCierreInputs();
  renderReporte();
})();
