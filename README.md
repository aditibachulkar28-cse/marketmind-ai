# MarketMind AI

### AI-Based Digital Marketing Performance Analysis and Business Growth Recommendation System

MarketMind AI is a full-stack, AI-powered digital marketing analytics platform designed to help businesses understand campaign performance, evaluate marketing metrics, identify optimization opportunities, and make data-driven marketing decisions.

The platform combines interactive analytics dashboards, automated KPI calculations, Google Gemini AI-powered marketing intelligence, and comprehensive PDF reporting to transform campaign data into actionable business insights.

## Project Overview

Digital marketing campaigns generate large amounts of performance data across multiple advertising platforms. Analyzing this data manually can make it difficult to identify underperforming campaigns, optimize advertising budgets, and understand overall marketing effectiveness.

MarketMind AI addresses this challenge by providing a centralized platform for campaign data management, performance monitoring, advanced analytics, and AI-driven growth recommendations.

## Key Features

### 1. Executive Dashboard
- Monitor overall marketing performance through an interactive dashboard.
- Track total advertising spend, revenue, impressions, clicks, and conversions.
- Visualize CTR, CPC, CPA, conversion rate, ROAS, and ROI.
- Identify top-performing and underperforming campaigns.
- View recent activities and AI-generated summaries.

### 2. Campaign Analytics
- Upload campaign data through CSV and Excel files.
- Validate uploaded data and identify missing values and duplicate IDs.
- Preview and selectively import campaign records.
- Add, update, search, filter, and manage campaign information.
- Export campaign data in CSV format.
- Manage campaigns across nine advertising platforms.

### 3. Marketing Metrics Engine
- Calculate important digital marketing performance metrics.
- Analyze CTR, CPC, CPM, CVR, CPA, ROAS, ROI, and AOV.
- Perform weighted aggregate KPI calculations.
- Compare performance across different time periods.
- Analyze marketing performance by platform, channel, and region.
- Handle zero-denominator calculations safely.

### 4. AI Marketing Intelligence
- Integrate Google Gemini AI for marketing analysis.
- Generate structured AI-powered marketing audits.
- Identify campaign optimization opportunities.
- Analyze advertising budget allocation scenarios.
- Generate audience targeting recommendations.
- Detect potential marketing risks.
- Provide prioritized action plans.
- Interact with an AI Marketing Assistant using database-grounded campaign context.

### 5. Advanced Analytics
- Analyze campaign performance across different date ranges.
- Filter data by advertising platform, campaign type, region, and channel.
- View key performance indicators.
- Explore interactive charts and visualizations.
- Compare campaign performance through ranked reports.

### 6. Reports and Settings
- Generate detailed PDF marketing performance reports.
- Create comprehensive reports containing 19 sections.
- Preview generated reports.
- Access previously generated report history.
- Manage application settings using SQLite.
- Verify Google Gemini API connectivity.
- View Google Ads and Meta API connector interface statuses.

## Technology Stack

### Frontend
- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Recharts
- Lucide React
- Motion

### Backend
- Node.js
- Express.js
- TypeScript
- Python
- FastAPI

### Database
- SQLite
- SQLAlchemy

### Artificial Intelligence
- Google Gemini API
- Google GenAI SDK

### Data Processing and Reporting
- CSV parsing
- ExcelJS
- OpenPyXL
- PDFKit
- ReportLab

### Testing
- Node.js test runner
- TypeScript
- Pytest

## System Architecture

MarketMind AI follows a modular full-stack architecture consisting of:

1. **Presentation Layer:** React and TypeScript provide the user interface and interactive dashboards.
2. **Application Layer:** Node.js and Express.js manage application APIs and business operations.
3. **AI Intelligence Layer:** Google Gemini processes marketing context and generates strategic recommendations.
4. **Data Processing Layer:** The metrics engine calculates marketing KPIs and analyzes campaign performance.
5. **Database Layer:** SQLite stores campaign records, metrics, AI recommendations, chat messages, reports, activity logs, and application settings.
6. **Reporting Layer:** PDFKit and ReportLab generate downloadable marketing performance reports.

The project also includes a standalone Python FastAPI backend that uses the shared SQLite schema.

## Project Structure

```text
marketmind-ai/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── database/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   │
│   ├── tests/
│   └── requirements.txt
│
├── database/
│   └── schema.sql
│
├── server/
│   ├── authService.ts
│   ├── currencyUtils.ts
│   ├── db.ts
│   ├── geminiService.ts
│   ├── metricsEngine.ts
│   ├── pdfService.ts
│   ├── routes.ts
│   ├── seedData.ts
│   └── uploadService.ts
│
├── shared/
│   └── currency.ts
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── tests/
│   └── api.test.ts
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── server.ts
├── tsconfig.json
├── vite.config.ts
├── run_all.bat
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Python 3.10 or later
- Git
- Google Gemini API Key

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/marketmind-ai.git
```

Navigate into the project directory:

```bash
cd marketmind-ai
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory using `.env.example` as a reference.

Configure the following variables:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_supported_gemini_model
APP_URL=http://localhost:3000
DATABASE_PATH=./database/marketmind.db
REPORTS_DIR=./reports
PORT=3000
```

Replace the API key with your own Google Gemini API key.

Never upload your actual `.env` file or expose your API key publicly.

### 4. Run the Application

Start the integrated Node.js backend and React development environment:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:3000
```

### 5. Run Tests

Execute the Node.js integration tests:

```bash
npm test
```

Run TypeScript checks:

```bash
npm run lint
```

Build the frontend:

```bash
npm run build
```

## Optional: Run the Python FastAPI Backend

The project also provides a standalone Python backend.

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the environment on Windows:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the Python backend:

```bash
uvicorn app.main:app --reload --port 8000
```

Access the interactive API documentation:

```text
http://127.0.0.1:8000/docs
```

Run Python tests:

```bash
pytest
```

## Database Design

The application uses SQLite for persistent data storage.

The shared database schema includes:

- campaigns
- campaign_metrics
- ai_recommendations
- ai_chat_messages
- dm_reports
- activity_logs
- dm_app_settings

## Learning Outcomes

This project demonstrates practical implementation of:

- Full-stack web application development.
- AI integration using Google Gemini.
- REST API development.
- Digital marketing KPI calculations.
- Data processing and validation.
- Interactive data visualization.
- Relational database management.
- Automated PDF report generation.
- Backend testing and modular architecture.

## Future Enhancements

- Direct integration with Google Ads and Meta Marketing APIs.
- Automated campaign data synchronization.
- Predictive campaign performance analysis using machine learning.
- Advanced customer segmentation.
- Automated budget optimization.
- Deployment with cloud-based database infrastructure.

## Project Information

**Project Name:** MarketMind AI

**Project Category:** Artificial Intelligence and Full-Stack Development

**Primary Objective:** To simplify digital marketing performance analysis and support data-driven business growth through AI-powered insights.

