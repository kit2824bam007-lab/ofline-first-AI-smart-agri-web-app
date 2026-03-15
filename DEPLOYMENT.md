# Deployment Guide

## Prerequisites
- MongoDB Atlas account
- OpenWeatherMap API key
- Vercel account (for frontend)
- Render account (for backend)

## Step 1: MongoDB Atlas Setup

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster (free tier available)
3. Create database user with password
4. Whitelist IP: 0.0.0.0/0 (allow from anywhere)
5. Get connection string:
   ```
   mongodb+srv://username:password@cluster.mongodb.net/agri_advisory
   ```

## Step 2: OpenWeatherMap API

1. Sign up at https://openweathermap.org/api
2. Get free API key from dashboard
3. Save the API key for backend configuration

## Step 3: Train ML Model

```bash
cd ml_model
python train_model.py
```

This creates:
- crop_model.pkl
- label_encoder.pkl
- soil_encoder.pkl
- crop_dataset.csv

## Step 4: Backend Deployment (Render)

1. Push code to GitHub
2. Go to https://render.com
3. Create new Web Service
4. Connect GitHub repository
5. Configure:
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `python app.py`
6. Add Environment Variables:
   ```
   MONGODB_URI=your_mongodb_connection_string
   OPENWEATHER_API_KEY=your_api_key
   FLASK_ENV=production
   PORT=5000
   ```
7. Deploy

## Step 5: Frontend Deployment (Vercel)

1. Push code to GitHub
2. Go to https://vercel.com
3. Import GitHub repository
4. Configure:
   - Framework Preset: Create React App
   - Root Directory: frontend
5. Add Environment Variable:
   ```
   REACT_APP_API_URL=https://your-backend-url.onrender.com
   ```
6. Deploy

## Step 6: Upload ML Models to Backend

After training models locally:

1. Copy model files to backend server:
   ```bash
   scp ml_model/*.pkl user@server:/path/to/backend/ml_model/
   ```

Or upload via Render dashboard or include in repository.

## Step 7: Test Deployment

1. Visit frontend URL
2. Test farmer registration
3. Test crop recommendation
4. Test offline mode (disable network in browser DevTools)
5. Test language toggle
6. Test weather alerts

## Monitoring

### Backend Health Check
```bash
curl https://your-backend-url.onrender.com/health
```

### Check Logs
- Render: Dashboard → Logs
- Vercel: Dashboard → Deployments → View Logs

## Troubleshooting

### Backend Issues
- Check environment variables are set correctly
- Verify MongoDB connection string
- Ensure ML model files are uploaded
- Check Python version compatibility

### Frontend Issues
- Verify API URL is correct
- Check CORS settings in backend
- Test service worker registration
- Clear browser cache

### Database Issues
- Verify MongoDB Atlas IP whitelist
- Check database user permissions
- Test connection string locally first

## Performance Optimization

1. Enable MongoDB indexes:
   ```javascript
   db.farmers.createIndex({ "phone": 1 })
   db.predictions.createIndex({ "timestamp": -1 })
   ```

2. Enable Vercel caching for static assets

3. Use CDN for frontend assets

4. Implement rate limiting on backend

## Security Checklist

- [ ] Environment variables secured
- [ ] MongoDB authentication enabled
- [ ] CORS configured properly
- [ ] API rate limiting implemented
- [ ] HTTPS enabled on all endpoints
- [ ] Input validation on all forms
- [ ] SQL injection prevention (using MongoDB)
- [ ] XSS protection enabled

## Backup Strategy

1. MongoDB Atlas automatic backups (enabled by default)
2. Export ML models regularly
3. Version control for code changes
4. Document configuration changes

## Scaling Considerations

- MongoDB Atlas: Upgrade cluster tier as needed
- Render: Upgrade to paid plan for better performance
- Vercel: Automatic scaling included
- Consider Redis for caching weather data
- Implement CDN for static assets
