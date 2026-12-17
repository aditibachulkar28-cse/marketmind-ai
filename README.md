# MarketMind AI — Digital Marketing Performance Analysis & Growth Recommendation System

MarketMind AI is a full-stack SaaS platform built for digital marketing campaign ingestion, weighted KPI calculation, multi-dimensional analytics, Gemini AI marketing audits, and executive PDF reporting.

---

## Six Core Application Modules

1. **Executive Dashboard** — 11 real-time SQLite KPIs (Total Spend, Revenue Generated, Impressions, Clicks, Conversions, Avg CTR, Avg CPC, Avg CPA, Conversion Rate, ROAS, ROI), 8 interactive Recharts visualizations, Top/Underperforming campaign lists, recent activity log, and latest AI summary.
2. **Campaign Analytics** — Drag-and-drop CSV and Excel (`.xlsx`) upload with schema validation, missing-value & duplicate ID checks, preview diagnostics, selective import, manual CRUD across 9 ad platforms, search/filtering, CSV export, and clearly labeled optional Demo Sample controls.
3. **Marketing Metrics Engine** — Weighted aggregate KPI calculations (`CTR`, `CPC`, `CPM`, `CVR`, `CPA`, `ROAS`, `ROI`, `AOV`) with explicit formula cards, zero-denominator `N/A` safety, period-over-period comparisons, financial separation of Revenue vs Gross Marketing Contribution vs Net Profit, and channel/platform/region breakdowns.
4. **AI Marketing Intelligence** — Server-side `@google/genai` integration generating 7 structured strategic sections (Executive Summary, Campaign Optimization Diagnostics, Budget Optimization Scenarios, Audience Recommendations, Growth Opportunities, Risk Detections, Prioritized Action Plan) plus a database-grounded **AI Marketing Assistant** chat.
5. **Advanced Analytics** — 9 filter controls (Last 7d, 30d, 90d, 12m, Custom Date Range, Platform, Campaign Type, Region, Channel), 8 summary KPIs, 9 Recharts visualizations, and a ranked campaign performance table.
6. **Reports & Settings** — 19-section binary PDF marketing reports (`PDFKit` in Node.js / `ReportLab` in FastAPI) with inline preview, report history, SQLite settings persistence, live Gemini connectivity verification, and Google Ads / Meta API connector interface status cards.

---

## Shared SQLite Schema (`database/schema.sql`)

Both runtimes share `database/marketmind.db`:
- `campaigns`
- `campaign_metrics`
- `ai_recommendations`
- `ai_chat_messages`
- `dm_reports`
- `activity_logs`
- `dm_app_settings`

---

## Running on Windows PowerShell

### 1. Integrated Node.js + React Runtime (Port 3000)

```powershell
# Install dependencies
npm install

# Configure environment variables (optional copy from .env.example)
Copy-Item .env.example .env
# Set GEMINI_API_KEY in .env

# Run automated integration tests
npm test

# Start integrated server + Vite dev preview on http://localhost:3000
npm run dev
```

### 2. Standalone Python FastAPI Backend (Port 8000)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Run Python backend tests
pytest

# Start FastAPI server with interactive Swagger docs at http://127.0.0.1:8000/docs
uvicorn app.main:app --reload --port 8000
```
