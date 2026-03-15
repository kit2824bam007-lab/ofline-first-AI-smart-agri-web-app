import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const translations = {
    en: {
        home: 'Home',
        register: 'Register',
        cropRecommendation: 'Crop Recommendation',
        dashboard: 'Dashboard',
        alerts: 'Alerts',
        farmerName: 'Farmer Name',
        village: 'Village',
        soilType: 'Soil Type',
        landArea: 'Land Area (acres)',
        phone: 'Phone Number',
        submit: 'Submit',
        temperature: 'Temperature (°C)',
        humidity: 'Humidity (%)',
        rainfall: 'Rainfall (mm)',
        nitrogen: 'Nitrogen (N)',
        phosphorus: 'Phosphorus (P)',
        potassium: 'Potassium (K)',
        ph: 'pH Level',
        getRecommendation: 'Get Recommendation',
        recommendedCrop: 'Recommended Crop',
        riskLevel: 'Risk Level',
        tips: 'Farming Tips',
        weatherForecast: 'Weather Forecast',
        climateAlerts: 'Climate Alerts',
        welcome: 'Welcome to AI Farmer Advisory',
        subtitle: 'Smart farming decisions with AI',
        offline: 'Offline Mode',
        online: 'Online',
        loamy: 'Loamy',
        sandy: 'Sandy',
        clay: 'Clay',
        red: 'Red',
        black: 'Black'
    },
    ta: {
        home: 'முகப்பு',
        register: 'பதிவு',
        cropRecommendation: 'பயிர் பரிந்துரை',
        dashboard: 'கட்டுப்பாட்டு பலகை',
        alerts: 'எச்சரிக்கைகள்',
        farmerName: 'விவசாயி பெயர்',
        village: 'கிராமம்',
        soilType: 'மண் வகை',
        landArea: 'நில பரப்பு (ஏக்கர்)',
        phone: 'தொலைபேசி எண்',
        submit: 'சமர்ப்பிக்கவும்',
        temperature: 'வெப்பநிலை (°C)',
        humidity: 'ஈரப்பதம் (%)',
        rainfall: 'மழைப்பொழிவு (mm)',
        nitrogen: 'நைட்ரஜன் (N)',
        phosphorus: 'பாஸ்பரஸ் (P)',
        potassium: 'பொட்டாசியம் (K)',
        ph: 'pH அளவு',
        getRecommendation: 'பரிந்துரை பெறுக',
        recommendedCrop: 'பரிந்துரைக்கப்படும் பயிர்',
        riskLevel: 'ஆபத்து நிலை',
        tips: 'விவசாய குறிப்புகள்',
        weatherForecast: 'வானிலை முன்னறிவிப்பு',
        climateAlerts: 'காலநிலை எச்சரிக்கைகள்',
        welcome: 'AI விவசாயி ஆலோசனைக்கு வரவேற்கிறோம்',
        subtitle: 'AI உடன் புத்திசாலித்தனமான விவசாய முடிவுகள்',
        offline: 'ஆஃப்லைன் பயன்முறை',
        online: 'ஆன்லைன்',
        loamy: 'களிமண்',
        sandy: 'மணல்',
        clay: 'களிமண்',
        red: 'சிவப்பு',
        black: 'கருப்பு'
    }
};

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('en');

    const t = (key) => translations[language][key] || key;

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'ta' : 'en');
    };

    return (
        <LanguageContext.Provider value={{ language, t, toggleLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
