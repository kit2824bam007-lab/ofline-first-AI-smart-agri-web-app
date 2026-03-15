# Quick Start Guide

Get the Farmer Advisory Platform running in 10 minutes!

## Prerequisites Check

```bash
# Check Node.js (need 16+)
node --version

# Check Python (need 3.9+)
python --version

# Check npm
npm --version

# Check pip
pip --version
```

If missing, install from:
- Node.js: https://nodejs.org
- Python: https://python.org

## 1. Get API Keys (5 minutes)

### MongoDB Atlas (Free)
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create account → Create Free Cluster
3. Database Access → Add User (save username/password)
4. Network Access → Add IP: `0.0.0.0/0`
5. Connect → Get connection string

### OpenWeatherMap (Free)
1. Go to https://openweathermap.org/api
2. Sign up → Get API key from dashboard

## 2. Backend Setup (2 minutes)

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
```

Edit `backend/.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/agri_advisory
OPENWEATHER_API_KEY=your_api_key_here
FLASK_ENV=development
PORT=5000
```

## 3. Train ML Model (1 minute)

```bash
cd ml_model
python train_model.py
```

Wait for "Model saved successfully!" message.

## 4. Start Backend (30 seconds)

```bash
cd backend
python app.py
```

Should see: `Running on http://127.0.0.1:5000`

## 5. Frontend Setup (2 minutes)

Open NEW terminal:

```bash
cd frontend

# Install dependencies
npm install

# Create .env
cp .env.example .env
```

Edit `frontend/.env`:
```
REACT_APP_API_URL=http://localhost:5000
```

## 6. Start Frontend (30 seconds)

```bash
npm start
```

Browser opens at http://localhost:3000

## 7. Test It! (1 minute)

### Test Crop Recommendation
1. Click "Crop Recommendation"
2. Use these test values:
   - Soil Type: Loamy
   - Temperature: 28
   - Humidity: 75
   - Rainfall: 150
   - N: 80, P: 50, K: 45
   - pH: 6.5
3. Click "Get Recommendation"
4. Should see: "Rice" with "Low" risk

### Test Offline Mode
1. Open DevTools (F12)
2. Network tab → Check "Offline"
3. Try recommendation again
4. Should see "Saved Offline"
5. Uncheck "Offline" → Auto-syncs

### Test Language Toggle
1. Click "தமிழ்" button (top right)
2. Interface switches to Tamil
3. Click "English" to switch back

## Troubleshooting

### Backend won't start
```bash
# Check if port 5000 is in use
# Windows:
netstat -ano | findstr :5000
# Mac/Linux:
lsof -i :5000

# Kill process or use different port
```

### Frontend won't start
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### MongoDB connection error
- Check username/password in connection string
- Verify IP whitelist (0.0.0.0/0)
- Test connection at MongoDB Atlas dashboard

### Model not found
```bash
# Retrain model
cd ml_model
python train_model.py
```

## What's Running?

- Backend API: http://localhost:5000
- Frontend App: http://localhost:3000
- Health Check: http://localhost:5000/health

## Next Steps

1. ✅ Read SETUP_GUIDE.md for detailed setup
2. ✅ Read ARCHITECTURE.md to understand system
3. ✅ Read DEPLOYMENT.md to deploy to production
4. ✅ Customize UI and add features
5. ✅ Train model with real agricultural data

## Quick Commands

```bash
# Start backend
cd backend && python app.py

# Start frontend
cd frontend && npm start

# Train model
cd ml_model && python train_model.py

# Build for production
cd frontend && npm run build

# Run tests
cd backend && pytest
cd frontend && npm test
```

## Project Structure

```
agri-advisory-system/
├── backend/          # Flask API
│   ├── app.py       # Main application
│   └── .env         # Configuration
├── frontend/        # React PWA
│   ├── src/         # Source code
│   └── public/      # Static files
└── ml_model/        # Machine Learning
    └── train_model.py
```

## Common Test Data

### Rice (High Water)
- Soil: Loamy, Temp: 28, Humidity: 85, Rainfall: 200
- N: 80, P: 50, K: 45, pH: 6.5

### Wheat (Cool Climate)
- Soil: Loamy, Temp: 20, Humidity: 60, Rainfall: 80
- N: 75, P: 60, K: 50, pH: 6.8

### Cotton (Warm, Moderate)
- Soil: Black, Temp: 30, Humidity: 70, Rainfall: 90
- N: 70, P: 50, K: 40, pH: 7.0

### Millets (Drought Resistant)
- Soil: Sandy, Temp: 32, Humidity: 50, Rainfall: 50
- N: 50, P: 40, K: 40, pH: 6.5

## Success Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] ML model trained (3 .pkl files exist)
- [ ] MongoDB connected
- [ ] Weather API working
- [ ] Crop recommendation works
- [ ] Offline mode works
- [ ] Language toggle works
- [ ] Service worker registered

## Need Help?

1. Check error messages in terminal
2. Review SETUP_GUIDE.md
3. Check browser console (F12)
4. Verify all dependencies installed
5. Ensure API keys are correct

## Ready to Deploy?

See DEPLOYMENT.md for production deployment to:
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

---

🎉 Congratulations! Your Farmer Advisory Platform is running!
