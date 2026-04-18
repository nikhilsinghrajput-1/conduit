# 🏟️ ArenaIQ — Smart Venue Intelligence

**Real-time crowd intelligence for seamless event experiences.**

ArenaIQ is an AI-powered smart venue companion for large-scale sporting events in India. Built for stadiums with 40,000–80,000 capacity, it provides real-time crowd density monitoring, queue tracking, smart navigation, and an AI assistant powered by Google Gemini.

## ✨ Features

- **Live Dashboard** — Real-time attendance, wait times, gate status, and alert feed
- **Crowd Density Map** — SVG-based stadium layout with color-coded heatmap zones
- **Queue Tracker** — Live wait times across 8 venue areas with AI recommendations
- **Smart Navigation** — Step-by-step directions with accessible route support
- **Alert Center** — Filterable alert system with severity levels and dismissal
- **AI Assistant** — Powered by Gemini 2.0 Flash with venue-aware context

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS |
| Backend | Node.js + Express |
| AI | Google Gemini 2.0 Flash |
| Deployment | Docker + Google Cloud Run |

## 🚀 Local Development

### Prerequisites
- Node.js 20+
- npm 9+
- [Google AI API key](https://aistudio.google.com/app/apikey)

### Setup

```bash
# Clone and enter the project
cd arenaiq

# Install all dependencies
npm run install:all

# Create environment file
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY

# Start development (frontend + backend concurrently)
npm run dev
```

The app will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:8080

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Google AI (Gemini) API key | Yes |
| `PORT` | Server port (default: 8080) | No |

## 🐳 Docker

### Build & Run Locally

```bash
# Build the image
docker build -t arenaiq .

# Run the container
docker run -p 8080:8080 -e GEMINI_API_KEY=your_key_here arenaiq
```

Visit http://localhost:8080

## ☁️ Google Cloud Run Deployment

### Prerequisites
- [Google Cloud CLI](https://cloud.google.com/sdk) installed and configured
- A GCP project with billing enabled

### Deploy

```bash
# Set your project ID
export PROJECT_ID=your-gcp-project-id

# Build and push the container
gcloud builds submit --tag gcr.io/$PROJECT_ID/arenaiq

# Deploy to Cloud Run
gcloud run deploy arenaiq \
  --image gcr.io/$PROJECT_ID/arenaiq \
  --platform managed \
  --region asia-south1 \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY=your_key_here
```

## 📁 Project Structure

```
arenaiq/
├── client/                   # React Vite frontend
│   ├── src/
│   │   ├── App.jsx          # Router + layout + nav
│   │   ├── main.jsx         # Entry point
│   │   ├── index.css        # Global styles + animations
│   │   └── components/
│   │       ├── Dashboard.jsx     # Live stats + alert feed
│   │       ├── CrowdMap.jsx      # SVG stadium heatmap
│   │       ├── QueueTracker.jsx  # Live wait times
│   │       ├── Navigation.jsx    # Smart wayfinding
│   │       ├── Alerts.jsx        # Filterable alert center
│   │       └── AIAssistant.jsx   # Gemini chat interface
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── index.js             # Express server + API routes
│   └── gemini.js            # Gemini API integration
├── Dockerfile               # Multi-stage Docker build
├── .env.example
├── package.json
└── README.md
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/status` | Live venue stats (simulated) |
| `POST` | `/api/chat` | AI assistant (Gemini 2.0 Flash) |
| `POST` | `/api/queue-recommendation` | AI queue advice |

---

Built with ❤️ for Indian sporting venues.
