import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

function Home() {
    const { t, language, toggleLanguage } = useLanguage();

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Language Toggle */}
            <div className="flex justify-end mb-4">
                <button
                    onClick={toggleLanguage}
                    className="bg-blue-500 text-white px-6 py-2 rounded-lg text-lg font-semibold hover:bg-blue-600"
                >
                    {language === 'en' ? 'தமிழ்' : 'English'}
                </button>
            </div>

            {/* Hero Section */}
            <div className="text-center mb-12">
                <h1 className="text-5xl font-bold text-green-700 mb-4">
                    {t('welcome')}
                </h1>
                <p className="text-2xl text-gray-600">
                    {t('subtitle')}
                </p>
            </div>

            {/* Feature Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <Link to="/register" className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
                    <div className="text-5xl mb-4">👨‍🌾</div>
                    <h3 className="text-xl font-bold mb-2">{t('register')}</h3>
                    <p className="text-gray-600">Register as a farmer</p>
                </Link>

                <Link to="/recommend" className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
                    <div className="text-5xl mb-4">🌾</div>
                    <h3 className="text-xl font-bold mb-2">{t('cropRecommendation')}</h3>
                    <p className="text-gray-600">Get AI crop suggestions</p>
                </Link>

                <Link to="/dashboard" className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
                    <div className="text-5xl mb-4">📊</div>
                    <h3 className="text-xl font-bold mb-2">{t('dashboard')}</h3>
                    <p className="text-gray-600">View your dashboard</p>
                </Link>

                <Link to="/alerts" className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
                    <div className="text-5xl mb-4">⚠️</div>
                    <h3 className="text-xl font-bold mb-2">{t('alerts')}</h3>
                    <p className="text-gray-600">Weather alerts</p>
                </Link>
            </div>

            {/* Features List */}
            <div className="bg-green-50 p-8 rounded-lg">
                <h2 className="text-3xl font-bold text-center mb-6">Key Features</h2>
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-start">
                        <span className="text-2xl mr-3">✅</span>
                        <div>
                            <h4 className="font-bold">Offline-First</h4>
                            <p className="text-gray-600">Works without internet</p>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <span className="text-2xl mr-3">🤖</span>
                        <div>
                            <h4 className="font-bold">AI-Powered</h4>
                            <p className="text-gray-600">Machine learning recommendations</p>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <span className="text-2xl mr-3">🌐</span>
                        <div>
                            <h4 className="font-bold">Bilingual</h4>
                            <p className="text-gray-600">Tamil & English support</p>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <span className="text-2xl mr-3">🌦️</span>
                        <div>
                            <h4 className="font-bold">Weather Alerts</h4>
                            <p className="text-gray-600">Real-time climate updates</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;
