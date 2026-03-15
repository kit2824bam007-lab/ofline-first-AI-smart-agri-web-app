import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getAlerts } from '../utils/api';

function Alerts() {
    const { t, language } = useLanguage();
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadAlerts();
    }, []);

    const loadAlerts = async () => {
        try {
            const data = await getAlerts('11.0168', '76.9558');
            setAlerts(data.alerts || []);
        } catch (error) {
            console.error('Failed to load alerts');
        }
        setLoading(false);
    };

    const getAlertIcon = (type) => {
        switch (type) {
            case 'warning': return '⚠️';
            case 'danger': return '🚨';
            case 'info': return 'ℹ️';
            case 'success': return '✅';
            default: return '📢';
        }
    };

    const getAlertColor = (severity) => {
        switch (severity) {
            case 'high': return 'bg-red-100 border-red-500';
            case 'medium': return 'bg-yellow-100 border-yellow-500';
            case 'low': return 'bg-green-100 border-green-500';
            default: return 'bg-blue-100 border-blue-500';
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <h1 className="text-4xl font-bold text-center mb-8 text-green-700">
                {t('climateAlerts')}
            </h1>

            <div className="space-y-4">
                {loading ? (
                    <div className="text-center py-12">
                        <div className="text-4xl mb-4">⏳</div>
                        <p>Loading alerts...</p>
                    </div>
                ) : alerts.length > 0 ? (
                    alerts.map((alert, index) => (
                        <div
                            key={index}
                            className={`p-6 rounded-lg border-l-4 ${getAlertColor(alert.severity)} shadow-lg`}
                        >
                            <div className="flex items-start">
                                <div className="text-4xl mr-4">{getAlertIcon(alert.type)}</div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold mb-2">
                                        {language === 'ta' ? alert.message_ta : alert.message}
                                    </h3>
                                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                                        <span className="capitalize">Severity: {alert.severity}</span>
                                        <span>Type: {alert.type}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-12 bg-white rounded-lg shadow-lg">
                        <div className="text-6xl mb-4">✅</div>
                        <p className="text-xl text-gray-600">No alerts at this time</p>
                    </div>
                )}
            </div>

            {/* Alert Guidelines */}
            <div className="mt-8 bg-white p-6 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold mb-4">📋 Alert Guidelines</h2>
                <div className="space-y-3 text-gray-700">
                    <div className="flex items-start">
                        <span className="text-2xl mr-3">🚨</span>
                        <div>
                            <strong>High Severity:</strong> Take immediate action. Protect crops and livestock.
                        </div>
                    </div>
                    <div className="flex items-start">
                        <span className="text-2xl mr-3">⚠️</span>
                        <div>
                            <strong>Medium Severity:</strong> Monitor conditions closely. Prepare preventive measures.
                        </div>
                    </div>
                    <div className="flex items-start">
                        <span className="text-2xl mr-3">ℹ️</span>
                        <div>
                            <strong>Low Severity:</strong> Stay informed. Normal farming activities can continue.
                        </div>
                    </div>
                </div>
            </div>

            {/* Refresh Button */}
            <div className="mt-6 text-center">
                <button
                    onClick={loadAlerts}
                    className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-bold hover:bg-green-700"
                >
                    🔄 Refresh Alerts
                </button>
            </div>
        </div>
    );
}

export default Alerts;
