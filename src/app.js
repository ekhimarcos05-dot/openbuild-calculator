import {
  area,
  materialQuantity,
  totals,
  lineTotal,
  sample,
  validateProject,
} from "./calc.js";
import { pdfBytes } from "./pdf.js";
const KEY = "openbuild.v1",
  $ = (s) => document.querySelector(s);
const dict = {
  es: {
    tag: "PRESUPUESTOS SIN COMPLICACIONES",
    title: "Cada gran obra empieza",
    title2: "con un buen cálculo.",
    intro:
      "Planifica materiales, mano de obra y márgenes en un solo lugar. Gratis, abierto y sin registro.",
    workspace: "Tu espacio de trabajo",
    local: "Guardado en este navegador",
    new: "Nuevo presupuesto",
    demo: "Cargar ejemplo",
    name: "Nombre del proyecto",
    client: "Referencia del cliente (opcional)",
    items: "Partidas de obra",
    itemsSub: "Desglosa tu proyecto y conoce el coste de cada trabajo.",
    add: "Añadir partida",
    description: "Descripción",
    unit: "Unidad",
    quantity: "Cantidad",
    material: "Material / unidad (€)",
    waste: "Merma (%)",
    hours: "Horas de trabajo",
    rate: "Coste / hora (€)",
    remove: "Eliminar",
    summary: "Resumen del presupuesto",
    direct: "Coste directo",
    materials: "Materiales",
    labor: "Mano de obra",
    extra: "Gastos adicionales (€)",
    margin: "Margen de beneficio (%)",
    tax: "Impuesto (%)",
    profit: "Beneficio estimado",
    net: "Base imponible",
    taxAmount: "Impuestos",
    total: "Total estimado",
    pdf: "Descargar PDF",
    export: "Exportar JSON",
    import: "Importar JSON",
    duplicate: "Duplicar",
    delete: "Eliminar presupuesto",
    formula:
      "Margen sobre venta: base = coste ÷ (1 − margen / 100). El impuesto se aplica a la base.",
    calc: "Calculadoras rápidas",
    calcSub: "De las medidas a las cantidades.",
    surface: "Superficie neta",
    length: "Largo (m)",
    width: "Ancho (m)",
    openings: "Huecos a descontar (m²)",
    calculate: "Calcular",
    use: "Añadir como partida",
    coverage: "Rendimiento por envase (m²)",
    packages: "Envases necesarios",
    compare: "Comparar presupuestos",
    compareSub: "Selecciona dos proyectos para ver la diferencia de costes.",
    difference: "Diferencia total (B − A)",
    empty: "Añade tu primera partida para empezar.",
    privacy:
      "Tus proyectos permanecen en este navegador. Exporta una copia para conservarlos.",
    note: "Precios de ejemplo ficticios. Introduce tus propios precios e impuestos; el resultado es una estimación.",
    saved: "Cambios guardados",
    error:
      "Revisa los valores. Usa números positivos, margen de 0 a 95 e impuesto de 0 a 100.",
    badImport:
      "Archivo no válido. Importa una copia JSON de OpenBuild (máximo 2 MB).",
    storage:
      "No se pudo guardar en este navegador. Exporta JSON para conservar los cambios.",
    confirm: "¿Eliminar este presupuesto? Esta acción no se puede deshacer.",
    downloaded: "Archivo preparado",
    unnamed: "Nuevo proyecto",
    line: "Nueva partida",
    limit: "Máximo 200 partidas y 50 proyectos.",
    demoLabel: "EJEMPLO FICTICIO",
    projects: "Proyecto activo",
    help: "Sin cuenta · Sin suscripción · Código abierto",
    materialCalc: "Estimación de material",
    added: "Partida añadida",
    reset: "Crear presupuesto",
    confirmDemo: "Se añadirá un ejemplo ficticio como proyecto nuevo.",
    areaError:
      "Comprueba las medidas. Los huecos no pueden superar la superficie.",
    currency: "Todos los importes en EUR",
    lang: "Idioma",
  },
  en: {
    tag: "STRAIGHTFORWARD CONSTRUCTION ESTIMATES",
    title: "Every great build starts",
    title2: "with a clear estimate.",
    intro:
      "Plan materials, labor and margins in one place. Free, open source and no sign-up.",
    workspace: "Your workspace",
    local: "Saved in this browser",
    new: "New estimate",
    demo: "Load example",
    name: "Project name",
    client: "Client reference (optional)",
    items: "Work items",
    itemsSub: "Break your project down and understand the cost of each task.",
    add: "Add work item",
    description: "Description",
    unit: "Unit",
    quantity: "Quantity",
    material: "Material / unit (€)",
    waste: "Waste (%)",
    hours: "Labor hours",
    rate: "Cost / hour (€)",
    remove: "Remove",
    summary: "Estimate summary",
    direct: "Direct cost",
    materials: "Materials",
    labor: "Labor",
    extra: "Additional costs (€)",
    margin: "Profit margin (%)",
    tax: "Tax (%)",
    profit: "Estimated profit",
    net: "Net amount",
    taxAmount: "Tax",
    total: "Estimated total",
    pdf: "Download PDF",
    export: "Export JSON",
    import: "Import JSON",
    duplicate: "Duplicate",
    delete: "Delete estimate",
    formula:
      "Margin on sales: net = cost ÷ (1 − margin / 100). Tax is applied to the net amount.",
    calc: "Quick calculators",
    calcSub: "From measurements to quantities.",
    surface: "Net surface area",
    length: "Length (m)",
    width: "Width (m)",
    openings: "Openings to subtract (m²)",
    calculate: "Calculate",
    use: "Add as work item",
    coverage: "Coverage per package (m²)",
    packages: "Packages needed",
    compare: "Compare estimates",
    compareSub: "Select two projects to compare their costs.",
    difference: "Total difference (B − A)",
    empty: "Add your first work item to get started.",
    privacy:
      "Your projects stay in this browser. Export a backup to keep them safe.",
    note: "Fictional example prices. Enter your own prices and tax rates; results are estimates.",
    saved: "Changes saved",
    error: "Check values. Use non-negative numbers, margin 0–95 and tax 0–100.",
    badImport: "Invalid file. Import an OpenBuild JSON backup (maximum 2 MB).",
    storage:
      "Could not save in this browser. Export JSON to keep your changes.",
    confirm: "Delete this estimate? This cannot be undone.",
    downloaded: "File prepared",
    unnamed: "New project",
    line: "New work item",
    limit: "Maximum 200 items and 50 projects.",
    demoLabel: "FICTIONAL EXAMPLE",
    projects: "Active project",
    help: "No account · No subscription · Open source",
    materialCalc: "Material estimate",
    added: "Work item added",
    reset: "Create estimate",
    confirmDemo: "A fictional example will be added as a new project.",
    areaError: "Check measurements. Openings cannot exceed the gross area.",
    currency: "All amounts in EUR",
    lang: "Language",
  },
};
let state = { lang: "es", projects: [], active: "" },
  storageProblem = false;
