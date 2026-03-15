# Complete Setup Guide

## Prerequisites

Before starting, ensure you have:
- Node.js 16+ and npm
- Python 3.9+
- Git
- MongoDB Atlas account (free tier)
- OpenWeatherMap API key (free)

## Step-by-Step Setup

### 1. Clone Repository

```bash
git clone <repository-url>
cd agri-advisory-system
```

### 2. Backend Setup

#### Install Python Dependencies

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate

pip install -r requirements.txt
```

#### Configure Environment Variables

Create `.env` file in `backend/` directory:

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/agri_advisory
OPENWEATHER_API_KEY=your_openweather_api_key
FLASK_ENV=development
PORT=5000
```

#### Get MongoDB URI

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create new cluster (M0 Free tier)
4. Database Access → Add Database User
5. Network Access → Add IP Address (0.0.0.0/0 for development)
6. Connect → Connect your application → Copy connection string
7. Replace `<password>` with your database user password

#### Get OpenWeatherMap API Key

1. Go to https://openweathermap.org/api
2. Sign up for free account
3. API Keys → Copy your key

### 3. Train Machine Learning Model

```bash
cd ml_model
python train_model.py
```

Expected output:
```
Creating dataset...
Dataset created with 1200 samples
Crops: ['Rice' 'Wheat' 'Cotton' 'Sugarcane' 'Maize' 'Groundnut' 'Pulses' 'Millets']

Training Random Forest model...

Model Accuracy: 95.42%

Model saved successfully!
Files created:
- crop_model.pkl
- label_encoder.pkl
- soil_encoder.pkl
- crop_dataset.csv
```

### 4. Start Backend Server

```bash
cd backend
python app.py
```

Server should start at http://localhost:5000

Test health endpoint:
```bash
curl http://localhost:5000/health
```

### 5. Frontend Setup

Open new terminal:

```bash
cd frontend
npm install
```

#### Configure Frontend Environment

Create `.env` file in `frontend/` directory:

```bash
cp .env.example .env
```

Edit `.env`:

```
REACT_APP_API_URL=http://localhost:5000
```

### 6. Start Frontend Development Server

```bash
npm start
```

Application opens at http://localhost:3000

### 7. Test the Application

#### Test Online Mode

1. Open http://localhost:3000
2. Click "Register" → Fill farmer details → Submit
3. Click "Crop Recommendation"
4. Enter parameters:
   - Soil Type: Loamy
   - Temperature: 28
   - Humidity: 75
   - Rainfall: 150
   - N: 80, P: 50, K: 45
   - pH: 6.5
5. Click "Get Recommendation"
6. Should see crop recommendation (e.g., "Rice")

#### Test Offline Mode

1. Open Chrome DevTools (F12)
2. Network tab → Check "Offline"
3. Try crop recommendation again
4. Should see "Saved Offline" message
5. Uncheck "Offline"
6. Data should auto-sync

#### Test Language Toggle

1. Click "தமிழ்" button (top right)
2. Interface switches to Tamil
3. Click "English" to switch back

#### Test Weather & Alerts

1. Click "Dashboard"
2. View weather forecast
3. Click "Alerts"
4. View climate alerts

### 8. Verify Service Worker

1. Open DevTools → Application tab
2. Service Workers → Should see registered worker
3. Cache Storage → Should see cached assets

## Common Issues & Solutions

### Backend Issues

#### Issue: ModuleNotFoundError
```
Solution: Ensure virtual environment is activated and dependencies installed
pip install -r requirements.txt
```

#### Issue: MongoDB Connection Error
```
Solution: 
1. Check MONGODB_URI in .env
2. Verify IP whitelist in MongoDB Atlas
3. Test connection string
```

#### Issue: Model not found
```
Solution: Train the model first
cd ml_model
python train_model.py
```

### Frontend Issues

#### Issue: API Connection Failed
```
Solution:
1. Verify backend is running (http://localhost:5000/health)
2. Check REACT_APP_API_URL in .env
3. Check CORS settings in backend
```

#### Issue: Service Worker not registering
```
Solution:
1. Use HTTPS or localhost
2. Clear browser cache
3. Check service-worker.js exists in public/
```

#### Issue: npm install fails
```
Solution:
1. Delete node_modules and package-lock.json
2. Run npm install again
3. Try npm cache clean --force
```

## Development Workflow

### Making Changes

1. Backend changes:
   - Edit Python files
   - Flask auto-reloads in debug mode
   - Test with curl or Postman

2. Frontend changes:
   - Edit React components
   - Hot reload updates automatically
   - Check browser console for errors

3. ML model changes:
   - Edit train_model.py
   - Retrain model
   - Restart backend server

### Testing

```bash
# Test backend endpoint
curl -X POST http://localhost:5000/predict_crop \
  -H "Content-Type: application/json" \
  -d '{
    "soil_type": "Loamy",
    "temperature": 28,
    "humidity": 75,
    "rainfall": 150,
    "n": 80,
    "p": 50,
    "k": 45,
    "ph": 6.5
  }'
```

### Building for Production

#### Frontend
```bash
cd frontend
npm run build
```

Creates optimized build in `build/` directory.

#### Backend
```bash
# Set production environment
export FLASK_ENV=production

# Run with gunicorn (recommended)
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## Project Structure

```
agri-advisory-system/
├── backend/
│   ├── app.py              # Flask application
│   ├── requirements.txt    # Python dependencies
│   ├── .env               # Environment variables
│   └── .env.example       # Example env file
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   ├── manifest.json
│   │   └── service-worker.js
│   ├── src/
│   │   ├── pages/         # React pages
│   │   ├── context/       # Context providers
│   │   ├── utils/         # Utility functions
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .env               # Frontend environment
├── ml_model/
│   ├── train_model.py     # ML training script
│   ├── crop_model.pkl     # Trained model
│   ├── label_encoder.pkl  # Label encoder
│   └── soil_encoder.pkl   # Soil encoder
├── README.md
├── ARCHITECTURE.md
├── DEPLOYMENT.md
├── DATABASE_SCHEMA.md
└── SETUP_GUIDE.md
```

## Next Steps

1. Customize the UI with your branding
2. Add more crops to the dataset
3. Implement user authentication
4. Add more language support
5. Deploy to production (see DEPLOYMENT.md)
6. Set up monitoring and logging
7. Implement analytics

## Support

For issues or questions:
1. Check documentation files
2. Review error logs
3. Test with example data
4. Verify all dependencies installed

## Resources

- React Documentation: https://react.dev
- Flask Documentation: https://flask.palletsprojects.com
- MongoDB Atlas: https://www.mongodb.com/docs/atlas
- Scikit-learn: https://scikit-learn.org
- Tailwind CSS: https://tailwindcss.com
