import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import accuracy_score, classification_report
import joblib

# Sample agricultural dataset
def create_sample_dataset():
    """Create a sample dataset for crop recommendation"""
    np.random.seed(42)
    
    crops = ['Rice', 'Wheat', 'Cotton', 'Sugarcane', 'Maize', 'Groundnut', 'Pulses', 'Millets']
    soil_types = ['Loamy', 'Sandy', 'Clay', 'Red', 'Black']
    
    data = []
    
    # Rice - high water, warm temp
    for _ in range(150):
        data.append([
            np.random.uniform(80, 100),  # N
            np.random.uniform(40, 60),   # P
            np.random.uniform(40, 50),   # K
            np.random.uniform(20, 30),   # Temperature
            np.random.uniform(80, 95),   # Humidity
            np.random.uniform(5.5, 7.0), # pH
            np.random.uniform(150, 300), # Rainfall
            np.random.choice(['Loamy', 'Clay']),
            'Rice'
        ])
    
    # Wheat - cool climate
    for _ in range(150):
        data.append([
            np.random.uniform(70, 90),
            np.random.uniform(50, 70),
            np.random.uniform(40, 60),
            np.random.uniform(15, 25),
            np.random.uniform(50, 70),
            np.random.uniform(6.0, 7.5),
            np.random.uniform(50, 100),
            np.random.choice(['Loamy', 'Clay']),
            'Wheat'
        ])
    
    # Cotton - warm, moderate water
    for _ in range(150):
        data.append([
            np.random.uniform(60, 80),
            np.random.uniform(40, 60),
            np.random.uniform(30, 50),
            np.random.uniform(25, 35),
            np.random.uniform(60, 80),
            np.random.uniform(6.5, 8.0),
            np.random.uniform(60, 120),
            np.random.choice(['Black', 'Red']),
            'Cotton'
        ])
    
    # Sugarcane - high water, warm
    for _ in range(150):
        data.append([
            np.random.uniform(90, 120),
            np.random.uniform(50, 70),
            np.random.uniform(50, 70),
            np.random.uniform(25, 35),
            np.random.uniform(70, 90),
            np.random.uniform(6.0, 7.5),
            np.random.uniform(100, 200),
            np.random.choice(['Loamy', 'Black']),
            'Sugarcane'
        ])
    
    # Maize - moderate conditions
    for _ in range(150):
        data.append([
            np.random.uniform(70, 90),
            np.random.uniform(40, 60),
            np.random.uniform(30, 50),
            np.random.uniform(20, 30),
            np.random.uniform(60, 80),
            np.random.uniform(5.5, 7.0),
            np.random.uniform(60, 110),
            np.random.choice(['Loamy', 'Sandy']),
            'Maize'
        ])
    
    # Groundnut - sandy soil
    for _ in range(150):
        data.append([
            np.random.uniform(40, 60),
            np.random.uniform(30, 50),
            np.random.uniform(20, 40),
            np.random.uniform(25, 35),
            np.random.uniform(60, 80),
            np.random.uniform(6.0, 7.0),
            np.random.uniform(50, 100),
            np.random.choice(['Sandy', 'Loamy']),
            'Groundnut'
        ])
    
    # Pulses - nitrogen fixing
    for _ in range(150):
        data.append([
            np.random.uniform(30, 50),
            np.random.uniform(40, 60),
            np.random.uniform(30, 50),
            np.random.uniform(20, 30),
            np.random.uniform(60, 80),
            np.random.uniform(6.0, 7.5),
            np.random.uniform(60, 120),
            np.random.choice(['Loamy', 'Clay']),
            'Pulses'
        ])
    
    # Millets - drought resistant
    for _ in range(150):
        data.append([
            np.random.uniform(40, 60),
            np.random.uniform(30, 50),
            np.random.uniform(30, 50),
            np.random.uniform(25, 35),
            np.random.uniform(40, 70),
            np.random.uniform(6.0, 7.5),
            np.random.uniform(30, 80),
            np.random.choice(['Sandy', 'Red']),
            'Millets'
        ])
    
    columns = ['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall', 'soil_type', 'label']
    df = pd.DataFrame(data, columns=columns)
    return df

def train_model():
    print("Creating dataset...")
    df = create_sample_dataset()
    
    # Save dataset
    df.to_csv('crop_dataset.csv', index=False)
    print(f"Dataset created with {len(df)} samples")
    print(f"Crops: {df['label'].unique()}")
    
    # Encode soil type
    soil_encoder = LabelEncoder()
    df['soil_encoded'] = soil_encoder.fit_transform(df['soil_type'])
    
    # Encode labels
    label_encoder = LabelEncoder()
    df['label_encoded'] = label_encoder.fit_transform(df['label'])
    
    # Features and target
    X = df[['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall', 'soil_encoded']]
    y = df['label_encoded']
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    print("\nTraining Random Forest model...")
    model = RandomForestClassifier(n_estimators=100, random_state=42, max_depth=10)
    model.fit(X_train, y_train)
    
    # Evaluate
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    
    print(f"\nModel Accuracy: {accuracy * 100:.2f}%")
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred, target_names=label_encoder.classes_))
    
    # Save model and encoders
    joblib.dump(model, 'crop_model.pkl')
    joblib.dump(label_encoder, 'label_encoder.pkl')
    joblib.dump(soil_encoder, 'soil_encoder.pkl')
    
    print("\nModel saved successfully!")
    print("Files created:")
    print("- crop_model.pkl")
    print("- label_encoder.pkl")
    print("- soil_encoder.pkl")
    print("- crop_dataset.csv")
    
    # Feature importance
    feature_names = ['N', 'P', 'K', 'Temperature', 'Humidity', 'pH', 'Rainfall', 'Soil Type']
    importances = model.feature_importances_
    
    print("\nFeature Importance:")
    for name, importance in sorted(zip(feature_names, importances), key=lambda x: x[1], reverse=True):
        print(f"{name}: {importance:.4f}")

if __name__ == '__main__':
    train_model()
