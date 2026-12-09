import test from "node:test";
import assert from "node:assert/strict";
import {
  area,
  materialQuantity,
  lineTotal,
  totals,
  sample,
  validateProject,
} from "../src/calc.js";
import { pdfBytes } from "../src/pdf.js";
test("Net area subtracts openings", () => assert.equal(area(6, 4, 2), 22));
test("Area rejects impossible openings", () =>
  assert.throws(() => area(2, 2, 5)));
test("Packages round up after waste", () =>
  assert.equal(materialQuantity(24, 2, 10), 14));
test("Zero coverage is rejected", () =>
  assert.throws(() => materialQuantity(24, 0)));
test("Line materials include waste and labor uses hours", () =>
  assert.deepEqual(
    lineTotal({ quantity: 10, material: 20, waste: 10, hours: 5, rate: 30 }),
    { material: 220, labor: 150, total: 370 },
  ));
test("True margin and configurable tax", () => {
  const p = {
    lines: [{ quantity: 10, material: 20, waste: 0, hours: 5, rate: 20 }],
    extra: 100,
    margin: 20,
    tax: 21,
  };
  assert.deepEqual(totals(p), {
    material: 200,
    labor: 100,
    extra: 100,
    cost: 400,
    net: 500,
    profit: 100,
    tax: 105,
    total: 605,
  });
});
test("No tax and no margin", () =>
  assert.equal(
    totals({ lines: [], extra: 15.42, margin: 0, tax: 0 }).total,
    15.42,
  ));
test("Empty estimate is zero", () =>
  assert.equal(totals({ lines: [], extra: 0, margin: 20, tax: 21 }).total, 0));
test("Invalid and nonfinite numbers are rejected", () => {
  for (const n of [-1, NaN, Infinity, 1e10]) assert.throws(() => area(n, 2));
});
test("Excessive margin and tax rejected", () => {
  const p = sample();
  p.margin = 100;
  assert.throws(() => totals(p));
  p.margin = 20;
  p.tax = 101;
  assert.throws(() => totals(p));
});
test("Sample has independently computed total", () => {
  const t = totals(sample());
  assert.equal(t.material, 1286);
  assert.equal(t.labor, 912);
  assert.equal(t.cost, 2378);
  assert.equal(t.net, 2972.5);
  assert.equal(t.total, 3596.73);
});
test("Project validation removes unknown fields", () => {
  const p = sample();
  p.password = "not retained";
  assert.equal(validateProject(p).password, undefined);
});
test("Malformed imports rejected", () => {
  assert.throws(() => validateProject({}));
  const p = sample();
  p.lines[0].unit = "invalid";
  assert.throws(() => validateProject(p));
});
test("JSON backup round trip preserves results", () => {
  const p = sample();
  const restored = validateProject(JSON.parse(JSON.stringify(p)));
  assert.deepEqual(totals(restored), totals(p));
});
test("PDF is binary PDF with valid xref positions and escaped input", () => {
  const p = sample();
  p.name = "Test (A) \\ Example";
  const s = Buffer.from(pdfBytes(p)).toString("latin1");
  assert.ok(s.startsWith("%PDF-1.4"));
  assert.ok(s.endsWith("%%EOF"));
  assert.ok(s.includes("Test \\(A\\) \\\\ Example"));
  const x = Number(s.match(/startxref\n(\d+)/)[1]);
  assert.equal(s.slice(x, x + 4), "xref");
  const offsets = [...s.matchAll(/(\d{10}) 00000 n/g)].map((m) => Number(m[1]));
  offsets.forEach((v, i) => assert.ok(s.slice(v).startsWith(`${i + 1} 0 obj`)));
});
test("Long PDFs paginate and preserve last item", () => {
  const p = sample();
  p.lines = Array.from({ length: 200 }, (_, i) => ({
    ...p.lines[0],
    id: String(i),
    name: "Work item " + i,
  }));
  const s = Buffer.from(pdfBytes(p, "en")).toString("latin1");
  assert.ok(Number(s.match(/\/Count (\d+)/)[1]) > 1);
  assert.ok(s.includes("Work item 199"));
  assert.ok(s.includes("3596") === false);
});
test("Spanish Latin characters retained in PDF", () => {
  const p = sample();
  p.name = "Reforma: habitación y baño";
  const s = Buffer.from(pdfBytes(p)).toString("latin1");
  assert.ok(s.includes(p.name));
});
test("Null, empty strings and booleans are not numbers", () => {
  for (const n of [null, "", true]) assert.throws(() => area(n, 1));
});
test("Oversized results are rejected", () =>
  assert.throws(() =>
    lineTotal({ quantity: 1e9, material: 1e9, waste: 0, hours: 0, rate: 0 }),
  ));
test("Unsafe imported identifiers rejected", () => {
  const p = sample();
  p.lines[0].id = '\" onclick=\"alert(1)';
  assert.throws(() => validateProject(p));
});
