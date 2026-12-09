# Contributing

Contributions that make estimating clearer and more reliable are welcome.

1. Open an issue describing the actual problem and expected behavior. Do not upload client information, passwords or private project documents.
2. Fork the repository, create a focused branch and run `npm start` with Node.js 22+.
3. Keep calculation logic in `src/calc.js`, rendering in `src/app.js` and PDF generation in `src/pdf.js`. Keep both language dictionaries synchronized.
4. Add meaningful regression tests for changed calculations or validation. Run `npm test` and `npm run build`.
5. Test the changed workflow in a browser, including a narrow mobile viewport. For PDF changes, render and inspect the generated pages.
6. Submit a pull request explaining the problem, resulting behavior and validation. Disclose AI assistance when material; review all contributed code yourself.

Do not submit trivial automated pull requests or inflate contribution statistics. Contributions are reviewed for usefulness and correctness. By contributing, you agree to license your contribution under the project's MIT license.

Useful future work includes accessible tagged PDFs, additional currencies, multiple tax rates, better decimal arithmetic and automated browser regression coverage. Discuss larger features first.
