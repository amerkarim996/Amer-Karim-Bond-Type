# Amer Karim - Bond Type

The bonding part of the chemistry course as a working page: whether two elements make an ionic or a
covalent bond and how polar it is, the outer electrons of an atom, the formula and the name two ions make,
and the strongest force between the molecules of a substance with its boiling point.

Every number on the page comes from `lib.js`, the same file the test suite runs.

## What it does

- **The bond from the electronegativities**: the difference decides it, under 0.4 is nonpolar covalent,
  0.4 up to 1.8 is polar covalent, 1.8 and above is ionic, and the page also names which atom pulls the
  electrons towards it.
- **Outer electrons**: the number of dots an atom has in a dot diagram.
- **The ionic formula**: the two ion charges are criss-crossed and cancelled, so aluminium and oxygen give
  `Al2O3` while magnesium and oxygen give `MgO`, and the metal is put first whichever order you type.
- **The name in words**: sodium chloride, magnesium oxide, calcium chloride.
- **The forces between molecules**: hydrogen bonding, dipole-dipole or van der Waals for ten substances
  the course names, each with its boiling point, and a box that puts a list of them in boiling order, which
  is the order those forces explain.
- Refusals: an element that is not in the table, two ions of the same sign, an ion whose charge is not
  stored, a substance that is not in the list, and an empty ordering all raise a clear message.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`. One test loads the file in a bare context with no module and asserts the global the page
calls exists.

## Files

- `lib.js` - the electronegativities, the ion charges, the formula writer and the force table, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/bond-type.test.mjs` - the suite.

## License

MIT, Amer Karim.