export const MAX = 1e9;
export function number(value, max = MAX) {
  if (
    !["number", "string"].includes(typeof value) ||
    (typeof value === "string" && !value.trim())
  )
    throw new RangeError("Number required");
  const n = Number(value);
  if (!Number.isFinite(n) || n < 0 || n > max)
    throw new RangeError("Invalid non-negative number");
  return n;
}
export const round = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
export function area(length, width, openings = 0) {
  const gross = number(length) * number(width);
  if (number(openings) > gross) throw new RangeError("Openings exceed area");
  return round(number(gross - openings));
}
export function materialQuantity(surface, coverage, waste = 0) {
  if (number(coverage) === 0) throw new RangeError("Coverage must be positive");
  return number(
    Math.ceil((number(surface) * (1 + number(waste, 100) / 100)) / coverage),
  );
}
export function lineTotal(line) {
  const material = round(
    number(line.quantity) *
      number(line.material) *
      (1 + number(line.waste, 100) / 100),
  );
  const labor = round(number(line.hours) * number(line.rate));
  return {
    material: number(material),
    labor: number(labor),
    total: number(round(material + labor)),
  };
}
export function totals(project) {
  const lines = project.lines.map(lineTotal);
  const material = round(lines.reduce((s, l) => s + l.material, 0));
  const labor = round(lines.reduce((s, l) => s + l.labor, 0));
  const extra = round(number(project.extra));
  const cost = round(material + labor + extra);
  const margin = number(project.margin, 95);
  const net = round(cost / (1 - margin / 100));
  const profit = round(net - cost);
  const tax = round((net * number(project.tax, 100)) / 100);
  return {
    material,
    labor,
    extra,
    cost,
    net,
    profit,
    tax,
    total: number(round(net + tax)),
  };
}
export function validateProject(p) {
  if (
    !p ||
    typeof p !== "object" ||
    typeof p.id !== "string" ||
    typeof p.name !== "string" ||
    !p.name.trim() ||
    p.name.length > 120 ||
    typeof p.client !== "string" ||
    p.client.length > 120 ||
    !Array.isArray(p.lines) ||
    p.lines.length > 200
  )
    throw new Error("Invalid project");
  for (const l of p.lines) {
    if (
      !l ||
      typeof l.id !== "string" ||
      !/^[a-zA-Z0-9-]{1,80}$/.test(l.id) ||
      typeof l.name !== "string" ||
      !l.name.trim() ||
      l.name.length > 120 ||
      !["m²", "m³", "m", "ud", "h"].includes(l.unit)
    )
      throw new Error("Invalid line");
    lineTotal(l);
  }
  totals(p);
  return structuredClone({
    id: p.id,
    name: p.name,
    client: p.client,
    extra: p.extra,
    margin: p.margin,
    tax: p.tax,
    lines: p.lines.map((l) => ({
      id: l.id,
      name: l.name,
      unit: l.unit,
      quantity: l.quantity,
      material: l.material,
      waste: l.waste,
      hours: l.hours,
      rate: l.rate,
    })),
  });
}
export function sample() {
  return {
    id: crypto.randomUUID(),
    name: "Reforma de cocina · DEMO",
    client: "Cliente ficticio / Fictional client",
    extra: 180,
    margin: 20,
    tax: 21,
    lines: [
      {
        id: crypto.randomUUID(),
        name: "Pavimento / Flooring",
        unit: "m²",
        quantity: 24,
        material: 28,
        waste: 10,
        hours: 16,
        rate: 24,
      },
      {
        id: crypto.randomUUID(),
        name: "Pintura / Painting",
        unit: "m²",
        quantity: 48,
        material: 4.5,
        waste: 5,
        hours: 12,
        rate: 24,
      },
      {
        id: crypto.randomUUID(),
        name: "Instalación / Installation",
        unit: "ud",
        quantity: 1,
        material: 320,
        waste: 0,
        hours: 8,
        rate: 30,
      },
    ],
  };
}
