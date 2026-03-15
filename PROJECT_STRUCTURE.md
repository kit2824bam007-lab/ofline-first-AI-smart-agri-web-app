# Project Structure

## Complete File Tree

```
agri-advisory-system/
│
├── 📁 backend/                          # Flask Backend API
│   ├── app.py                          # Main Flask application (200+ lines)
│   ├── requirements.txt                # Python dependencies
│   ├── .env.example                    # Environment variables template
│   ├── .env                           # Your environment config (create this)
│   ├── Procfile                       # Render deployment config
│   └── runtime.txt                    # Python version
│
├── 📁 frontend/                         # React PWA Frontend
│   ├── 📁 public/
│   │   ├── index.html                 # HTML template
│   │   ├── manifest.json              # PWA manifest
│   │   └── service-worker.js          # Offline support
│   │
│   ├── 📁 src/
│   │   ├── 📁 pages/
│   │   │   ├── Home.js               # Landing page
│   │   │   ├── Register.js           # Farmer registration
│   │   │   ├── CropRecommendation.js # ML prediction UI
│   │   │   ├── Dashboard.js          # Farmer dashboard
│   │   │   └── Alerts.js             # Weather alerts
│   │   │
│   │   ├── 📁 context/
│   │   │   └── LanguageContext.js    # Bilingual support
│   │   │
│   │   ├── 📁 utils/
│   │   │   ├── api.js                # API communication
│   │   │   └── offlineStorage.js     # IndexedDB operations
│   │   │
│   │   ├── App.js                    # Main app component
│   │   ├── index.js                  # Entry point
│   │   └── index.css                 # Global styles
│   │
│   ├── package.json                   # Node dependencies
│   ├── vercel.json                    # Vercel deployment config
│   ├── .env.example                   # Frontend env template
│   └── .env                          # Your frontend config (create this)
│
├── 📁 ml_model/                         # Machine Learning
│   ├── train_model.py                 # ML training script (250+ lines)
│   ├── crop_model.pkl                # Trained model (generated)
│   ├── label_encoder.pkl             # Label encoder (generated)
│   ├── soil_encoder.pkl              # Soil encoder (generated)
│   └── crop_dataset.csv              # Training data (generated)
│
├── 📁 docs/                            # Documentation (9 files)
│   ├── README.md                     # Project overview
│   ├── QUICK_START.md                # 10-minute setup
│   ├── SETUP_GUIDE.md                # Detailed installation
│   ├── ARCHITECTURE.md               # System architecture
│   ├── DEPLOYMENT.md                 # Production deployment
│   ├── DATABASE_SCHEMA.md            # MongoDB schema
│   ├── API_DOCUMENTATION.md          # API reference
│   ├── TESTING_GUIDE.md              # Testing strategies
│   ├── PROJECT_OVERVIEW.md           # Executive summary
│   ├── PROJECT_SUMMARY.md            # Completion status
│   └── PROJECT_STRUCTURE.md          # This file
│
└── .gitignore                         # Git ignore rules

```

## File Descriptions

### Backend Files

| File | Lines | Purpose |
|------|-------|---------|
| `app.py` | 200+ | Main Flask API with 6 endpoints |
| `requirements.txt` | 10 | Python dependencies |
| `.env.example` | 4 | Environment template |
| `Procfile` | 1 | Render deployment |
| `runtime.txt` | 1 | Python version |

### Frontend Files

| File | Lines | Purpose |
|------|-------|---------|
| `App.js` | 80+ | Main React component with routing |
| `index.js` | 20+ | Entry point + service worker |
| `Home.js` | 100+ | Landing page with features |
| `Register.js` | 80+ | Farmer registration form |
| `CropRecommendation.js` | 150+ | ML prediction interface |
| `Dashboard.js` | 120+ | Farmer dashboard |
| `Alerts.js` | 100+ | Weather alerts page |
| `LanguageContext.js` | 100+ | Bilingual support |
| `api.js` | 80+ | API communication layer |
| `offlineStorage.js` | 100+ | IndexedDB operations |
| `service-worker.js` | 60+ | PWA offline support |
| `manifest.json` | 15 | PWA configuration |
| `package.json` | 30+ | Dependencies |

