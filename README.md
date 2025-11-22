# LovelyPDFs

A modern web app skeleton for a full-featured PDF toolkit (UI + API).

Features (to implement):
- Merge, Split, Compress, Convert, Edit, OCR, Sign, Watermark, Redact, Crop, Compare, Protect/Unlock, Repair, Organize, Page Numbers, Scan-to-PDF, PDF/A, and more.

Structure:
- `frontend/` — React + Vite app (UI pages & components)
- `backend/` — Node + Express API (placeholder endpoints for each tool)
- `docs/` — architecture and next steps

Quick start (development)

1. Backend:
   - Open a terminal in `backend` and run:

```powershell
cd backend; npm install; npm run dev
```

2. Frontend:
   - Open a terminal in `frontend` and run:

```powershell
cd frontend; npm install; npm run dev
```

Notes:
- Each tool should be implemented as a backend service or integrated with a third-party library/service (eg. PDFLib, LibreOffice, cloud conversion APIs, Tesseract for OCR).
- This repo contains placeholders and a UI scaffold to organize the features.

Next steps:
- Wire backend endpoints to real PDF libraries and test each feature.
- Add authentication, rate limiting, file storage, and upload scanning.
- Add desktop (Electron) and mobile (React Native / Capacitor) app wrappers as needed.
