# LovelyPDFs Architecture (overview)

Goal: Build a modular PDF-processing platform with a modern web UI and a backend that exposes per-tool endpoints.

Components:

- Frontend (React + Vite)
  - Pages for categories and individual tool flows
  - Upload widgets and previews
  - Calls backend endpoints to process files

- Backend (Node + Express)
  - `/api/tools` listing and per-tool endpoints (placeholders)
  - Implement file upload handling (multer), processing pipelines, and storage adapters
  - Integrate PDF libraries: pdf-lib, hummus (or wrappers), LibreOffice (for office conversions), imagemagick/ghostscript for images, tesseract for OCR

- Storage & Security
  - S3-compatible storage (for large files)
  - Virus scanning on uploads
  - Auth + rate limiting + per-file TTL

- Desktop & Mobile
  - Desktop: Electron wrapper around the web UI or native integration for scanning
  - Mobile: Capacitor/React Native wrappers and native camera scanning integration

Next steps
- Wire each backend route to a processing library or external service.
- Add tests for conversion fidelity and edge cases.
- Implement CI, monitoring, and metrics.