### ML Model Files

| File | Lines | Purpose |
|------|-------|---------|
| `train_model.py` | 250+ | Complete ML training pipeline |
| `crop_model.pkl` | Binary | Trained Random Forest model |
| `label_encoder.pkl` | Binary | Crop name encoder |
| `soil_encoder.pkl` | Binary | Soil type encoder |
| `crop_dataset.csv` | 1200+ | Training dataset |

### Documentation Files

| File | Lines | Purpose |
|------|-------|---------|
| `README.md` | 100+ | Project overview |
| `QUICK_START.md` | 200+ | Fast setup guide |
| `SETUP_GUIDE.md` | 400+ | Detailed installation |
| `ARCHITECTURE.md` | 500+ | System design |
| `DEPLOYMENT.md` | 300+ | Production deployment |
| `DATABASE_SCHEMA.md` | 400+ | MongoDB documentation |
| `API_DOCUMENTATION.md` | 600+ | Complete API reference |
| `TESTING_GUIDE.md` | 700+ | Testing strategies |
| `PROJECT_OVERVIEW.md` | 500+ | Executive summary |
| `PROJECT_SUMMARY.md` | 400+ | Completion status |

## Component Relationships

```
┌─────────────────────────────────────────────────────────┐
│                    USER INTERFACE                        │
│                                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────┐ │
│  │   Home   │  │ Register │  │   Crop   │  │ Alerts │ │
│  │   Page   │  │   Page   │  │   Rec.   │  │  Page  │ │
│  └──────────┘  └──────────┘  └──────────┘  └────────┘ │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │            Language Context (EN/TA)               │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                          │
                          │ API Calls
                          ▼
┌─────────────────────────────────────────────────────────┐
│                    API LAYER                             │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │              api.js (Axios)                       │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │         offlineStorage.js (IndexedDB)             │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                          │
                          │ HTTP Requests
                          ▼
┌─────────────────────────────────────────────────────────┐
│                  BACKEND API                             │
│                                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────┐ │
│  │  /health │  │ /register│  │ /predict │  │/weather│ │
│  └──────────┘  └──────────┘  └──────────┘  └────────┘ │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │            ML Model (Random Forest)               │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                          │
                          │ Database Queries
                          ▼
┌─────────────────────────────────────────────────────────┐
│                  MONGODB ATLAS                           │
│                                                          │
│  ┌──────────────────┐  ┌──────────────────┐           │
│  │     farmers      │  │   predictions    │           │
│  │   collection     │  │    collection    │           │
│  └──────────────────┘  └──────────────────┘           │
└─────────────────────────────────────────────────────────┘
```

## Data Flow

### Online Mode
```
User Input → React Component → api.js → Flask API → ML Model
                                                    ↓
                                              MongoDB Atlas
                                                    ↓
Response ← React Component ← api.js ← Flask API ← Database
```

### Offline Mode
```
User Input → React Component → offlineStorage.js → IndexedDB
                                                         ↓
                                                   Saved Locally
                                                         ↓
                                              (When online)
                                                         ↓
                                                    Auto-Sync
                                                         ↓
                                                    Flask API
                                                         ↓
                                                  MongoDB Atlas
```

## Technology Stack by Layer

### Frontend Layer
```
React 18
├── React Router v6 (Navigation)
├── Context API (State Management)
├── Tailwind CSS (Styling)
├── Axios (HTTP Client)
├── LocalForage (IndexedDB)
└── Service Workers (Offline)
```

### Backend Layer
```
Flask 3.0
├── Flask-CORS (Cross-Origin)
├── PyMongo (MongoDB Driver)
├── Scikit-learn (ML)
├── Requests (HTTP Client)
└── Python-dotenv (Config)
```

### Database Layer
```
MongoDB Atlas
├── farmers collection
├── predictions collection
└── Indexes for performance
```

