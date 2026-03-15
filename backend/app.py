from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from dotenv import load_dotenv
import os
import joblib
import numpy as np
import requests
from datetime import datetime

load_dotenv()

app = Flask(__name__)
CORS(app)

# MongoDB connection
client = MongoClient(os.getenv('MONGODB_URI'))
db = client['agri_advisory']
farmers_collection = db['farmers']
predictions_collection = db['predictions']

# Load ML model
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(os.path.dirname(BASE_DIR), 'ml_model')

try:
    model = joblib.load(os.path.join(MODEL_DIR, 'crop_model.pkl'))
    label_encoder = joblib.load(os.path.join(MODEL_DIR, 'label_encoder.pkl'))
    soil_encoder = joblib.load(os.path.join(MODEL_DIR, 'soil_encoder.pkl'))
except Exception as e:
    model = None
    print(f"Warning: ML model not found: {e}. Train the model first.")

CROP_NAMES = {
    'en': ['Rice', 'Wheat', 'Cotton', 'Sugarcane', 'Maize', 'Groundnut', 'Pulses', 'Millets'],
    'ta': ['நெல்', 'கோதுமை', 'பருத்தி', 'கரும்பு', 'சோளம்', 'நிலக்கடலை', 'பருப்பு வகைகள்', 'சிறுதானியங்கள்']
}

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'healthy', 'timestamp': datetime.now().isoformat()})

@app.route('/register_farmer', methods=['POST'])
def register_farmer():
    data = request.json
    farmer = {
        'name': data.get('name'),
        'village': data.get('village'),
        'soil_type': data.get('soil_type'),
        'land_area': data.get('land_area'),
        'phone': data.get('phone'),
        'created_at': datetime.now()
    }
    result = farmers_collection.insert_one(farmer)
    return jsonify({'success': True, 'farmer_id': str(result.inserted_id)})

@app.route('/predict_crop', methods=['POST'])
def predict_crop():
    if not model:
        return jsonify({'error': 'Model not loaded'}), 500
    
    data = request.json
    soil_type = data.get('soil_type', 'Loamy')
    temperature = float(data.get('temperature', 25))
    humidity = float(data.get('humidity', 70))
    rainfall = float(data.get('rainfall', 100))
    n = float(data.get('n', 50))
    p = float(data.get('p', 40))
    k = float(data.get('k', 40))
    ph = float(data.get('ph', 6.5))
    
    # Encode soil type
    soil_encoded = soil_encoder.transform([soil_type])[0]
    
    # Prepare features
    features = np.array([[n, p, k, temperature, humidity, ph, rainfall, soil_encoded]])
    
    # Predict
    prediction = model.predict(features)[0]
    crop_name = label_encoder.inverse_transform([prediction])[0]
    
    # Calculate risk level
    risk_level = calculate_risk(temperature, humidity, rainfall)
    
    # Save prediction
    prediction_record = {
        'crop': crop_name,
        'soil_type': soil_type,
        'temperature': temperature,
        'humidity': humidity,
        'rainfall': rainfall,
        'risk_level': risk_level,
        'timestamp': datetime.now()
    }
    predictions_collection.insert_one(prediction_record)
    
    return jsonify({
        'recommended_crop': crop_name,
        'risk_level': risk_level,
        'confidence': 'High',
        'tips': get_crop_tips(crop_name)
    })

def calculate_risk(temp, humidity, rainfall):
    risk_score = 0
    if temp > 35 or temp < 15:
        risk_score += 2
    if humidity > 85 or humidity < 40:
        risk_score += 1
    if rainfall > 200 or rainfall < 50:
        risk_score += 2
    
    if risk_score >= 4:
        return 'High'
    elif risk_score >= 2:
        return 'Medium'
    return 'Low'

def get_crop_tips(crop):
    tips = {
        'Rice': 'Ensure adequate water supply. Best in monsoon season.',
        'Wheat': 'Requires cool climate. Sow in October-November.',
        'Cotton': 'Needs warm weather. Protect from bollworms.',
        'Sugarcane': 'Requires high water. Plant in February-March.',
        'Maize': 'Grows well in summer. Needs good drainage.',
        'Groundnut': 'Requires sandy loam soil. Sow after first rain.',
        'Pulses': 'Nitrogen-fixing crop. Good for soil health.',
        'Millets': 'Drought-resistant. Ideal for dry regions.'
    }
    return tips.get(crop, 'Follow local agricultural practices.')

@app.route('/weather', methods=['GET'])
def get_weather():
    lat = request.args.get('lat', '11.0168')
    lon = request.args.get('lon', '76.9558')
    api_key = os.getenv('OPENWEATHER_API_KEY')
    
    if not api_key:
        return jsonify({'error': 'API key not configured'}), 500
    
    url = f'https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={api_key}&units=metric'
    
    try:
        response = requests.get(url, timeout=5)
        data = response.json()
        
        return jsonify({
            'temperature': data['main']['temp'],
            'humidity': data['main']['humidity'],
            'description': data['weather'][0]['description'],
            'wind_speed': data['wind']['speed'],
            'pressure': data['main']['pressure']
        })
    except:
        return jsonify({'error': 'Weather service unavailable'}), 503

@app.route('/alerts', methods=['GET'])
def get_alerts():
    alerts = []
    
    # Get recent weather data
    lat = request.args.get('lat', '11.0168')
    lon = request.args.get('lon', '76.9558')
    
    try:
        api_key = os.getenv('OPENWEATHER_API_KEY')
        url = f'https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={api_key}&units=metric'
        response = requests.get(url, timeout=5)
        data = response.json()
        
        temp = data['main']['temp']
        humidity = data['main']['humidity']
        
        if temp > 35:
            alerts.append({
                'type': 'warning',
                'message': 'High Temperature Alert',
                'message_ta': 'அதிக வெப்பநிலை எச்சரிக்கை',
                'severity': 'high'
            })
        
        if humidity > 85:
            alerts.append({
                'type': 'info',
                'message': 'High Humidity - Risk of Fungal Diseases',
                'message_ta': 'அதிக ஈரப்பதம் - பூஞ்சை நோய் அபாயம்',
                'severity': 'medium'
            })
        
        if humidity < 40:
            alerts.append({
                'type': 'warning',
                'message': 'Low Soil Moisture - Irrigation Needed',
                'message_ta': 'குறைந்த மண் ஈரப்பதம் - நீர்ப்பாசனம் தேவை',
                'severity': 'medium'
            })
    except:
        pass
    
    if not alerts:
        alerts.append({
            'type': 'success',
            'message': 'Weather conditions are favorable',
            'message_ta': 'வானிலை சாதகமாக உள்ளது',
            'severity': 'low'
        })
    
    return jsonify({'alerts': alerts})

@app.route('/sync', methods=['POST'])
def sync_data():
    data = request.json
    offline_records = data.get('records', [])
    
    synced_count = 0
    for record in offline_records:
        if record.get('type') == 'prediction':
            predictions_collection.insert_one(record['data'])
            synced_count += 1
    
    return jsonify({
        'success': True,
        'synced_count': synced_count,
        'timestamp': datetime.now().isoformat()
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=int(os.getenv('PORT', 5000)))
