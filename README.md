# Solar Lead Management System - Frontend

## Tech Stack
- React.js (with Vite)
- Tailwind CSS

## Folder Structure

```
frontend/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx           ← Entry point
    ├── App.jsx            ← Main app + Navbar + Routing
    ├── index.css          ← Tailwind CSS imports
    ├── utils/
    │   └── api.js         ← All API calls (fetch to backend)
    ├── pages/
    │   ├── Dashboard.jsx  ← Stats + recent leads
    │   ├── AddLead.jsx    ← Add lead form with validation
    │   └── LeadList.jsx   ← All leads table + filters
    └── components/
        └── StatusModal.jsx ← Popup to update lead status
```

## Setup Instructions

1. Make sure your backend is running on port 5000

2. Go into the frontend folder:
   ```bash
   cd frontend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open browser at: http://localhost:3000

## Features
- Dashboard with total leads, won leads, conversion rate, and recent 5 leads
- Add Lead form with full validation (phone 10-digit, email format, required fields)
- Lead list table with all details
- Filter by status, location, date range
- Update lead status via popup modal (full pipeline flow)
- Delete leads with confirmation
