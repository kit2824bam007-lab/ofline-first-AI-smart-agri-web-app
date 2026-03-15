# Testing Guide

## Overview

This guide covers testing strategies for the Farmer Advisory Platform.

## Test Categories

1. Unit Tests
2. Integration Tests
3. API Tests
4. Frontend Tests
5. Offline Tests
6. ML Model Tests
7. User Acceptance Tests

## 1. Backend API Testing

### Manual Testing with cURL

#### Health Check
```bash
curl http://localhost:5000/health
```

Expected Response:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

#### Register Farmer
```bash
curl -X POST http://localhost:5000/register_farmer \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Farmer",
    "village": "Test Village",
    "soil_type": "Loamy",
    "land_area": 5.5,
    "phone": "+919876543210"
  }'
```

Expected Response:
```json
{
  "success": true,
  "farmer_id": "507f1f77bcf86cd799439011"
}
```

#### Predict Crop
```bash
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

Expected Response:
```json
{
  "recommended_crop": "Rice",
  "risk_level": "Low",
  "confidence": "High",
  "tips": "Ensure adequate water supply. Best in monsoon season."
}
```

#### Get Weather
```bash
curl "http://localhost:5000/weather?lat=11.0168&lon=76.9558"
```

Expected Response:
```json
{
  "temperature": 30.5,
  "humidity": 65,
  "description": "partly cloudy",
  "wind_speed": 3.5,
  "pressure": 1013
}
```

#### Get Alerts
```bash
curl "http://localhost:5000/alerts?lat=11.0168&lon=76.9558"
```

Expected Response:
```json
{
  "alerts": [
    {
      "type": "warning",
      "message": "High Temperature Alert",
      "message_ta": "அதிக வெப்பநிலை எச்சரிக்கை",
      "severity": "high"
    }
  ]
}
```

### Testing with Postman

1. Import collection from `tests/postman_collection.json`
2. Set environment variables:
   - `base_url`: http://localhost:5000
3. Run collection tests

## 2. Frontend Testing

### Manual Testing Checklist

#### Home Page
- [ ] Page loads correctly
- [ ] All navigation links work
- [ ] Language toggle works
- [ ] Feature cards are clickable
- [ ] Responsive on mobile

#### Registration Page
- [ ] Form fields accept input
- [ ] Validation works
- [ ] Submit button works
- [ ] Success message displays
- [ ] Form clears after submit

#### Crop Recommendation
- [ ] All input fields work
- [ ] Dropdown selections work
- [ ] Submit button works
- [ ] Results display correctly
- [ ] Risk level shows correct color
- [ ] Tips are displayed

#### Dashboard
- [ ] Weather data loads
- [ ] Stats display correctly
- [ ] Seasonal crops show
- [ ] App status is accurate
- [ ] Responsive layout

#### Alerts Page
- [ ] Alerts load correctly
- [ ] Alert icons display
- [ ] Severity colors correct
- [ ] Refresh button works
- [ ] Guidelines show

### Browser Testing

Test on:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Chrome
- [ ] Mobile Safari

### Responsive Testing

Test breakpoints:
- [ ] Mobile (320px - 480px)
- [ ] Tablet (481px - 768px)
- [ ] Desktop (769px+)

## 3. Offline Functionality Testing

### Test Offline Mode

1. Open application in Chrome
2. Open DevTools (F12)
3. Go to Network tab
4. Check "Offline" checkbox
5. Test features:
   - [ ] App still loads
   - [ ] Navigation works
   - [ ] Crop recommendation saves offline
   - [ ] "Offline Mode" indicator shows
   - [ ] Cached weather data displays

### Test Auto-Sync

1. Make predictions while offline
2. Uncheck "Offline" in DevTools
3. Wait 5 seconds
4. Check:
   - [ ] Data syncs automatically
   - [ ] No errors in console
   - [ ] Sync count is correct

### Test Service Worker

1. Open DevTools → Application tab
2. Check Service Workers section:
   - [ ] Worker is registered
   - [ ] Status is "activated"
   - [ ] Update on reload works

3. Check Cache Storage:
   - [ ] Cache exists
   - [ ] Assets are cached
   - [ ] Cache updates on reload

## 4. ML Model Testing

### Test Different Crop Scenarios

#### Rice (High Water)
```python
test_data = {
    'soil_type': 'Loamy',
    'temperature': 28,
    'humidity': 85,
    'rainfall': 200,
    'n': 80, 'p': 50, 'k': 45,
    'ph': 6.5
}
# Expected: Rice
```

#### Wheat (Cool Climate)
```python
test_data = {
    'soil_type': 'Loamy',
    'temperature': 20,
    'humidity': 60,
    'rainfall': 80,
    'n': 75, 'p': 60, 'k': 50,
    'ph': 6.8
}
# Expected: Wheat
```

#### Cotton (Warm, Black Soil)
```python
test_data = {
    'soil_type': 'Black',
    'temperature': 30,
    'humidity': 70,
    'rainfall': 90,
    'n': 70, 'p': 50, 'k': 40,
    'ph': 7.0
}
# Expected: Cotton
```

#### Millets (Drought Resistant)
```python
test_data = {
    'soil_type': 'Sandy',
    'temperature': 32,
    'humidity': 50,
    'rainfall': 50,
    'n': 50, 'p': 40, 'k': 40,
    'ph': 6.5
}
# Expected: Millets
```

### Model Accuracy Test

```python
cd ml_model
python test_model.py
```

Expected output:
- Accuracy > 90%
- Precision > 0.85
- Recall > 0.85
- F1-Score > 0.85

## 5. Language Testing

### Test Tamil Translation

1. Click "தமிழ்" button
2. Verify translations:
   - [ ] Navigation menu
   - [ ] Form labels
   - [ ] Button text
   - [ ] Alert messages
   - [ ] Tips and descriptions

### Test Language Persistence

1. Switch to Tamil
2. Navigate to different pages
3. Verify:
   - [ ] Language persists across pages
   - [ ] No English text appears
   - [ ] All UI elements translated

## 6. Performance Testing

### Load Time Testing

1. Open DevTools → Network tab
2. Reload page
3. Check metrics:
   - [ ] First Contentful Paint < 1.5s
   - [ ] Time to Interactive < 3s
   - [ ] Total page size < 2MB

### API Response Time

Test endpoint response times:
- [ ] /health < 100ms
- [ ] /predict_crop < 500ms
- [ ] /weather < 1000ms
- [ ] /alerts < 500ms

### Database Query Performance

```javascript
// Test query times in MongoDB
db.predictions.find().limit(100).explain("executionStats")
```

Expected:
- Query time < 50ms
- Index usage: Yes

## 7. Security Testing

### Input Validation

Test with invalid inputs:
- [ ] Empty fields
- [ ] Negative numbers
- [ ] SQL injection attempts
- [ ] XSS attempts
- [ ] Very large numbers
- [ ] Special characters

### API Security

- [ ] CORS configured correctly
- [ ] Environment variables not exposed
- [ ] No sensitive data in responses
- [ ] Error messages don't leak info

## 8. User Acceptance Testing

### Farmer Persona Testing

#### Scenario 1: New Farmer
1. First-time user opens app
2. Registers as farmer
3. Gets crop recommendation
4. Views dashboard
5. Checks alerts

Success Criteria:
- [ ] Completes flow without help
- [ ] Understands recommendations
- [ ] Finds interface intuitive

#### Scenario 2: Offline Farmer
1. User in area with no internet
2. Opens cached app
3. Makes crop prediction
4. Sees offline confirmation
5. Returns online
6. Data syncs automatically

Success Criteria:
- [ ] App works offline
- [ ] Data doesn't get lost
- [ ] Sync happens automatically

#### Scenario 3: Tamil Speaker
1. User speaks only Tamil
2. Switches to Tamil language
3. Completes all tasks in Tamil
4. Understands all content

Success Criteria:
- [ ] All text in Tamil
- [ ] Culturally appropriate
- [ ] Easy to understand

## 9. Automated Testing

### Backend Unit Tests

Create `backend/test_app.py`:

```python
import pytest
from app import app

