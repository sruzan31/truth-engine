# The Truth Engine

**AI-Powered Digital Trust & Cybersecurity Platform**

Truth Engine analyzes digital content — URLs, emails, text messages, images, QR codes, PDFs, and voice audio — using AI-driven security checks and returns explainable trust scores with actionable recommendations.

## Architecture

| Layer | Technology | Description |
|-------|-----------|-------------|
| Frontend | Next.js 16 (App Router), TailwindCSS 4, Framer Motion | Modern React UI with dark/light mode |
| Backend | FastAPI, Python 3.11, Uvicorn | REST API with 7 analysis endpoints |
| AI Engine | Google Gemini 2.5 Flash | Explainable AI reasoning (with mock fallback) |
| Database | MongoDB Atlas (via Motor) | Persistent storage (with local JSON fallback) |
| Security APIs | VirusTotal, Google Safe Browsing | Third-party threat intelligence |

## Features

- **URL Analysis** — Domain reputation, SSL, WHOIS, threat database checks
- **Email Analysis** — Sender verification, phishing detection, link analysis
- **Text Analysis** — Scam pattern detection, semantic analysis
- **Image Analysis** — Metadata inspection, deepfake indicators, OCR
- **QR Code Analysis** — Decode and verify embedded URLs
- **PDF Analysis** — Document metadata, embedded link scanning
- **Voice Analysis** — AI voice clone / deepfake detection
- **Trust Scoring** — Weighted evidence-based scoring (0–100)
- **AI Explanations** — Gemini-powered reasoning and recommendations
- **Dashboard** — Scan history, risk breakdown, trend visualization

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Python 3.11+
- (Optional) MongoDB Atlas account
- (Optional) API keys for Gemini, VirusTotal, Safe Browsing

### Backend Setup

```bash
cd backend

# Create and activate virtual environment
python3 -m venv venv
source venv/bin/activate  # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your API keys (or leave blank for mock mode)

# Start the backend
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quick Start (Both Services)

```bash
chmod +x start.sh
./start.sh
```

## Environment Variables

Create a `backend/.env` file based on `backend/.env.example`:

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | No | Google Gemini API key (blank = mock mode) |
| `VIRUSTOTAL_API_KEY` | No | VirusTotal API key (blank = mock mode) |
| `SAFE_BROWSING_API_KEY` | No | Google Safe Browsing key (blank = mock mode) |
| `MONGODB_URI` | No | MongoDB Atlas connection URI (blank = local JSON fallback) |
| `DATABASE_NAME` | No | MongoDB database name (default: `truth_engine`) |

For the frontend in production, set `NEXT_PUBLIC_API_URL` to your deployed backend URL.

> **Note:** All API keys are optional. Without them, Truth Engine runs in mock/simulated mode with intelligent fallback responses.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Health check |
| `GET` | `/api/v1/history` | Get scan history |
| `GET` | `/api/v1/history/:id` | Get individual scan report |
| `GET` | `/api/v1/dashboard/stats` | Dashboard statistics |
| `POST` | `/api/v1/analyze/url` | Analyze a URL |
| `POST` | `/api/v1/analyze/text` | Analyze text content |
| `POST` | `/api/v1/analyze/email` | Analyze email content |
| `POST` | `/api/v1/analyze/image` | Analyze an image file |
| `POST` | `/api/v1/analyze/qr` | Analyze a QR code image |
| `POST` | `/api/v1/analyze/pdf` | Analyze a PDF document |
| `POST` | `/api/v1/analyze/voice` | Analyze voice audio |

Interactive API docs available at `http://127.0.0.1:8000/docs` when running locally.

## Deployment

### Frontend (Vercel)

Deploy the `frontend/` directory to Vercel. Set `NEXT_PUBLIC_API_URL` to your backend URL.

### Backend (Render)

Deploy the `backend/` directory to Render as a Python web service. The `runtime.txt` specifies the Python version. Set environment variables in the Render dashboard.

## Testing

Run the E2E API test suite (requires the backend to be running):

```bash
python3 test_api.py
```

## Security

- Never commit `.env` files or API keys
- All secrets are loaded from environment variables
- CORS is configured for specific allowed origins
- File upload size limits are enforced
- The project runs in safe mock mode without API keys

## License

Private project.
