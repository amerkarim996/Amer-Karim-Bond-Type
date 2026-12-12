// Amer Karim Bond Type - ionic or covalent from electronegativity, the ion charges, and the force holding molecules together (no DOM)
(function (root) {
  'use strict';

  // Pauling electronegativities of the elements the course uses.
  var EN = {
    H: 2.20, Li: 0.98, Be: 1.57, B: 2.04, C: 2.55, N: 3.04, O: 3.44, F: 3.98,
    Na: 0.93, Mg: 1.31, Al: 1.61, Si: 1.90, P: 2.19, S: 2.58, Cl: 3.16,
    K: 0.82, Ca: 1.00, Mn: 1.55, Fe: 1.83, Ni: 1.91, Cu: 1.90, Zn: 1.65,
    Br: 2.96, Ag: 1.93, Sn: 1.96, I: 2.66, Ba: 0.89, Pb: 2.33
  };

  // Outer electrons, which is what the electron-dot diagram counts.
  var VALENCE = {
    H: 1, Li: 1, Be: 2, B: 3, C: 4, N: 5, O: 6, F: 7,
    Na: 1, Mg: 2, Al: 3, Si: 4, P: 5, S: 6, Cl: 7,
    K: 1, Ca: 2, Fe: 2, Cu: 1, Zn: 2, Br: 7, Ag: 1, I: 7, Ba: 2, Pb: 4
  };

  // The charge each ion carries in the compounds the course writes.
  var ION = {
    H: 1, Li: 1, Na: 1, K: 1, Ag: 1,
    Mg: 2, Ca: 2, Ba: 2, Zn: 2, Fe: 2, Cu: 2, Pb: 2,
    Al: 3,
    F: -1, Cl: -1, Br: -1, I: -1,
    O: -2, S: -2,
    N: -3, P: -3
  };

  var ELEMENT_NAME = {
    H: 'hydrogen', Li: 'lithium', Be: 'beryllium', B: 'boron', C: 'carbon', N: 'nitrogen',
    O: 'oxygen', F: 'fluorine', Na: 'sodium', Mg: 'magnesium', Al: 'aluminium', Si: 'silicon',
    P: 'phosphorus', S: 'sulfur', Cl: 'chlorine', K: 'potassium', Ca: 'calcium', Fe: 'iron',
    Cu: 'copper', Zn: 'zinc', Br: 'bromine', Ag: 'silver', I: 'iodine', Ba: 'barium', Pb: 'lead'
  };

  var ANION_NAME = {
    F: 'fluoride', Cl: 'chloride', Br: 'bromide', I: 'iodide',
    O: 'oxide', S: 'sulfide', N: 'nitride', P: 'phosphide', H: 'hydride'
  };

  // Substances whose strongest intermolecular force the course names, with their boiling point in degrees C.
  var SUBSTANCES = {
    'H2O': { name: 'water', force: 'hydrogen bonding', boiling: 100 },
    'NH3': { name: 'ammonia', force: 'hydrogen bonding', boiling: -33.3 },
    'HF': { name: 'hydrogen fluoride', force: 'hydrogen bonding', boiling: 19.5 },
    'HCl': { name: 'hydrogen chloride', force: 'dipole-dipole', boiling: -85.1 },
    'HBr': { name: 'hydrogen bromide', force: 'dipole-dipole', boiling: -66.8 },
    'SO2': { name: 'sulfur dioxide', force: 'dipole-dipole', boiling: -10 },
    'CH4': { name: 'methane', force: 'van der Waals', boiling: -161.6 },
    'CO2': { name: 'carbon dioxide', force: 'van der Waals', boiling: -78.5 },
    'Cl2': { name: 'chlorine', force: 'van der Waals', boiling: -34.0 },
    'I2': { name: 'iodine', force: 'van der Waals', boiling: 184.3 }
  };

  var FORCE_AR = {
    'hydrogen bonding': 'رابطة هيدروجينية',
    'dipole-dipole': 'تجاذب ثنائي القطب',
    'van der Waals': 'قوى فان دير فالس',
    'ionic': 'رابطة أيونية',
    'covalent (nonpolar)': 'تساهمية غير قطبية',
    'polar covalent': 'تساهمية قطبية'
  };

  function symbol(v) {
    var s = String(v === undefined || v === null ? '' : v).trim();
    if (!s) throw new Error('اكتب رمز العنصر');
    var fixed = s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
    if (!(fixed in EN)) throw new Error('العنصر ' + s + ' مش في الجدول');
    return fixed;
  }

  function electronegativity(el) {
    return EN[symbol(el)];
  }

  // The bond between two elements, decided by the difference in electronegativity.
  function bondType(a, b) {
    var x = symbol(a), y = symbol(b);
    var d = Math.abs(EN[x] - EN[y]);
    var type = d < 0.4 ? 'covalent (nonpolar)' : (d < 1.8 ? 'polar covalent' : 'ionic');
    var more = EN[x] >= EN[y] ? x : y;
    var less = EN[x] >= EN[y] ? y : x;
    return {
      a: x, b: y, difference: d, type: type, typeAr: FORCE_AR[type],
      moreNegative: more, lessNegative: less
    };
  }

  // Outer electrons of one atom, the number of dots in the dot diagram.
  function valenceElectrons(el) {
    var s = symbol(el);
    if (!(s in VALENCE)) throw new Error('عدد إلكترونات التكافؤ لـ ' + s + ' مش محفوظ');
    return VALENCE[s];
  }

  function ionCharge(el) {
    var s = symbol(el);
    if (!(s in ION)) throw new Error('شحنة أيون ' + s + ' مش محفوظة');
    return ION[s];
  }

  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { var t = b; b = a % b; a = t; }
    return a || 1;
  }

  // The formula of the compound two ions make, criss-crossing the charges and cancelling.
  function ionicFormula(a, b) {
    var x = symbol(a), y = symbol(b);
    var qx = ION[x], qy = ION[y];
    if (qx === undefined) throw new Error('شحنة أيون ' + x + ' مش محفوظة');
    if (qy === undefined) throw new Error('شحنة أيون ' + y + ' مش محفوظة');
    if ((qx > 0) === (qy > 0)) throw new Error('الاتنين بنفس النوع من الشحنة، مش بيكوّنوا مركب أيوني');
    var metal = qx > 0 ? x : y;
    var nonmetal = qx > 0 ? y : x;
    var qm = Math.abs(qx > 0 ? qx : qy);
    var qn = Math.abs(qx > 0 ? qy : qx);
    var g = gcd(qm, qn);
    var nm = qn / g, nn = qm / g;
    return {
      formula: metal + (nm > 1 ? nm : '') + nonmetal + (nn > 1 ? nn : ''),
      metal: metal, nonmetal: nonmetal,
      metalCount: nm, nonmetalCount: nn
    };
  }

  // The name in words, metal first then the nonmetal with its -ide ending.
  function compoundName(a, b) {
    var f = ionicFormula(a, b);
    var anion = ANION_NAME[f.nonmetal];
    if (!anion) throw new Error('اسم الأيون ' + f.nonmetal + ' مش محفوظ');
    return ELEMENT_NAME[f.metal] + ' ' + anion;
  }

  // The strongest force between the molecules of one of the listed substances.
  function forces(formula) {
    var key = String(formula === undefined || formula === null ? '' : formula).trim();
    var hit = SUBSTANCES[key] || SUBSTANCES[key.replace(/\s+/g, '')];
    if (!hit) throw new Error('المادة ' + formula + ' مش في الجدول');
    return { formula: key, name: hit.name, force: hit.force, forceAr: FORCE_AR[hit.force], boiling: hit.boiling };
  }

  // The listed substances in boiling point order, coldest first, which is the order the forces explain.
  function orderByBoiling(formulas) {
    if (!Array.isArray(formulas) || formulas.length === 0) throw new Error('اكتب المواد المطلوب ترتيبها');
    return formulas.map(forces).sort(function (x, y) { return x.boiling - y.boiling; });
  }

  var api = {
    EN: EN,
    SUBSTANCES: SUBSTANCES,
    electronegativity: electronegativity,
    bondType: bondType,
    valenceElectrons: valenceElectrons,
    ionCharge: ionCharge,
    ionicFormula: ionicFormula,
    compoundName: compoundName,
    forces: forces,
    orderByBoiling: orderByBoiling
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.BondType = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);