@pytest.fixture
def client():
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client

def test_health(client):
    response = client.get('/health')
    assert response.status_code == 200
    assert b'healthy' in response.data

def test_predict_crop(client):
    data = {
        'soil_type': 'Loamy',
        'temperature': 28,
        'humidity': 75,
        'rainfall': 150,
        'n': 80, 'p': 50, 'k': 45,
        'ph': 6.5
    }
    response = client.post('/predict_crop', json=data)
    assert response.status_code == 200
    assert b'recommended_crop' in response.data
```

Run tests:
```bash
cd backend
pytest test_app.py -v
```

### Frontend Unit Tests

Create `frontend/src/App.test.js`:

```javascript
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders home page', () => {
  render(<App />);
  const element = screen.getByText(/Welcome/i);
  expect(element).toBeInTheDocument();
});

test('language toggle works', () => {
  render(<App />);
  const button = screen.getByText(/தமிழ்/i);
  expect(button).toBeInTheDocument();
});
```

Run tests:
```bash
cd frontend
npm test
```

## 10. Integration Testing

### End-to-End Flow Test

1. Register farmer
2. Get crop recommendation
3. View dashboard
4. Check alerts
5. Test offline mode
6. Verify data sync

### API Integration Test

Test complete flow:
```bash
# 1. Register
FARMER_ID=$(curl -X POST http://localhost:5000/register_farmer \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","village":"Test","soil_type":"Loamy","land_area":5,"phone":"1234567890"}' \
  | jq -r '.farmer_id')

