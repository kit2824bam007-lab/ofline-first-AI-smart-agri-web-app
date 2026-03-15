# System Architecture

## Overview
The Offline-First AI Farmer Advisory Platform uses a modern web architecture with offline capabilities.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         FRONTEND                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              React PWA Application                    │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐    │  │
│  │  │   Pages    │  │  Context   │  │   Utils    │    │  │
│  │  │  - Home    │  │  Language  │  │    API     │    │  │
│  │  │  - Register│  │            │  │  Offline   │    │  │
│  │  │  - Crop    │  │            │  │  Storage   │    │  │
│  │  │  - Dashboard│ │            │  │            │    │  │
│  │  │  - Alerts  │  │            │  │            │    │  │
│  │  └────────────┘  └────────────┘  └────────────┘    │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Offline Capabilities                     │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐    │  │
│  │  │  Service   │  │ IndexedDB  │  │ LocalForage│    │  │
│  │  │  Worker    │  │            │  │            │    │  │
│  │  └────────────┘  └────────────┘  └────────────┘    │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTPS/REST API
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                         BACKEND                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Flask API Server                         │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐    │  │
│  │  │  Routes    │  │   ML Model │  │  External  │    │  │
│  │  │ /register  │  │  Random    │  │    APIs    │    │  │
│  │  │ /predict   │  │  Forest    │  │ OpenWeather│    │  │
│  │  │ /weather   │  │ Classifier │  │            │    │  │
│  │  │ /alerts    │  │            │  │            │    │  │
│  │  │ /sync      │  │            │  │            │    │  │
│  │  └────────────┘  └────────────┘  └────────────┘    │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ MongoDB Driver
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    DATABASE LAYER                            │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              MongoDB Atlas                            │  │
│  │  ┌────────────┐  ┌────────────┐                     │  │
│  │  │  farmers   │  │predictions │                     │  │
│  │  │ collection │  │ collection │                     │  │
│  │  └────────────┘  └────────────┘                     │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Component Details

### Frontend Layer

#### React Application
- **Technology**: React 18, React Router
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Offline Storage**: LocalForage (IndexedDB wrapper)

#### Service Worker
- Caches static assets
- Intercepts network requests
- Provides offline fallback
- Syncs data when online

#### Key Features
1. Progressive Web App (PWA)
2. Offline-first architecture
3. Bilingual support (English/Tamil)
4. Responsive mobile-first design
5. Auto-sync when connection restored

### Backend Layer

#### Flask API
- **Framework**: Flask 3.0
- **CORS**: Flask-CORS for cross-origin requests
- **Database**: PyMongo for MongoDB
- **ML**: Scikit-learn for predictions

#### Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| /health | GET | Health check |
| /register_farmer | POST | Register new farmer |
| /predict_crop | POST | Get crop recommendation |
| /weather | GET | Get weather data |
| /alerts | GET | Get climate alerts |
| /sync | POST | Sync offline data |

### Machine Learning Layer

#### Model Architecture
- **Algorithm**: Random Forest Classifier
- **Features**: N, P, K, Temperature, Humidity, pH, Rainfall, Soil Type
- **Output**: Crop recommendation
- **Accuracy**: ~95% on test data

#### Training Pipeline
1. Generate/load agricultural dataset
2. Encode categorical features (soil type)
3. Split data (80/20 train/test)
4. Train Random Forest model
5. Evaluate and save model
6. Export as pickle files

### Database Layer

#### MongoDB Collections

**farmers**
```javascript
{
  _id: ObjectId,
  name: String,
  village: String,
  soil_type: String,
  land_area: Number,
  phone: String,
  created_at: Date
}
```

**predictions**
```javascript
{
  _id: ObjectId,
  crop: String,
  soil_type: String,
  temperature: Number,
  humidity: Number,
  rainfall: Number,
  risk_level: String,
  timestamp: Date
}
```

## Data Flow

### Online Mode
1. User inputs data in frontend
2. Frontend sends API request to backend
3. Backend processes with ML model
4. Backend queries external APIs (weather)
5. Backend stores in MongoDB
6. Response sent to frontend
7. Frontend displays results

### Offline Mode
1. User inputs data in frontend
2. Frontend detects offline status
3. Data saved to IndexedDB
4. User sees offline confirmation
5. When online, auto-sync triggered
6. IndexedDB data sent to backend
7. Backend processes and stores
8. Sync confirmation to frontend

## Security Architecture

### Frontend Security
- Input validation
- XSS prevention
- HTTPS only
- Secure storage (IndexedDB)

### Backend Security
- CORS configuration
- Environment variables for secrets
- Input sanitization
- Rate limiting (recommended)

### Database Security
- Authentication required
- IP whitelisting
- Encrypted connections
- Regular backups

## Scalability

### Horizontal Scaling
- Frontend: CDN distribution
- Backend: Multiple instances behind load balancer
- Database: MongoDB sharding

### Vertical Scaling
- Upgrade server resources
- Optimize database queries
- Cache frequently accessed data

## Performance Optimization

### Frontend
- Code splitting
- Lazy loading
- Asset compression
- Service worker caching

### Backend
- Database indexing
- Query optimization
- Response caching
- Connection pooling

### Network
- CDN for static assets
- Gzip compression
- HTTP/2 support
- API response caching

## Monitoring & Logging

### Frontend Monitoring
- Service worker status
- Network connectivity
- User interactions
- Error tracking

### Backend Monitoring
- API response times
- Error rates
- Database queries
- External API calls

### Database Monitoring
- Query performance
- Connection pool
- Storage usage
- Backup status

## Disaster Recovery

### Backup Strategy
- MongoDB automatic backups
- ML model versioning
- Code repository (Git)
- Configuration backups

### Recovery Plan
1. Restore database from backup
2. Redeploy application
3. Restore ML models
4. Verify functionality
5. Monitor for issues

## Future Enhancements

1. **Voice Input**: Speech recognition for farmers
2. **Satellite Monitoring**: Crop health from satellite imagery
3. **SMS Alerts**: Text message notifications
4. **Soil Analysis**: Advanced soil health metrics
5. **Market Prices**: Real-time crop pricing
6. **Community Forum**: Farmer knowledge sharing
7. **IoT Integration**: Sensor data integration
8. **Blockchain**: Supply chain tracking
