import axios from 'axios';
import { savePredictionOffline, getCachedWeatherData, cacheWeatherData } from './offlineStorage';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
    baseURL: API_URL,
    timeout: 10000
});

export const registerFarmer = async (farmerData) => {
    try {
        const response = await api.post('/register_farmer', farmerData);
        return response.data;
    } catch (error) {
        throw new Error('Failed to register farmer');
    }
};

export const predictCrop = async (inputData) => {
    try {
        const response = await api.post('/predict_crop', inputData);
        return response.data;
    } catch (error) {
        if (!navigator.onLine) {
            // Save offline
            await savePredictionOffline(inputData);
            return {
                recommended_crop: 'Saved Offline',
                risk_level: 'Unknown',
                tips: 'Your data will be synced when online',
                offline: true
            };
        }
        throw new Error('Failed to get crop recommendation');
    }
};

export const getWeather = async (lat, lon) => {
    try {
        const response = await api.get(`/weather?lat=${lat}&lon=${lon}`);
        await cacheWeatherData(response.data);
        return response.data;
    } catch (error) {
        // Return cached data if offline
        const cached = await getCachedWeatherData();
        if (cached) {
            return { ...cached, cached: true };
        }
        throw new Error('Weather data unavailable');
    }
};

export const getAlerts = async (lat, lon) => {
    try {
        const response = await api.get(`/alerts?lat=${lat}&lon=${lon}`);
        return response.data;
    } catch (error) {
        return {
            alerts: [{
                type: 'info',
                message: 'Alerts unavailable offline',
                message_ta: 'ஆஃப்லைனில் எச்சரிக்கைகள் கிடைக்கவில்லை',
                severity: 'low'
            }]
        };
    }
};

export default api;
