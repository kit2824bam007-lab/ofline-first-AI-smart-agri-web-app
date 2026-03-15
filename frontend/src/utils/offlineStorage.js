import localforage from 'localforage';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Initialize IndexedDB
localforage.config({
    name: 'AgriAdvisory',
    storeName: 'offline_data'
});

export const saveOfflineData = async (key, data) => {
    try {
        await localforage.setItem(key, data);
        console.log('Data saved offline:', key);
    } catch (err) {
        console.error('Error saving offline data:', err);
    }
};

export const getOfflineData = async (key) => {
    try {
        return await localforage.getItem(key);
    } catch (err) {
        console.error('Error getting offline data:', err);
        return null;
    }
};

export const savePredictionOffline = async (prediction) => {
    try {
        const predictions = await localforage.getItem('offline_predictions') || [];
        predictions.push({
            ...prediction,
            timestamp: new Date().toISOString(),
            synced: false
        });
        await localforage.setItem('offline_predictions', predictions);
    } catch (err) {
        console.error('Error saving prediction offline:', err);
    }
};

export const syncOfflineData = async () => {
    try {
        const predictions = await localforage.getItem('offline_predictions') || [];
        const unsyncedPredictions = predictions.filter(p => !p.synced);

        if (unsyncedPredictions.length === 0) {
            console.log('No data to sync');
            return;
        }

        const records = unsyncedPredictions.map(p => ({
            type: 'prediction',
            data: p
        }));

        const response = await axios.post(`${API_URL}/sync`, { records });

        if (response.data.success) {
            // Mark as synced
            const updatedPredictions = predictions.map(p => ({ ...p, synced: true }));
            await localforage.setItem('offline_predictions', updatedPredictions);
            console.log(`Synced ${response.data.synced_count} records`);
        }
    } catch (err) {
        console.error('Error syncing data:', err);
    }
};

export const cacheWeatherData = async (data) => {
    await saveOfflineData('cached_weather', {
        data,
        timestamp: new Date().toISOString()
    });
};

export const getCachedWeatherData = async () => {
    const cached = await getOfflineData('cached_weather');
    if (!cached) return null;

    // Check if cache is less than 1 hour old
    const cacheAge = Date.now() - new Date(cached.timestamp).getTime();
    if (cacheAge < 3600000) {
        return cached.data;
    }
    return null;
};
