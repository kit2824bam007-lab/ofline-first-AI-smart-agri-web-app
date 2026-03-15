import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { predictCrop } from '../utils/api';

function CropRecommendation() {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        soil_type: 'Loamy',
        temperature: '25',
        humidity: '70',
        rainfall: '100',
        n: '50',
        p: '40',
        k: '40',
        ph: '6.5'
    });
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const data = await predictCrop(formData);
            setResult(data);
        } catch (error) {
            setResult({ error: 'Failed to get recommendation' });
        }
        setLoading(false);
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <h1 className="text-4xl font-bold text-center mb-8 text-green-700">
                {t('cropRecommendation')}
            </h1>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Input Form */}
                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold mb-4">Input Parameters</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block font-semibold mb-1">{t('soilType')}</label>
                            <select
                                value={formData.soil_type}
                                onChange={(e) => setFormData({ ...formData, soil_type: e.target.value })}
                                className="w-full p-2 border-2 border-gray-300 rounded-lg"
                            >
                                <option value="Loamy">Loamy</option>
                                <option value="Sandy">Sandy</option>
                                <option value="Clay">Clay</option>
                                <option value="Red">Red</option>
                                <option value="Black">Black</option>
                            </select>
                        </div>

                        <div>
                            <label className="block font-semibold mb-1">{t('temperature')}</label>
                            <input
                                type="number"
                                value={formData.temperature}
                                onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
                                className="w-full p-2 border-2 border-gray-300 rounded-lg"
                            />
                        </div>

                        <div>
                            <label className="block font-semibold mb-1">{t('humidity')}</label>
                            <input
                                type="number"
                                value={formData.humidity}
                                onChange={(e) => setFormData({ ...formData, humidity: e.target.value })}
                                className="w-full p-2 border-2 border-gray-300 rounded-lg"
                            />
                        </div>

                        <div>
                            <label className="block font-semibold mb-1">{t('rainfall')}</label>
                            <input
                                type="number"
                                value={formData.rainfall}
                                onChange={(e) => setFormData({ ...formData, rainfall: e.target.value })}
                                className="w-full p-2 border-2 border-gray-300 rounded-lg"
                            />
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                            <div>
                                <label className="block font-semibold mb-1">N</label>
                                <input
                                    type="number"
                                    value={formData.n}
                                    onChange={(e) => setFormData({ ...formData, n: e.target.value })}
                                    className="w-full p-2 border-2 border-gray-300 rounded-lg"
                                />
                            </div>
                            <div>
                                <label className="block font-semibold mb-1">P</label>
                                <input
                                    type="number"
                                    value={formData.p}
                                    onChange={(e) => setFormData({ ...formData, p: e.target.value })}
                                    className="w-full p-2 border-2 border-gray-300 rounded-lg"
                                />
                            </div>
                            <div>
                                <label className="block font-semibold mb-1">K</label>
                                <input
                                    type="number"
                                    value={formData.k}
                                    onChange={(e) => setFormData({ ...formData, k: e.target.value })}
                                    className="w-full p-2 border-2 border-gray-300 rounded-lg"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block font-semibold mb-1">{t('ph')}</label>
                            <input
                                type="number"
                                step="0.1"
                                value={formData.ph}
                                onChange={(e) => setFormData({ ...formData, ph: e.target.value })}
                                className="w-full p-2 border-2 border-gray-300 rounded-lg"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-green-600 text-white py-3 rounded-lg text-lg font-bold hover:bg-green-700 disabled:bg-gray-400"
                        >
                            {loading ? 'Processing...' : t('getRecommendation')}
                        </button>
                    </form>
                </div>

                {/* Results */}
                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold mb-4">Recommendation</h2>
                    {result ? (
                        <div className="space-y-4">
                            {result.offline && (
                                <div className="bg-yellow-100 p-3 rounded-lg">
                                    📴 Saved offline - will sync when online
                                </div>
                            )}

                            <div className="bg-green-50 p-4 rounded-lg">
                                <h3 className="font-bold text-lg mb-2">{t('recommendedCrop')}</h3>
                                <p className="text-3xl font-bold text-green-700">{result.recommended_crop}</p>
                            </div>

                            <div className="bg-blue-50 p-4 rounded-lg">
                                <h3 className="font-bold text-lg mb-2">{t('riskLevel')}</h3>
                                <p className={`text-2xl font-bold ${result.risk_level === 'Low' ? 'text-green-600' :
                                        result.risk_level === 'Medium' ? 'text-yellow-600' :
                                            'text-red-600'
                                    }`}>
                                    {result.risk_level}
                                </p>
                            </div>

                            <div className="bg-yellow-50 p-4 rounded-lg">
                                <h3 className="font-bold text-lg mb-2">{t('tips')}</h3>
                                <p className="text-gray-700">{result.tips}</p>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center text-gray-500 py-12">
                            <div className="text-6xl mb-4">🌾</div>
                            <p>Enter parameters and click Get Recommendation</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default CropRecommendation;
