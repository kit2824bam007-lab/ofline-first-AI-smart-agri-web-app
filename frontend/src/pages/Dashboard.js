import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getWeather } from '../utils/api';

function Dashboard() {
    const { t } = useLanguage();
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadWeather();
    }, []);

    const loadWeather = async () => {
        try {
            const data = await getWeather('11.0168', '76.9558');
            setWeather(data);
        } catch (error) {
            console.error('Failed to load weather');
        }
        setLoading(false);
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold text-center mb-8 text-green-700">
                {t('dashboard')}
            </h1>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Weather Card */}
                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold mb-4 flex items-center">
                        🌦️ {t('weatherForecast')}
                    </h2>
                    {loading ? (
                        <p>Loading...</p>
                    ) : weather ? (
                        <div className="space-y-3">
                            {weather.cached && (
                                <div className="text-sm text-yellow-600">📴 Cached data</div>
                            )}
                            <div className="flex justify-between">
                                <span className="font-semibold">Temperature:</span>
                                <span className="text-2xl font-bold">{weather.temperature}°C</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-semibold">Humidity:</span>
                                <span>{weather.humidity}%</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-semibold">Condition:</span>
                                <span className="capitalize">{weather.description}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-semibold">Wind Speed:</span>
                                <span>{weather.wind_speed} m/s</span>
                            </div>
                        </div>
                    ) : (
                        <p className="text-gray-500">Weather data unavailable</p>
                    )}
                </div>

                {/* Quick Stats */}
                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold mb-4">📊 Quick Stats</h2>
                    <div className="space-y-4">
                        <div className="bg-green-50 p-4 rounded">
                            <div className="text-3xl font-bold text-green-700">8</div>
                            <div className="text-gray-600">Crops Available</div>
                        </div>
                        <div className="bg-blue-50 p-4 rounded">
                            <div className="text-3xl font-bold text-blue-700">5</div>
                            <div className="text-gray-600">Soil Types</div>
                        </div>
                    </div>
                </div>

                {/* Farming Tips */}
                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold mb-4">💡 {t('tips')}</h2>
                    <ul className="space-y-2 text-gray-700">
                        <li>✓ Check soil moisture regularly</li>
                        <li>✓ Monitor weather forecasts</li>
                        <li>✓ Use organic fertilizers</li>
                        <li>✓ Practice crop rotation</li>
                        <li>✓ Maintain proper drainage</li>
                    </ul>
                </div>

                {/* Seasonal Crops */}
                <div className="bg-white p-6 rounded-lg shadow-lg md:col-span-2">
                    <h2 className="text-2xl font-bold mb-4">🌱 Seasonal Recommendations</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center p-4 bg-green-50 rounded">
                            <div className="text-3xl mb-2">🌾</div>
                            <div className="font-bold">Rice</div>
                            <div className="text-sm text-gray-600">Monsoon</div>
                        </div>
                        <div className="text-center p-4 bg-yellow-50 rounded">
                            <div className="text-3xl mb-2">🌽</div>
                            <div className="font-bold">Maize</div>
                            <div className="text-sm text-gray-600">Summer</div>
                        </div>
                        <div className="text-center p-4 bg-orange-50 rounded">
                            <div className="text-3xl mb-2">🥜</div>
                            <div className="font-bold">Groundnut</div>
                            <div className="text-sm text-gray-600">Post-Monsoon</div>
                        </div>
                        <div className="text-center p-4 bg-blue-50 rounded">
                            <div className="text-3xl mb-2">🌾</div>
                            <div className="font-bold">Wheat</div>
                            <div className="text-sm text-gray-600">Winter</div>
                        </div>
                    </div>
                </div>

                {/* Offline Status */}
                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold mb-4">📱 App Status</h2>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <span>Connection:</span>
                            <span className={`font-bold ${navigator.onLine ? 'text-green-600' : 'text-red-600'}`}>
                                {navigator.onLine ? '🟢 Online' : '🔴 Offline'}
                            </span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span>PWA Installed:</span>
                            <span className="font-bold text-blue-600">✓ Yes</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span>Offline Mode:</span>
                            <span className="font-bold text-green-600">✓ Active</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
