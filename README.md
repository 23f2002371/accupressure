# Pracheen Aarogya Trust – website

React + Vite + Tailwind CSS.

```bash
npm install
npm run dev      # local preview
npm run build    # production build (Vercel runs this automatically)
```

## Things to update before going live

- **UPI QR code** – replace `public/payment-qr.svg` with the Trust's real UPI QR image.
  If the file name or type changes (e.g. `payment-qr.png`), update `qrImage` in
  `src/data/portalData.js` → `BANK_DETAILS`.
- **UPI ID / bank details / phone numbers** – all in `src/data/portalData.js`.
- **Workshop dates** – `WORKSHOPS` in `src/data/portalData.js` (`dates`, `startDay`, `startMonth`).

## Where things are

| Page | File |
| --- | --- |
| Home (with course picker) | `src/pages/HomePage.jsx`, `src/components/CoursePicker.jsx` |
| Courses | `src/pages/CoursesPage.jsx` |
| Registration form (used on several pages) | `src/components/RegistrationForm.jsx` |
| QR payment page (opens in a new tab from the form) | `src/pages/PayQrPage.jsx` → `/pay-qr` |
| Icons (hand-drawn SVG set) | `src/components/Icon.jsx` |
| Colours, font, buttons, inputs | `tailwind.config.js`, `src/index.css` |

Font: **Anek Latin** (with Anek Devanagari for Hindi), loaded from Google Fonts in `index.html`.
