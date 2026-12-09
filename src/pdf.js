import { totals, lineTotal, validateProject } from "./calc.js";
// Small, dependency-free PDF writer. Built-in Helvetica with WinAnsi encoding.
function safe(s) {
  return String(s)
    .replace(/€/g, "EUR")
    .replace(/[–—]/g, "-")
    .replace(/[^\x20-\x7e\xa0-\xff]/g, "?")
    .replace(/([\\()])/g, "\\$1");
}
function wrap(s, size = 10) {
  // Conservative Helvetica widths in ems; wrap on word boundaries first.
  const width = (text) =>
    [...safe(text)].reduce(
      (sum, c) =>
        sum +
        (/[ilI.,:;'!| ]/.test(c)
          ? 0.3
          : /[mwMW@%]/.test(c)
            ? 1
            : /[A-Z]/.test(c)
              ? 0.78
              : 0.62),
      0,
    ) * size;
  const lines = [];
  let line = "";
  for (const word of String(s).split(/\s+/)) {
    if (line && width(line + " " + word) > 500) {
      lines.push(line);
      line = "";
    }
    for (const c of (line ? " " : "") + word) {
      if (width(line + c) > 500) {
        lines.push(line);
        line = "";
      }
      line += c;
    }
  }
  lines.push(line);
  return lines;
}
export function pdfBytes(raw, lang = "es") {
  const p = validateProject(raw),
    t = totals(p),
    en = lang === "en";
  const money = (n) => n.toFixed(2) + " EUR";
  const rows = [
    ["OPENBUILD", 22],
    [en ? "CONSTRUCTION ESTIMATE" : "PRESUPUESTO DE OBRA", 12],
    ["", 10],
    ...wrap(p.name).map((x) => [x, 16]),
    ...wrap(p.client).map((x) => [x, 11]),
    [new Date().toISOString().slice(0, 10), 10],
    ["", 10],
  ];
  p.lines.forEach((l, i) => {
    const a = lineTotal(l);
    rows.push(
      ...wrap(`${i + 1}. ${l.name}`).map((x) => [x, 12]),
      [
        `${l.quantity} ${l.unit} | ${en ? "Material" : "Material"}: ${money(a.material)} | ${en ? "Labor" : "Mano de obra"}: ${money(a.labor)}`,
        10,
      ],
      [`${en ? "Line total" : "Total partida"}: ${money(a.total)}`, 11],
      ["", 10],
    );
  });
  rows.push(
    ...[
      [en ? "Materials" : "Materiales", t.material],
      [en ? "Labor" : "Mano de obra", t.labor],
      [en ? "Additional costs" : "Gastos adicionales", t.extra],
      [en ? "Direct cost" : "Coste directo", t.cost],
      [
        `${en ? "Profit margin" : "Margen de beneficio"} (${p.margin}%)`,
        t.profit,
      ],
      [en ? "Net amount" : "Base imponible", t.net],
      [`${en ? "Tax" : "Impuesto"} (${p.tax}%)`, t.tax],
      [en ? "TOTAL ESTIMATE" : "TOTAL PRESUPUESTO", t.total],
    ].map(([k, v]) => [`${k}: ${money(v)}`, 12]),
    ["", 10],
    [
      en
        ? "Estimate only. Prices and taxes are entered by the user."
        : "Estimación. Los precios e impuestos son introducidos por el usuario.",
      9,
    ],
  );
  const pages = [];
  let page = [],
    height = 0;
  // Conservative wrapping also handles very long names and wide glyphs.
  for (const [text, size] of rows)
    for (const part of wrap(text, size)) {
      const h = size + 10;
      if (height + h > 710) {
        pages.push(page);
        page = [];
        height = 0;
      }
      page.push([part, size]);
      height += h;
    }
  if (page.length) pages.push(page);
  const objects = [
    "",
    "<< /Type /Catalog /Pages 2 0 R >>",
    "",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
  ];
  const kids = [];
  pages.forEach((rows, i) => {
    const pageId = objects.length,
      streamId = pageId + 1;
    kids.push(`${pageId} 0 R`);
    let y = 790;
    let stream = "0.08 0.22 0.19 rg\n";
    for (const [s, size] of rows) {
      stream += `BT /F1 ${size} Tf 45 ${y} Td (${safe(s)}) Tj ET\n`;
      y -= size + 10;
    }
    stream += `BT /F1 9 Tf 45 30 Td (${i + 1} / ${pages.length} | OpenBuild Calculator) Tj ET\n`;
    objects.push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${streamId} 0 R >>`,
      `<< /Length ${stream.length} >>\nstream\n${stream}endstream`,
    );
  });
  objects[2] = `<< /Type /Pages /Kids [${kids.join(" ")}] /Count ${kids.length} >>`;
  let out = "%PDF-1.4\n",
    offsets = [0];
  for (let i = 1; i < objects.length; i++) {
    offsets[i] = out.length;
    out += `${i} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xref = out.length;
  out += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let i = 1; i < objects.length; i++)
    out += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  out += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return Uint8Array.from(out, (c) => c.charCodeAt(0));
}
