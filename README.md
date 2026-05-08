# Enatega Invoice Generator

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Open%20Source-❤️-red?style=for-the-badge" />
</p>

<p align="center">
  A professional, open-source invoice generator built with React. Create, preview, and download beautiful PDF invoices — all in the browser, with zero backend required.
</p>

---

## ✨ Features

- **Live Preview** — See your invoice update in real time as you type
- **PDF Export** — Download a print-ready A4 PDF with one click (powered by `html2pdf.js`)
- **Logo Upload** — Add your brand logo directly from your device
- **Line Items** — Add, remove, and edit unlimited line items dynamically
- **Auto Due Date** — Setting the issue date auto-sets the due date to +30 days
- **Tax & Discount** — Apply percentage-based tax and discount rates
- **Notes & Terms** — Add custom notes and terms & conditions
- **Fully Responsive** — Works on desktop, tablet, and mobile
- **Zero Backend** — Runs entirely in the browser; no server, no database
- **Dark UI** — Sleek dark-mode editor interface with a clean white invoice output

---

## 📸 Screenshot

> _Editor (left) + Live Preview (right) with instant updates_

```
┌─────────────────────────────────────────────┐
│  Enatega Invoice         [Reset] [Download] │
├──────────────────┬──────────────────────────┤
│                  │   Live Preview    [A4]   │
│   ┌────────────┐ │ ┌──────────────────────┐ │
│   │ Logo Upload│ │ │  INVOICE  #INV-0001  │ │
│   └────────────┘ │ │  From ──────── To   │ │
│   Invoice #      │ │  ─────────────────── │ │
│   Issue Date     │ │  Item    Qty   Total │ │
│   Due Date       │ │  ─────────────────── │ │
│                  │ │  Subtotal  $0.00     │ │
│   From / To      │ │  Tax       $0.00     │ │
│   Line Items     │ │  Amount Due $0.00    │ │
│   Tax & Discount │ └──────────────────────┘ │
│   Notes & Terms  │   [Download Invoice PDF] │
└──────────────────┴──────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9+ (comes with Node.js) or [Yarn](https://yarnpkg.com/)

### Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/your-org/enatega-invoice.git
cd enatega-invoice

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open **http://localhost:5173** in your browser.

---

## 🛠️ Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server with hot reload |
| `npm run build` | Build the app for production (outputs to `dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint to check for code issues |

---

## 📁 Project Structure

```
enatega-invoice/
├── public/                    # Static assets (favicon, etc.)
├── src/
│   ├── components/
│   │   ├── Editor.jsx         # Left panel: all input fields
│   │   ├── Editor.module.css  # Editor styles (CSS Modules)
│   │   ├── Preview.jsx        # Right panel: live invoice preview
│   │   ├── Preview.module.css # Preview styles
│   │   └── InvoicePDF.jsx     # Hidden off-screen PDF render target
│   ├── hooks/
│   │   └── useInvoice.js      # All invoice state & computed totals
│   ├── utils/
│   │   └── pdf.js             # PDF download helper (html2pdf wrapper)
│   ├── styles/
│   │   └── global.css         # Design tokens, resets, animations
│   ├── App.jsx                # Root component, header, layout
│   ├── App.module.css         # App-level styles
│   └── main.jsx               # React entry point
├── index.html                 # HTML entry point
├── vite.config.js             # Vite configuration
└── package.json
```

---

## 🏗️ How It Works

### State Management

All invoice data lives in a single `useInvoice` custom hook (`src/hooks/useInvoice.js`). It exposes:

- `invoice` — the full invoice data object
- `update(field, value)` — update any top-level field
- `addItem / removeItem / updateItem` — manage line items
- `handleLogoUpload(file)` — handle logo file → base64 conversion
- `handleIssueDateChange(date)` — update issue date and auto-set due date
- `totals` — computed `{ subtotal, taxAmount, discountAmount, total }`

### PDF Generation

The `InvoicePDF` component renders a styled, white-background invoice in a `position: fixed; left: -9999px` div — always in the DOM but invisible. When you click "Download PDF", `html2pdf.js` captures that element and converts it to a downloadable A4 PDF.

### Styling

- **CSS Modules** for component-scoped styles (no class name collisions)
- **CSS Custom Properties** (variables) for the full design token system
- **Google Fonts**: Syne (display/headings) + DM Sans (body)
- **Material Symbols** for icons

---

## 🌐 Deployment

### Vercel (Recommended — one click)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Vercel auto-detects Vite — hit **Deploy**
4. Your app is live in ~30 seconds ✅

### Netlify

1. Push to GitHub
2. Go to [netlify.com](https://netlify.com) → New site from Git
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click **Deploy site** ✅

### Manual / Self-hosted

```bash
# Build the production bundle
npm run build

# The `dist/` folder is a static site — serve it with any static server:
npx serve dist

# Or with nginx — point your root to the dist/ folder
# Or upload dist/ to any S3 bucket / CDN
```

### GitHub Pages

```bash
npm install --save-dev gh-pages
```

Add to `package.json`:
```json
{
  "homepage": "https://your-username.github.io/enatega-invoice",
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

Then:
```bash
npm run deploy
```

---

## 🎨 Customisation

### Change the Currency

Open `src/utils/pdf.js` and update the `Intl.NumberFormat` locale and currency:

```js
// Default: USD
export const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

// Example: Euro
export const currency = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'EUR',
})
```

### Change the Default Due Date Offset

In `src/hooks/useInvoice.js`, find:

```js
dueDate.setDate(dueDate.getDate() + 30)  // change 30 to any number of days
```

### Change the Colour Scheme

All colours are CSS custom properties in `src/styles/global.css`:

```css
:root {
  --primary: #f5c842;   /* amber accent */
  --accent: #6c63ff;    /* purple accent */
  /* ... */
}
```

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feat/my-feature`
3. **Commit** your changes: `git commit -m 'feat: add my feature'`
4. **Push** to the branch: `git push origin feat/my-feature`
5. **Open** a Pull Request

### Ideas for Contributions

- [ ] Multiple currencies support
- [ ] Invoice templates / themes
- [ ] Local storage persistence
- [ ] Invoice number auto-increment
- [ ] Print-specific layout improvements
- [ ] Dark / light preview toggle
- [ ] i18n / translation support

---

## 📄 License

MIT © [Enatega](https://enatega.com) — see [LICENSE](./LICENSE) for details.

Free to use, modify, and distribute.

---

## 🙏 Credits

- Originally built as a WordPress plugin by **Muhammad Hussein**
- Converted to a standalone React app for the open-source community
- PDF export powered by [html2pdf.js](https://github.com/eKoopmans/html2pdf.js)
- Icons by [Google Material Symbols](https://fonts.google.com/icons)
- Fonts: [Syne](https://fonts.google.com/specimen/Syne) + [DM Sans](https://fonts.google.com/specimen/DM+Sans)

---

<p align="center">Made with ❤️ by the Enatega team</p>
