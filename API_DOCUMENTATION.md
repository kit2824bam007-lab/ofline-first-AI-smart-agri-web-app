# API Documentation

## Base URL

```
Development: http://localhost:5000
Production: https://your-backend-url.onrender.com
```

## Authentication

Currently, no authentication is required. Future versions will implement JWT tokens.

## Endpoints

### 1. Health Check

Check if the API is running.

**Endpoint**: `GET /health`

**Request**:
```bash
curl http://localhost:5000/health
```

**Response**:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

**Status Codes**:
- `200 OK`: Service is healthy

---

### 2. Register Farmer

Register a new farmer in the system.

**Endpoint**: `POST /register_farmer`

**Request Headers**:
```
Content-Type: application/json
```

**Request Body**:
```json
{
  "name": "Rajesh Kumar",
  "village": "Coimbatore",
  "soil_type": "Loamy",
  "land_area": 5.5,
  "phone": "+919876543210"
}
```

**Parameters**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | Yes | Farmer's full name |
| village | string | Yes | Village/location name |
| soil_type | string | Yes | Soil type (Loamy, Sandy, Clay, Red, Black) |
| land_area | number | Yes | Land area in acres |
| phone | string | Yes | Contact phone number |

**Response**:
```json
{
  "success": true,
  "farmer_id": "507f1f77bcf86cd799439011"
}
```

**Status Codes**:
- `200 OK`: Farmer registered successfully
- `400 Bad Request`: Invalid input data
- `500 Internal Server Error`: Server error

**Example**:
```bash
curl -X POST http://localhost:5000/register_farmer \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Rajesh Kumar",
    "village": "Coimbatore",
    "soil_type": "Loamy",
    "land_area": 5.5,
    "phone": "+919876543210"
  }'
```

---

### 3. Predict Crop

Get AI-powered crop recommendation based on soil and weather parameters.

**Endpoint**: `POST /predict_crop`

**Request Headers**:
```
Content-Type: application/json
```

**Request Body**:
```json
{
  "soil_type": "Loamy",
  "temperature": 28,
  "humidity": 75,
  "rainfall": 150,
  "n": 80,
  "p": 50,
  "k": 45,
  "ph": 6.5
}
```

**Parameters**:
| Field | Type | Required | Description | Range |
|-------|------|----------|-------------|-------|
| soil_type | string | Yes | Soil type | Loamy, Sandy, Clay, Red, Black |
| temperature | number | Yes | Temperature in Celsius | 10-45 |
| humidity | number | Yes | Humidity percentage | 20-100 |
| rainfall | number | Yes | Rainfall in mm | 20-300 |
| n | number | Yes | Nitrogen content | 0-150 |
| p | number | Yes | Phosphorus content | 0-150 |
| k | number | Yes | Potassium content | 0-150 |
| ph | number | Yes | pH level | 3-10 |

**Response**:
```json
{
  "recommended_crop": "Rice",
  "risk_level": "Low",
  "confidence": "High",
  "tips": "Ensure adequate water supply. Best in monsoon season."
}
```

**Response Fields**:
| Field | Type | Description |
|-------|------|-------------|
| recommended_crop | string | Best crop to grow |
| risk_level | string | Risk assessment (Low, Medium, High) |
| confidence | string | Model confidence level |
| tips | string | Farming tips for the crop |

**Status Codes**:
- `200 OK`: Prediction successful
- `400 Bad Request`: Invalid parameters
- `500 Internal Server Error`: Model error

**Example**:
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

---

### 4. Get Weather

Get current weather data for a location.

**Endpoint**: `GET /weather`

**Query Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| lat | number | Yes | Latitude |
| lon | number | Yes | Longitude |

**Request**:
```bash
curl "http://localhost:5000/weather?lat=11.0168&lon=76.9558"
```

**Response**:
```json
{
  "temperature": 30.5,
  "humidity": 65,
  "description": "partly cloudy",
  "wind_speed": 3.5,
  "pressure": 1013
}
```

**Response Fields**:
| Field | Type | Description |
|-------|------|-------------|
| temperature | number | Temperature in Celsius |
| humidity | number | Humidity percentage |
| description | string | Weather description |
| wind_speed | number | Wind speed in m/s |
| pressure | number | Atmospheric pressure in hPa |

**Status Codes**:
- `200 OK`: Weather data retrieved
- `500 Internal Server Error`: API key not configured
- `503 Service Unavailable`: Weather service unavailable

**Example Locations**:
- Coimbatore: `lat=11.0168&lon=76.9558`
- Chennai: `lat=13.0827&lon=80.2707`
- Bangalore: `lat=12.9716&lon=77.5946`

---

### 5. Get Alerts

Get climate and weather alerts for a location.

**Endpoint**: `GET /alerts`

**Query Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| lat | number | Yes | Latitude |
| lon | number | Yes | Longitude |

**Request**:
```bash
curl "http://localhost:5000/alerts?lat=11.0168&lon=76.9558"
```