# 2. Predict
curl -X POST http://localhost:5000/predict_crop \
  -H "Content-Type: application/json" \
  -d '{"soil_type":"Loamy","temperature":28,"humidity":75,"rainfall":150,"n":80,"p":50,"k":45,"ph":6.5}'

# 3. Weather
curl "http://localhost:5000/weather?lat=11.0168&lon=76.9558"

# 4. Alerts
curl "http://localhost:5000/alerts?lat=11.0168&lon=76.9558"
```

## Test Data

### Valid Test Cases

```javascript
const validTestCases = [
  {
    name: "Rice - High Water",
    input: { soil_type: "Loamy", temperature: 28, humidity: 85, rainfall: 200, n: 80, p: 50, k: 45, ph: 6.5 },
    expected: "Rice"
  },
  {
    name: "Wheat - Cool",
    input: { soil_type: "Loamy", temperature: 20, humidity: 60, rainfall: 80, n: 75, p: 60, k: 50, ph: 6.8 },
    expected: "Wheat"
  },
  {
    name: "Cotton - Warm",
    input: { soil_type: "Black", temperature: 30, humidity: 70, rainfall: 90, n: 70, p: 50, k: 40, ph: 7.0 },
    expected: "Cotton"
  }
];
```

### Invalid Test Cases

```javascript
const invalidTestCases = [
  { temperature: -50 },  // Too cold
  { humidity: 150 },     // Invalid humidity
  { rainfall: -10 },     // Negative rainfall
  { ph: 15 },           // Invalid pH
  { soil_type: "Invalid" } // Invalid soil type
];
```

## Bug Reporting Template

```markdown
### Bug Report

**Title**: [Brief description]

**Environment**:
- Browser: Chrome 120
- OS: Windows 11
- App Version: 1.0.0

**Steps to Reproduce**:
1. Go to...
2. Click on...
3. Enter...
4. See error

**Expected Behavior**:
[What should happen]

**Actual Behavior**:
[What actually happens]

**Screenshots**:
[Attach screenshots]

**Console Errors**:
[Paste console errors]

**Severity**: High/Medium/Low
```

## Test Coverage Goals

- Backend: > 80%
- Frontend: > 70%
- ML Model: > 90%
- Integration: 100% of critical paths

## Continuous Testing

### Pre-commit Checks
- Linting
- Unit tests
- Type checking

### CI/CD Pipeline
- Automated tests on push
- Integration tests on PR
- E2E tests before deploy

## Testing Schedule

- Unit tests: Every commit
- Integration tests: Daily
- UAT: Weekly
- Performance tests: Monthly
- Security audit: Quarterly
