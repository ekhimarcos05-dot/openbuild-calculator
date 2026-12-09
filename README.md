# OpenBuild Calculator

**Clear construction estimates for small contractors, tradespeople and homeowners.**

A free, open-source web app for planning renovation costs, measuring surfaces, estimating material quantities and downloading PDF estimates. Available in Spanish and English, with no account, subscriptions, analytics or paid APIs.

**[Open the live application](https://openbuild-calculator-ekhi.dressykestrel8.chatgpt.site)**

The initial implementation was developed with AI coding assistance and validated with automated calculations and real browser checks. This is a new project; no adoption or external contributor statistics are claimed.

Small teams often need a transparent estimate without a complex construction management suite. OpenBuild keeps material costs, labor, additional expenses, sales margin and tax visible and editable in one workspace.

![Real desktop screenshot](docs/screenshots/estimate-es.jpg)

## Features

- Multiple estimates: create, rename, switch, duplicate and delete projects.
- Up to 200 editable work items per project, with quantities, units, unit material cost, waste allowance, labor hours and hourly cost.
- Live material, labor, direct cost, profit, net amount, tax and total calculations.
- True profit margin on sales, explicitly distinguished from markup.
- Configurable tax percentage; EUR amounts with locale-aware display.
- Net rectangular area calculator with openings deducted.
- Whole-package material quantity calculator with coverage and waste.
- Add measured area directly to a work item.
- Compare two estimates, including direct costs and total difference.
- Direct PDF download, including automatic pagination.
- Local browser storage, JSON export/import and validated backups.
- Responsive layout, labeled form controls and keyboard focus states.
- Clearly fictional kitchen renovation example.

## Quick start

Install [Node.js](https://nodejs.org/) 22 or newer, then open a terminal in this directory:

```sh
npm start
```

Open **http://127.0.0.1:4173**. No `npm install` is required: the project has zero third-party runtime or development dependencies.

```sh
npm test       # Node's built-in test runner
npm run build # Copy deployable files to dist/
```

Use a local HTTP server rather than opening `index.html` directly: native ES modules require HTTP. Static production hosting needs only `dist/`.

## Using an estimate

1. Choose **Nuevo presupuesto / New estimate**, or load the fictional example.
2. Name the project and optionally enter a client reference.
3. Add work items. Material cost is per quantity unit. Labor uses total hours per work item, not hours per material unit.
4. Enter additional costs, profit margin and tax. All rates and prices are supplied by you; the example is not a market price database.
5. Download a PDF for sharing and export JSON for an editable backup.
6. Duplicate a project to compare alternative materials, costs or margins.

The interface defaults to Spanish. Change language in the top-right menu. Project names and descriptions are user content and are not automatically translated.

## Calculation rules

```text
material cost = quantity × unit material cost × (1 + waste / 100)
labor cost    = total work-item hours × hourly cost
direct cost   = sum(material costs) + sum(labor costs) + additional costs
net amount    = direct cost / (1 − sales margin / 100)
profit        = net amount − direct cost
tax amount    = net amount × tax / 100
total         = net amount + tax amount
net area      = length × width − openings
packages      = ceil(area × (1 + waste / 100) / coverage per package)
```

Money is rounded to two decimals at each material/labor line and subsequent summary stage. Net area is rounded to two decimals. Margin is 0–95%, tax and waste are 0–100%. Inputs and computed totals are limited to 1 billion to avoid unsafe numeric magnitudes. Native decimal arithmetic is appropriate for estimates; this is not accounting or invoicing software. The default tax is an editable example, not a determination of the applicable rate.

For the included fictional kitchen example: materials **€1,286.00**, labor **€912.00**, expenses **€180.00**, direct cost **€2,378.00**, net **€2,972.50**, tax **€624.23**, total **€3,596.73**.

## Data and privacy

Estimates are stored only in this browser's `localStorage`, scoped to the website origin. There is no backend, authentication, synchronization, telemetry or external font request. Clearing browser data removes local estimates. Export JSON regularly. A backup contains the project fields you enter: review it before sharing. The production host may keep ordinary HTTP access logs independently of the app.

Imports accept one version-1 project per file, at most 2 MB, with up to 200 work items; unknown properties are discarded. Imported IDs are regenerated. The app allows 50 locally saved projects. A storage error is shown if persistence is unavailable.

## Project structure

```text
src/app.js       Interface, translation strings and project management
src/calc.js      Pure calculations and project validation
src/pdf.js       Small PDF writer with no third-party dependency
src/style.css    Responsive styles
tests/          Automated calculation, validation and PDF tests
scripts/        Local HTTP server and static build
examples/       Fictional JSON backup and generated sample PDF
docs/           User guide, testing record and actual screenshots
.github/        Automated test/build and GitHub Pages workflows
```

## Deployment

For GitHub Pages, push to a public GitHub repository, then set **Settings → Pages → Build and deployment → Source: GitHub Actions**. The included `pages.yml` workflow tests and builds before deploying. It uses relative asset paths and supports repository subpaths. No keys are needed. GitHub may ask the account owner to enable Actions/Pages. Alternatively, upload the contents of `dist/` to a static web host.

## Scope and limitations

- Estimates only: no invoice numbering, legal quote terms, signing or compliance certification.
- One project-wide tax percentage, EUR only, no tax exemptions or mixed rates.
- Rectangular area; no structural calculations, engineering advice or live supplier prices.
- Browser-local data; no cloud collaboration or automatic recovery across devices.
- PDF text uses built-in Helvetica/WinAnsi for Spanish and English. Unsupported scripts/emoji appear as `?`. PDFs contain selectable text and pagination but no PDF accessibility tagging.
- No market adoption, download counts or contributor claims are implied by this release.

See [the user guide](docs/USER-GUIDE.md), [testing record](docs/TESTING.md) and [contribution guide](CONTRIBUTING.md).

## Screenshots

These are real browser captures of fictional data, not generated mockups.

![Desktop overview](docs/screenshots/desktop-es.jpg)

<img src="docs/screenshots/mobile-es.jpg" alt="Mobile layout at 390 CSS pixels" width="320">

## License

[MIT](LICENSE). Original application code, icon and styles are included. No third-party code libraries are bundled. Node.js and GitHub Actions are external execution tools with their own licenses and terms.