**Response**:
```json
{
  "alerts": [
    {
      "type": "warning",
      "message": "High Temperature Alert",
      "message_ta": "அதிக வெப்பநிலை எச்சரிக்கை",
      "severity": "high"
    },
    {
      "type": "info",
      "message": "High Humidity - Risk of Fungal Diseases",
      "message_ta": "அதிக ஈரப்பதம் - பூஞ்சை நோய் அபாயம்",
      "severity": "medium"
    }
  ]
}
```

**Alert Types**:
- `warning`: Warning alert
- `danger`: Danger alert
- `info`: Information alert
- `success`: Success/favorable conditions

**Severity Levels**:
- `high`: Immediate action required
- `medium`: Monitor closely
- `low`: Informational

**Status Codes**:
- `200 OK`: Alerts retrieved
- `500 Internal Server Error`: Service error

---

### 6. Sync Offline Data

Sync data that was saved offline.

**Endpoint**: `POST /sync`

**Request Headers**:
```
Content-Type: application/json
```

**Request Body**:
```json
{
  "records": [
    {
      "type": "prediction",
      "data": {
        "crop": "Rice",
        "soil_type": "Loamy",
        "temperature": 28,
        "humidity": 75,
        "rainfall": 150,
        "timestamp": "2024-01-15T10:30:00Z",
        "synced": false
      }
    }
  ]
}
```

**Response**:
```json
{
  "success": true,
  "synced_count": 1,
  "timestamp": "2024-01-15T10:35:00Z"
}
```

**Status Codes**:
- `200 OK`: Data synced successfully
- `400 Bad Request`: Invalid data format
- `500 Internal Server Error`: Sync failed

**Example**:
```bash
curl -X POST http://localhost:5000/sync \
  -H "Content-Type: application/json" \
  -d '{
    "records": [
      {
        "type": "prediction",
        "data": {
          "crop": "Rice",
          "soil_type": "Loamy",
          "temperature": 28,
          "humidity": 75,
          "rainfall": 150,
          "timestamp": "2024-01-15T10:30:00Z"
        }
      }
    ]
  }'
```

---

## Error Responses

All endpoints may return error responses in this format:

```json
{
  "error": "Error message description",
  "code": "ERROR_CODE",
  "details": {}
}
```

**Common Error Codes**:
- `400`: Bad Request - Invalid input
- `404`: Not Found - Endpoint doesn't exist
- `500`: Internal Server Error - Server error
- `503`: Service Unavailable - External service down

---

## Rate Limiting

Currently, no rate limiting is implemented. Future versions will include:
- 100 requests per minute per IP
- 1000 requests per hour per IP

---

## CORS

CORS is enabled for all origins in development. In production, configure specific origins.

---

## Data Types

### Soil Types
- `Loamy`: Balanced mixture of sand, silt, and clay
- `Sandy`: High sand content, good drainage
- `Clay`: High clay content, retains water
- `Red`: Iron-rich soil
- `Black`: High organic content, cotton-growing regions

### Crops
- `Rice`: Paddy cultivation
- `Wheat`: Rabi crop
- `Cotton`: Cash crop
- `Sugarcane`: Commercial crop
- `Maize`: Corn
- `Groundnut`: Peanuts
- `Pulses`: Lentils, beans
- `Millets`: Small-seeded grasses

---

## Example Workflows

### Complete Farmer Journey

```bash
# 1. Register Farmer
FARMER_ID=$(curl -X POST http://localhost:5000/register_farmer \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Rajesh Kumar",
    "village": "Coimbatore",
    "soil_type": "Loamy",
    "land_area": 5.5,
    "phone": "+919876543210"
  }' | jq -r '.farmer_id')

echo "Farmer ID: $FARMER_ID"

# 2. Get Crop Recommendation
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
  }' | jq

# 3. Check Weather
curl "http://localhost:5000/weather?lat=11.0168&lon=76.9558" | jq

# 4. Get Alerts
curl "http://localhost:5000/alerts?lat=11.0168&lon=76.9558" | jq
```

---

## SDK Examples

### JavaScript/Node.js

```javascript
const axios = require('axios');

const API_URL = 'http://localhost:5000';

// Predict Crop
async function predictCrop(data) {
  try {
    const response = await axios.post(`${API_URL}/predict_crop`, data);
    return response.data;
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Usage
const result = await predictCrop({
  soil_type: 'Loamy',
  temperature: 28,
  humidity: 75,
  rainfall: 150,
  n: 80,
  p: 50,
  k: 45,
  ph: 6.5
});

console.log('Recommended Crop:', result.recommended_crop);
```

### Python

```python
import requests

API_URL = 'http://localhost:5000'

def predict_crop(data):
    response = requests.post(f'{API_URL}/predict_crop', json=data)
    return response.json()

# Usage
result = predict_crop({
    'soil_type': 'Loamy',
    'temperature': 28,
    'humidity': 75,
    'rainfall': 150,
    'n': 80,
    'p': 50,
    'k': 45,
    'ph': 6.5
})

print('Recommended Crop:', result['recommended_crop'])
```

---

## Changelog

### Version 1.0.0 (Current)
- Initial API release
- Basic CRUD operations
- ML prediction endpoint
- Weather integration
- Alert system
- Offline sync support

### Future Versions
- v1.1.0: Authentication with JWT
- v1.2.0: Rate limiting
- v1.3.0: Pagination support
- v2.0.0: GraphQL API
