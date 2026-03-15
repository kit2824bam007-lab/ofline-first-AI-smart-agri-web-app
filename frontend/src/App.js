import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';
import CropRecommendation from './pages/CropRecommendation';
import Dashboard from './pages/Dashboard';
import Alerts from './pages/Alerts';
import { LanguageProvider } from './context/LanguageContext';
import { syncOfflineData } from './utils/offlineStorage';

function App() {
    const [isOnline, setIsOnline] = useState(navigator.onLine);

    useEffect(() => {
        const handleOnline = () => {
            setIsOnline(true);
            syncOfflineData();
        };
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    return (
        <LanguageProvider>
            <Router>
                <div className="min-h-screen bg-gray-50">
                    {/* Connection Status */}
                    <div className={`fixed top-0 left-0 right-0 z-50 py-1 text-center text-sm ${isOnline ? 'bg-green-500' : 'bg-red-500'
                        } text-white`}>
                        {isOnline ? '🟢 Online' : '🔴 Offline Mode'}
                    </div>

                    {/* Navigation */}
                    <nav className="bg-green-600 text-white shadow-lg mt-7">
                        <div className="container mx-auto px-4 py-4">
                            <div className="flex justify-between items-center">
                                <Link to="/" className="text-2xl font-bold">🌾 FarmerAI</Link>
                                <div className="space-x-4">
                                    <Link to="/" className="hover:underline">Home</Link>
                                    <Link to="/register" className="hover:underline">Register</Link>
                                    <Link to="/recommend" className="hover:underline">Crops</Link>
                                    <Link to="/dashboard" className="hover:underline">Dashboard</Link>
                                    <Link to="/alerts" className="hover:underline">Alerts</Link>
                                </div>
                            </div>
                        </div>
                    </nav>

                    {/* Routes */}
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/recommend" element={<CropRecommendation />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/alerts" element={<Alerts />} />
                    </Routes>
                </div>
            </Router>
        </LanguageProvider>
    );
}

export default App;
