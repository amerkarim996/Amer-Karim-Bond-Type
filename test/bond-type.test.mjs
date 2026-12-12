import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const B = require("../lib.js");

test("electronegativity is read in any case and an unknown element is refused", () => {
  assert.equal(B.electronegativity("O"), 3.44);
  assert.equal(B.electronegativity("na"), 0.93);
  assert.equal(B.electronegativity("CL"), 3.16);
  assert.throws(() => B.electronegativity("Xx"), /مش في الجدول/);
  assert.throws(() => B.electronegativity(""), /اكتب رمز العنصر/);
});

test("the bond type follows the difference in electronegativity", () => {
  const ionic = B.bondType("Na", "Cl");
  assert.equal(ionic.difference.toFixed(2), "2.23");
  assert.equal(ionic.type, "ionic");
  assert.equal(ionic.moreNegative, "Cl");
  assert.equal(ionic.lessNegative, "Na");
  const polar = B.bondType("H", "Cl");
  assert.equal(polar.difference.toFixed(2), "0.96");
  assert.equal(polar.type, "polar covalent");
  assert.equal(polar.moreNegative, "Cl");
  const nonpolar = B.bondType("C", "H");
  assert.equal(nonpolar.difference.toFixed(2), "0.35");
  assert.equal(nonpolar.type, "covalent (nonpolar)");
  assert.equal(B.bondType("H", "H").type, "covalent (nonpolar)");
  assert.equal(B.bondType("O", "H").typeAr, "تساهمية قطبية");
});

test("the outer electrons of an atom", () => {
  assert.equal(B.valenceElectrons("C"), 4);
  assert.equal(B.valenceElectrons("cl"), 7);
  assert.equal(B.valenceElectrons("Na"), 1);
  assert.equal(B.valenceElectrons("O"), 6);
  assert.throws(() => B.valenceElectrons("Mn"), /مش محفوظ/); // manganese has an electronegativity but no valence count stored
});

test("the formula two ions make", () => {
  assert.equal(B.ionicFormula("Na", "Cl").formula, "NaCl");
  assert.equal(B.ionicFormula("Mg", "O").formula, "MgO");
  assert.equal(B.ionicFormula("Ca", "Cl").formula, "CaCl2");
  assert.equal(B.ionicFormula("Al", "O").formula, "Al2O3");
  assert.equal(B.ionicFormula("Al", "Cl").formula, "AlCl3");
  assert.equal(B.ionicFormula("Na", "O").formula, "Na2O");
  assert.equal(B.ionicFormula("Na", "S").formula, "Na2S");
  assert.equal(B.ionicFormula("Cl", "Mg").formula, "MgCl2", "the metal comes first whichever order you type");
  assert.equal(B.ionicFormula("Al", "O").metalCount, 2);
  assert.equal(B.ionicFormula("Al", "O").nonmetalCount, 3);
});

test("two ions of the same sign are refused", () => {
  assert.throws(() => B.ionicFormula("Na", "Mg"), /بنفس النوع/);
  assert.throws(() => B.ionicFormula("O", "Cl"), /بنفس النوع/);
});

test("the name in words", () => {
  assert.equal(B.compoundName("Na", "Cl"), "sodium chloride");
  assert.equal(B.compoundName("Mg", "O"), "magnesium oxide");
  assert.equal(B.compoundName("Ca", "Cl"), "calcium chloride");
});

test("the strongest force between molecules, and the boiling order it explains", () => {
  assert.equal(B.forces("H2O").force, "hydrogen bonding");
  assert.equal(B.forces("HCl").force, "dipole-dipole");
  assert.equal(B.forces("CH4").force, "van der Waals");
  assert.equal(B.forces("H2O").forceAr, "رابطة هيدروجينية");
  const order = B.orderByBoiling(["H2O", "CH4", "HCl"]);
  assert.deepEqual(order.map((s) => s.formula), ["CH4", "HCl", "H2O"]);
  assert.deepEqual(order.map((s) => s.boiling), [-161.6, -85.1, 100]);
  assert.throws(() => B.forces("C6H12O6"), /مش في الجدول/);
  assert.throws(() => B.orderByBoiling([]), /ترتيبها/);
});

test("the file defines the global the page calls, with no module in sight", () => {
  const source = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(typeof context.BondType, "object");
  assert.equal(context.BondType.bondType("Na", "Cl").type, "ionic");
});