### ML Layer
```
Scikit-learn
├── Random Forest Classifier
├── Label Encoder
├── Preprocessing
└── Model Serialization (Pickle)
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    PRODUCTION                            │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │              Vercel (Frontend)                    │  │
│  │  - CDN Distribution                               │  │
│  │  - Edge Network                                   │  │
│  │  - Auto HTTPS                                     │  │
│  └──────────────────────────────────────────────────┘  │
│                          │                               │
│                          │ API Calls                     │
│                          ▼                               │
│  ┌──────────────────────────────────────────────────┐  │
│  │              Render (Backend)                     │  │
│  │  - Auto Deploy                                    │  │
│  │  - Health Checks                                  │  │
│  │  - Auto Scaling                                   │  │
│  └──────────────────────────────────────────────────┘  │
│                          │                               │
│                          │ Database Queries              │
│                          ▼                               │
│  ┌──────────────────────────────────────────────────┐  │
│  │           MongoDB Atlas (Database)                │  │
│  │  - Cloud Hosting                                  │  │
│  │  - Auto Backup                                    │  │
│  │  - Replication                                    │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

## File Size Estimates

| Component | Files | Lines of Code | Size |
|-----------|-------|---------------|------|
| Backend | 5 | 250+ | ~15 KB |
| Frontend | 15+ | 1500+ | ~100 KB |
| ML Model | 1 | 250+ | ~10 KB |
| Documentation | 11 | 5000+ | ~200 KB |
| Dependencies | - | - | ~200 MB |
| **Total** | **30+** | **3000+** | **~200 MB** |

## Generated Files (After Setup)

These files are created when you run the application:

```
ml_model/
├── crop_model.pkl          # ~500 KB (ML model)
├── label_encoder.pkl       # ~5 KB (Encoder)
├── soil_encoder.pkl        # ~5 KB (Encoder)
└── crop_dataset.csv        # ~100 KB (Dataset)

frontend/node_modules/      # ~150 MB (Dependencies)
frontend/build/             # ~2 MB (Production build)

backend/venv/               # ~50 MB (Virtual environment)
backend/__pycache__/        # ~1 MB (Python cache)
```

## Environment Files (You Create)

```
backend/.env                # Your MongoDB URI & API keys
frontend/.env               # Your API URL
```

## Quick Navigation

- **Start Here**: README.md
- **Quick Setup**: QUICK_START.md
- **Detailed Setup**: SETUP_GUIDE.md
- **Understanding System**: ARCHITECTURE.md
- **Deploy to Production**: DEPLOYMENT.md
- **Database Info**: DATABASE_SCHEMA.md
- **API Reference**: API_DOCUMENTATION.md
- **Testing**: TESTING_GUIDE.md
- **Overview**: PROJECT_OVERVIEW.md
- **Summary**: PROJECT_SUMMARY.md

## Development Workflow

```
1. Setup
   ├── Install dependencies
   ├── Configure environment
   └── Train ML model

2. Development
   ├── Start backend (port 5000)
   ├── Start frontend (port 3000)
   └── Make changes

3. Testing
   ├── Manual testing
   ├── API testing
   └── Offline testing

4. Deployment
   ├── Build frontend
   ├── Deploy to Vercel
   ├── Deploy to Render
   └── Configure MongoDB Atlas
```

## Key Directories

| Directory | Purpose | Files |
|-----------|---------|-------|
| `/backend` | Flask API server | 5 |
| `/frontend/src/pages` | React page components | 5 |
| `/frontend/src/utils` | Utility functions | 2 |
| `/frontend/public` | Static assets | 3 |
| `/ml_model` | ML training & models | 1+ |
| `/` (root) | Documentation | 11 |

## Total Project Stats

- **Total Files**: 30+
- **Total Lines**: 3,000+
- **Languages**: JavaScript, Python, CSS, Markdown
- **Frameworks**: React, Flask
- **Database**: MongoDB
- **ML Library**: Scikit-learn
- **Documentation**: 11 files, 5000+ lines

---

**This structure provides a complete, production-ready application!**