try {
  const stored = JSON.parse(localStorage.getItem(KEY) || "null");
  if (stored) {
    if (!Array.isArray(stored.projects) || stored.projects.length > 50)
      throw Error();
    state = {
      lang: stored.lang === "en" ? "en" : "es",
      projects: stored.projects.map(validateProject),
      active: stored.active,
    };
  }
} catch {
  storageProblem = true;
}
if (!state.projects.length) {
  const p = sample();
  state.projects = [p];
  state.active = p.id;
}
if (!state.projects.some((p) => p.id === state.active))
  state.active = state.projects[0].id;
const t = (k) => dict[state.lang][k] || k,
  esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
const money = (n) =>
  new Intl.NumberFormat(state.lang === "es" ? "es-ES" : "en-IE", {
    style: "currency",
    currency: "EUR",
  }).format(n);
const current = () => state.projects.find((p) => p.id === state.active);
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    storageProblem = false;
  } catch {
    storageProblem = true;
  }
  $("#save-state").textContent = t(storageProblem ? "storage" : "local");
}
function toast(key) {
  $("#status").textContent = t(key);
}
function field(
  label,
  key,
  value,
  { max = 1e9, text = false, scope = "project" } = {},
) {
  return `<label>${t(label)}<input data-scope="${scope}" data-key="${key}" ${text ? 'type="text" maxlength="120"' : 'type="number" min="0" step="any" max="' + max + '"'} value="${esc(value)}" ${key === "client" ? "" : "required"}></label>`;
}
function options(selected) {
  return state.projects
    .map(
      (p) =>
        `<option value="${esc(p.id)}" ${p.id === selected ? "selected" : ""}>${esc(p.name)}</option>`,
    )
    .join("");
}
function render() {
  const p = current();
  document.documentElement.lang = state.lang;
  $("#app").innerHTML =
    `<header><a class="brand" href="./"><img src="./icon.svg" alt="" width="36" height="36"><span>OpenBuild<span class="brand-light"> Calculator</span></span></a><div class="header-right"><span class="open-badge">OPEN SOURCE</span><label class="language"><span class="sr-only">${t("lang")}</span><select id="lang"><option value="es" ${state.lang === "es" ? "selected" : ""}>Español</option><option value="en" ${state.lang === "en" ? "selected" : ""}>English</option></select></label></div></header>
<main><section class="hero"><div><p class="eyebrow">${t("tag")}</p><h1>${t("title")}<br><em>${t("title2")}</em></h1><p class="intro">${t("intro")}</p><p class="hero-meta">${t("help")}</p></div><div class="blueprint" aria-hidden="true"><div class="plan-room room-a">24 m²</div><div class="plan-room room-b">12 m²</div><div class="plan-room room-c">48 m²</div><span class="plan-label">OPENBUILD / PLAN 01</span><span class="plan-plus">+</span></div></section>
<section class="workspace"><div class="section-heading"><div><p class="eyebrow">OPENBUILD / WORKSPACE</p><h2>${t("workspace")}</h2></div><div class="actions"><button id="demo" class="quiet">${t("demo")}</button><button id="new" class="primary">+ ${t("new")}</button></div></div><div class="project-strip"><label>${t("projects")}<select id="project">${options(p.id)}</select></label><p id="save-state">${t(storageProblem ? "storage" : "local")}</p><div class="actions small-actions"><button id="duplicate">${t("duplicate")}</button><button id="export">${t("export")}</button><button id="import">${t("import")}</button><button id="delete" class="danger">${t("delete")}</button></div></div>
<form id="estimate" novalidate><div class="project-meta">${field("name", "name", p.name, { text: true })}${field("client", "client", p.client, { text: true })}</div><div class="estimate-grid"><div class="items-panel"><div class="panel-heading"><div><h2>${t("items")}</h2><p>${t("itemsSub")}</p></div><span class="count">${p.lines.length}</span></div><div id="lines">${p.lines.length ? p.lines.map((l, i) => `<article class="line" data-id="${l.id}"><div class="line-title"><span class="item-index">${String(i + 1).padStart(2, "0")}</span>${field("description", "name", l.name, { text: true, scope: l.id })}<button type="button" data-remove="${l.id}" class="icon-button" aria-label="${t("remove")} ${esc(l.name)}">×</button></div><div class="line-fields">${field("quantity", "quantity", l.quantity, { scope: l.id })}<label>${t("unit")}<select data-scope="${l.id}" data-key="unit">${["m²", "m³", "m", "ud", "h"].map((u) => `<option ${u === l.unit ? "selected" : ""}>${u}</option>`).join("")}</select></label>${field("material", "material", l.material, { scope: l.id })}${field("waste", "waste", l.waste, { max: 100, scope: l.id })}${field("hours", "hours", l.hours, { scope: l.id })}${field("rate", "rate", l.rate, { scope: l.id })}</div><p class="line-subtotal" data-subtotal="${l.id}"></p></article>`).join("") : `<p class="empty">${t("empty")}</p>`}</div><button type="button" id="add" class="add-button">+ ${t("add")}</button><p class="footnote">${t("note")}</p></div><aside class="summary"><p class="eyebrow">${t("currency")}</p><h2>${t("summary")}</h2><div class="breakdown"><p>${t("materials")}<strong id="sum-material"></strong></p><p>${t("labor")}<strong id="sum-labor"></strong></p></div><div class="summary-inputs">${field("extra", "extra", p.extra)}${field("margin", "margin", p.margin, { max: 95 })}${field("tax", "tax", p.tax, { max: 100 })}</div><p class="formula">${t("formula")}</p><div class="breakdown"><p>${t("direct")}<strong id="sum-cost"></strong></p><p>${t("profit")}<strong id="sum-profit"></strong></p><p>${t("net")}<strong id="sum-net"></strong></p><p>${t("taxAmount")}<strong id="sum-tax"></strong></p></div><div class="grand-total"><span>${t("total")}</span><output id="sum-total"></output></div><button type="button" id="pdf" class="primary pdf-button">${t("pdf")} <span aria-hidden="true">↓</span></button></aside></div></form></section>
<section class="tools"><div class="section-heading"><div><p class="eyebrow">${t("calcSub")}</p><h2>${t("calc")}</h2></div></div><div class="tool-grid"><form id="area-form" class="tool-card"><span class="tool-icon">m²</span><h3>${t("surface")}</h3><div class="three-fields">${field("length", "length", 6, { scope: "area" })}${field("width", "width", 4, { scope: "area" })}${field("openings", "openings", 0, { scope: "area" })}</div><div class="tool-result"><output id="area-result">24 m²</output><button type="submit">${t("calculate")}</button><button type="button" id="use-area">${t("use")}</button></div></form><form id="material-form" class="tool-card"><span class="tool-icon">▧</span><h3>${t("materialCalc")}</h3><div class="three-fields">${field("surface", "surface", 24, { scope: "material" })}${field("coverage", "coverage", 2, { scope: "material" })}${field("waste", "waste", 10, { max: 100, scope: "material" })}</div><div class="tool-result"><output id="material-result">14</output><span>${t("packages")}</span><button type="submit">${t("calculate")}</button></div></form></div></section>
<section class="comparison"><div class="section-heading"><div><h2>${t("compare")}</h2><p>${t("compareSub")}</p></div></div><div class="comparison-body"><label>A<select id="compare-a">${options(p.id)}</select></label><label>B<select id="compare-b">${options(state.projects.find((x) => x.id !== p.id)?.id || p.id)}</select></label><div class="comparison-number"><span>${t("difference")}</span><output id="difference"></output></div></div><div id="compare-details" class="comparison-details"></div></section><footer><div class="brand">OpenBuild Calculator <span class="open-badge">MIT</span></div><p>${t("privacy")}</p></footer></main><input type="file" id="file" accept="application/json,.json" hidden><div id="status" role="status" aria-live="polite"></div>`;
  wire();
  update();
  compare();
}
function formValid() {
  const form = $("#estimate");
  if (!form.checkValidity()) {
    form.reportValidity();
    toast("error");
    return false;
  }
  return true;
}
function update() {
  const p = current();
  try {
    const sums = totals(p);
    for (const k of [
      "material",
      "labor",
      "cost",
      "profit",
      "net",
      "tax",
      "total",
    ])
      $("#sum-" + k).textContent = money(sums[k]);
    p.lines.forEach(
      (l) =>
        ($(`[data-subtotal="${l.id}"]`).textContent = money(
          lineTotal(l).total,
        )),
    );
    $("#pdf").disabled = false;
  } catch {
    $("#pdf").disabled = true;
    toast("error");
  }
}
function compare() {
  try {
    const a = totals(
        state.projects.find((p) => p.id === $("#compare-a").value),
      ),
      b = totals(state.projects.find((p) => p.id === $("#compare-b").value));
    $("#difference").textContent = money(b.total - a.total);
    $("#compare-details").textContent =
      `A: ${money(a.total)} · B: ${money(b.total)} | ${t("direct")}: A ${money(a.cost)} / B ${money(b.cost)}`;
  } catch {
    toast("error");
  }
}
function create(p) {
  if (!formValid()) return;
  if (state.projects.length >= 50) return toast("limit");
  state.projects.push(p);
  state.active = p.id;
  render();
  save();
}
function addLine(quantity = 1) {
  if (!formValid()) return;
  if (current().lines.length >= 200) return toast("limit");
  current().lines.push({
    id: crypto.randomUUID(),
    name: t("line"),
    unit: "m²",
    quantity,
    material: 0,
    waste: 0,
    hours: 0,
    rate: 0,
  });
  render();
  save();
  toast("added");
}
function download(bytes, type, name) {
  const url = URL.createObjectURL(new Blob([bytes], { type })),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  toast("downloaded");
}
function wire() {
  $("#lang").onchange = (e) => {
    if (!formValid()) {
      e.target.value = state.lang;
      return;
    }
    state.lang = e.target.value;
    render();
    save();
  };
  $("#project").onchange = (e) => {
    if (!formValid()) {
      e.target.value = state.active;
      return;
    }
    state.active = e.target.value;
    render();
    save();
  };
  $("#new").onclick = () =>
    create({
      id: crypto.randomUUID(),
      name: t("unnamed"),
      client: "",
      extra: 0,
      margin: 20,
      tax: 21,
      lines: [],
    });
  $("#demo").onclick = () => create(sample());
  $("#duplicate").onclick = () => {
    const p = structuredClone(current());
    p.id = crypto.randomUUID();
    p.name = (p.name + " (copy)").slice(0, 120);
    p.lines.forEach((l) => (l.id = crypto.randomUUID()));
    create(p);
  };
  $("#delete").onclick = () => {
    if (!confirm(t("confirm"))) return;
    state.projects = state.projects.filter((p) => p.id !== state.active);
    if (!state.projects.length)
      state.projects = [
        {
          id: crypto.randomUUID(),
          name: t("unnamed"),
          client: "",
          extra: 0,
          margin: 20,
          tax: 21,
          lines: [],
        },
      ];
    state.active = state.projects[0].id;
    render();
    save();
  };
  $("#add").onclick = () => addLine();
  document.querySelectorAll("[data-remove]").forEach(
    (b) =>
      (b.onclick = () => {
        if (!formValid()) return;
        current().lines = current().lines.filter(
          (l) => l.id !== b.dataset.remove,
        );
        render();
        save();
      }),
  );
  $("#estimate").onsubmit = (e) => e.preventDefault();
  $("#estimate").addEventListener("input", (e) => {
    const el = e.target;
    if (!el.dataset.key) return;
    const target =
      el.dataset.scope === "project"
        ? current()
        : current().lines.find((l) => l.id === el.dataset.scope);
    if (!target) return;
    el.setCustomValidity("");
    if (el.type === "text" && el.dataset.key === "name" && !el.value.trim())
      el.setCustomValidity(t("error"));
    if (!el.checkValidity()) {
      $("#pdf").disabled = true;
      toast("error");
      return;
    }
    const previous = target[el.dataset.key];
    target[el.dataset.key] = el.type === "number" ? Number(el.value) : el.value;
    try {
      totals(current());
    } catch {
      target[el.dataset.key] = previous;
      el.setCustomValidity(t("error"));
      $("#pdf").disabled = true;
      toast("error");
      return;
    }
    update();
    compare();
    if ($("#estimate").checkValidity()) {
      save();
      $("#project").selectedOptions[0].textContent = current().name;
      for (const id of ["compare-a", "compare-b"])
        for (const o of $("#" + id).options)
          if (o.value === current().id) o.textContent = current().name;
    }
  });
  $("#pdf").onclick = () => {
    if (!formValid()) return;
    try {
      download(
        pdfBytes(current(), state.lang),
        "application/pdf",
        "openbuild-estimate.pdf",
      );
    } catch {
      toast("error");
    }
  };
  $("#export").onclick = () => {
    if (!formValid()) return;
    download(
      JSON.stringify(
        { version: 1, project: validateProject(current()) },
        null,
        2,
      ),
      "application/json",
      "openbuild-project.json",
    );
  };
  $("#import").onclick = () => {
    if (formValid()) $("#file").click();
  };
  $("#file").onchange = async (e) => {
    try {
      const f = e.target.files[0];
      if (!f) return;
      if (f.size > 2e6) throw Error();
      const json = JSON.parse(await f.text());
      if (json.version !== 1) throw Error();
      const p = validateProject(json.project);
      p.id = crypto.randomUUID();
      p.lines.forEach((l) => (l.id = crypto.randomUUID()));
      create(p);
    } catch {
      toast("badImport");
    }
    e.target.value = "";
  };
  let lastArea = 24;
  function calcArea() {
    try {
      const f = $("#area-form");
      if (!f.reportValidity()) return null;
      const val = (k) => f.querySelector(`[data-key="${k}"]`).value;
      lastArea = area(val("length"), val("width"), val("openings"));
      $("#area-result").textContent = lastArea + " m²";
      return lastArea;
    } catch {
      toast("areaError");
      return null;
    }
  }
  $("#area-form").onsubmit = (e) => {
    e.preventDefault();
    calcArea();
  };
  $("#use-area").onclick = () => {
    const a = calcArea();
    if (a !== null) addLine(a);
  };
  $("#material-form").onsubmit = (e) => {
    e.preventDefault();
    try {
      const f = e.target;
      if (!f.reportValidity()) return;
      const val = (k) => f.querySelector(`[data-key="${k}"]`).value;
      $("#material-result").textContent = materialQuantity(
        val("surface"),
        val("coverage"),
        val("waste"),
      );
    } catch {
      toast("error");
    }
  };
  $("#compare-a").onchange = compare;
  $("#compare-b").onchange = compare;
}
render();
save();
