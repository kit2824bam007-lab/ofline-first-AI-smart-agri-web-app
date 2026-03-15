# Database Schema

## MongoDB Collections

### 1. farmers Collection

Stores registered farmer information.

```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439011"),
  name: "Rajesh Kumar",
  village: "Coimbatore",
  soil_type: "Loamy",
  land_area: 5.5,
  phone: "+919876543210",
  created_at: ISODate("2024-01-15T10:30:00Z")
}
```

**Fields:**
- `_id`: Unique identifier (auto-generated)
- `name`: Farmer's full name (String, required)
- `village`: Village/location name (String, required)
- `soil_type`: Type of soil (String, enum: Loamy, Sandy, Clay, Red, Black)
- `land_area`: Land area in acres (Number, required)
- `phone`: Contact phone number (String, required)
- `created_at`: Registration timestamp (Date, auto-generated)

**Indexes:**
```javascript
db.farmers.createIndex({ "phone": 1 }, { unique: true })
db.farmers.createIndex({ "village": 1 })
db.farmers.createIndex({ "created_at": -1 })
```

### 2. predictions Collection

Stores crop prediction history.

```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439012"),
  farmer_id: ObjectId("507f1f77bcf86cd799439011"),
  crop: "Rice",
  soil_type: "Loamy",
  temperature: 28.5,
  humidity: 75.0,
  rainfall: 150.0,
  n: 80.0,
  p: 50.0,
  k: 45.0,
  ph: 6.5,
  risk_level: "Low",
  confidence: "High",
  timestamp: ISODate("2024-01-15T14:20:00Z"),
  synced: true
}
```

**Fields:**
- `_id`: Unique identifier (auto-generated)
- `farmer_id`: Reference to farmer (ObjectId, optional)
- `crop`: Recommended crop name (String)
- `soil_type`: Soil type used (String)
- `temperature`: Temperature in Celsius (Number)
- `humidity`: Humidity percentage (Number)
- `rainfall`: Rainfall in mm (Number)
- `n`: Nitrogen content (Number)
- `p`: Phosphorus content (Number)
- `k`: Potassium content (Number)
- `ph`: pH level (Number)
- `risk_level`: Risk assessment (String, enum: Low, Medium, High)
- `confidence`: Model confidence (String)
- `timestamp`: Prediction timestamp (Date)
- `synced`: Whether synced from offline (Boolean)

**Indexes:**
```javascript
db.predictions.createIndex({ "timestamp": -1 })
db.predictions.createIndex({ "farmer_id": 1 })
db.predictions.createIndex({ "crop": 1 })
db.predictions.createIndex({ "synced": 1 })
```

### 3. weather_cache Collection (Optional)

Caches weather data to reduce API calls.

```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439013"),
  location: {
    lat: 11.0168,
    lon: 76.9558
  },
  temperature: 30.5,
  humidity: 65.0,
  description: "partly cloudy",
  wind_speed: 3.5,
  pressure: 1013,
  cached_at: ISODate("2024-01-15T15:00:00Z"),
  expires_at: ISODate("2024-01-15T16:00:00Z")
}
```

**Fields:**
- `_id`: Unique identifier
- `location`: Coordinates object
  - `lat`: Latitude (Number)
  - `lon`: Longitude (Number)
- `temperature`: Temperature in Celsius (Number)
- `humidity`: Humidity percentage (Number)
- `description`: Weather description (String)
- `wind_speed`: Wind speed in m/s (Number)
- `pressure`: Atmospheric pressure (Number)
- `cached_at`: Cache timestamp (Date)
- `expires_at`: Expiration timestamp (Date)

**Indexes:**
```javascript
db.weather_cache.createIndex({ "location": "2dsphere" })
db.weather_cache.createIndex({ "expires_at": 1 }, { expireAfterSeconds: 0 })
```

## Relationships

```
farmers (1) -----> (N) predictions
  _id                  farmer_id
```

One farmer can have multiple predictions.

## Sample Queries

### Insert Farmer
```javascript
db.farmers.insertOne({
  name: "Rajesh Kumar",
  village: "Coimbatore",
  soil_type: "Loamy",
  land_area: 5.5,
  phone: "+919876543210",
  created_at: new Date()
})
```

### Insert Prediction
```javascript
db.predictions.insertOne({
  crop: "Rice",
  soil_type: "Loamy",
  temperature: 28.5,
  humidity: 75.0,
  rainfall: 150.0,
  n: 80.0,
  p: 50.0,
  k: 45.0,
  ph: 6.5,
  risk_level: "Low",
  timestamp: new Date(),
  synced: true
})
```

### Get Recent Predictions
```javascript
db.predictions.find()
  .sort({ timestamp: -1 })
  .limit(10)
```

### Get Farmer's Predictions
```javascript
db.predictions.find({ 
  farmer_id: ObjectId("507f1f77bcf86cd799439011") 
})
.sort({ timestamp: -1 })
```

### Get Crop Statistics
```javascript
db.predictions.aggregate([
  {
    $group: {
      _id: "$crop",
      count: { $sum: 1 },
      avg_risk: { $avg: { 
        $cond: [
          { $eq: ["$risk_level", "Low"] }, 1,
          { $cond: [{ $eq: ["$risk_level", "Medium"] }, 2, 3] }
        ]
      }}
    }
  },
  { $sort: { count: -1 } }
])
```

### Get Unsynced Predictions
```javascript
db.predictions.find({ synced: false })
```

## Data Validation

MongoDB schema validation (optional):

```javascript
db.createCollection("farmers", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "village", "soil_type", "land_area", "phone"],
      properties: {
        name: {
          bsonType: "string",
          description: "must be a string and is required"
        },
        village: {
          bsonType: "string",
          description: "must be a string and is required"
        },
        soil_type: {
          enum: ["Loamy", "Sandy", "Clay", "Red", "Black"],
          description: "must be one of the enum values"
        },
        land_area: {
          bsonType: "number",
          minimum: 0,
          description: "must be a positive number"
        },
        phone: {
          bsonType: "string",
          pattern: "^\\+?[0-9]{10,15}$",
          description: "must be a valid phone number"
        }
      }
    }
  }
})
```

## Backup & Restore

### Backup
```bash
mongodump --uri="mongodb+srv://username:password@cluster.mongodb.net/agri_advisory" --out=backup/
```

### Restore
```bash
mongorestore --uri="mongodb+srv://username:password@cluster.mongodb.net/agri_advisory" backup/agri_advisory/
```

## Performance Tips

1. Create indexes on frequently queried fields
2. Use projection to limit returned fields
3. Implement pagination for large result sets
4. Use aggregation pipeline for complex queries
5. Monitor slow queries with profiler
6. Set up TTL indexes for temporary data
7. Use connection pooling
8. Implement caching layer (Redis)
