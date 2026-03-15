import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { registerFarmer } from '../utils/api';

function Register() {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        name: '',
        village: '',
        soil_type: 'Loamy',
        land_area: '',
        phone: ''
    });
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await registerFarmer(formData);
            setMessage('✅ Registration successful!');
            setFormData({ name: '', village: '', soil_type: 'Loamy', land_area: '', phone: '' });
        } catch (error) {
            setMessage('❌ Registration failed. Try again.');
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-2xl">
            <h1 className="text-4xl font-bold text-center mb-8 text-green-700">
                {t('register')}
            </h1>

            <div className="bg-white p-8 rounded-lg shadow-lg">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-lg font-semibold mb-2">
                            {t('farmerName')}
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full p-3 border-2 border-gray-300 rounded-lg text-lg"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-lg font-semibold mb-2">
                            {t('village')}
                        </label>
                        <input
                            type="text"
                            value={formData.village}
                            onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                            className="w-full p-3 border-2 border-gray-300 rounded-lg text-lg"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-lg font-semibold mb-2">
                            {t('soilType')}
                        </label>
                        <select
                            value={formData.soil_type}
                            onChange={(e) => setFormData({ ...formData, soil_type: e.target.value })}
                            className="w-full p-3 border-2 border-gray-300 rounded-lg text-lg"
                        >
                            <option value="Loamy">{t('loamy')}</option>
                            <option value="Sandy">{t('sandy')}</option>
                            <option value="Clay">{t('clay')}</option>
                            <option value="Red">{t('red')}</option>
                            <option value="Black">{t('black')}</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-lg font-semibold mb-2">
                            {t('landArea')}
                        </label>
                        <input
                            type="number"
                            step="0.1"
                            value={formData.land_area}
                            onChange={(e) => setFormData({ ...formData, land_area: e.target.value })}
                            className="w-full p-3 border-2 border-gray-300 rounded-lg text-lg"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-lg font-semibold mb-2">
                            {t('phone')}
                        </label>
                        <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full p-3 border-2 border-gray-300 rounded-lg text-lg"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-green-600 text-white py-4 rounded-lg text-xl font-bold hover:bg-green-700"
                    >
                        {t('submit')}
                    </button>
                </form>

                {message && (
                    <div className="mt-4 p-4 bg-blue-100 rounded-lg text-center text-lg">
                        {message}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Register;
