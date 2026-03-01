import React, { useState, useEffect } from 'react';
import SensorCard from '../components/SensorCard';
import { greenhouseService } from '../services/greenhouseService';
import { sensorService } from '../services/sensorService';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const SensorsPage = () => {
  const [greenhouses, setGreenhouses] = useState([]);
  const [selectedGreenhouse, setSelectedGreenhouse] = useState('');
  const [readings, setReadings] = useState([]);
  const [latestReading, setLatestReading] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGreenhouses();
  }, []);

  useEffect(() => {
    if (selectedGreenhouse) {
      loadReadings();
    }
  }, [selectedGreenhouse]);

  const loadGreenhouses = async () => {
    try {
      const data = await greenhouseService.getAll();
      setGreenhouses(data);
      if (data.length > 0) {
        setSelectedGreenhouse(data[0].id);
      }
      setLoading(false);
    } catch (error) {
      console.error('Load greenhouses error:', error);
      setLoading(false);
    }
  };

  const loadReadings = async () => {
    try {
      const data = await sensorService.getByGreenhouse(selectedGreenhouse);
      setReadings(data);
      if (data.length > 0) {
        setLatestReading(data[0]);
      }
    } catch (error) {
      console.error('Load readings error:', error);
    }
  };

  const handleSimulate = async () => {
    try {
      await sensorService.simulate();
      loadReadings();
      alert('Simüle edilmiş veriler oluşturuldu!');
    } catch (error) {
      console.error('Simulate error:', error);
      alert('Simülasyon sırasında hata oluştu');
    }
  };

  const getSensorStatus = (value, type) => {
    switch (type) {
      case 'temperature':
        if (value >= 18 && value <= 28) return 'normal';
        if (value > 28 && value <= 32) return 'warning';
        return 'critical';
      case 'humidity':
        if (value >= 55 && value <= 75) return 'normal';
        if (value >= 40 && value < 55) return 'warning';
        return 'critical';
      case 'ph':
        if (value >= 5.5 && value <= 7.0) return 'normal';
        if (value > 7.0 && value <= 8.0) return 'warning';
        return 'critical';
      default:
        return 'normal';
    }
  };

  const chartData = readings.slice(0, 20).reverse().map((reading, index) => ({
    name: `#${index + 1}`,
    sıcaklık: reading.temperature,
    nem: reading.humidity,
    pH: reading.ph_level,
  }));

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-white text-xl">Yükleniyor...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Sensörler</h1>
        <button
          onClick={handleSimulate}
          className="px-6 py-3 bg-[#22c55e] hover:bg-[#10b981] text-white rounded-lg font-medium transition-colors"
        >
          🎲 Simüle Et
        </button>
      </div>

      <div className="mb-6">
        <label className="block text-gray-300 mb-2 text-sm font-medium">Sera Seçin</label>
        <select
          value={selectedGreenhouse}
          onChange={(e) => setSelectedGreenhouse(e.target.value)}
          className="w-full max-w-md px-4 py-3 bg-[#0f2137] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#22c55e]"
        >
          {greenhouses.map((greenhouse) => (
            <option key={greenhouse.id} value={greenhouse.id}>
              {greenhouse.name}
            </option>
          ))}
        </select>
      </div>

      {latestReading ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <SensorCard
              title="Sıcaklık"
              value={latestReading.temperature?.toFixed(1) || '-'}
              unit="°C"
              icon="🌡️"
              status={getSensorStatus(latestReading.temperature, 'temperature')}
              min="18"
              max="28"
            />
            <SensorCard
              title="Nem"
              value={latestReading.humidity?.toFixed(1) || '-'}
              unit="%"
              icon="💧"
              status={getSensorStatus(latestReading.humidity, 'humidity')}
              min="55"
              max="75"
            />
            <SensorCard
              title="pH Seviyesi"
              value={latestReading.ph_level?.toFixed(2) || '-'}
              unit=""
              icon="⚗️"
              status={getSensorStatus(latestReading.ph_level, 'ph')}
              min="5.5"
              max="7.0"
            />
            <SensorCard
              title="Su Seviyesi"
              value={latestReading.water_level?.toFixed(1) || '-'}
              unit="%"
              icon="💦"
              status="normal"
              min="60"
              max="95"
            />
            <SensorCard
              title="Işık Yoğunluğu"
              value={latestReading.light_intensity?.toFixed(0) || '-'}
              unit="lux"
              icon="☀️"
              status="normal"
              min="400"
              max="800"
            />
            <SensorCard
              title="CO2 Seviyesi"
              value={latestReading.co2_level?.toFixed(0) || '-'}
              unit="ppm"
              icon="🌿"
              status="normal"
              min="350"
              max="600"
            />
          </div>

          <div className="bg-[#0f2137] rounded-lg p-6 border border-gray-800">
            <h2 className="text-xl font-bold text-white mb-4">Son 20 Okuma Grafiği</h2>
            {chartData.length === 0 ? (
              <p className="text-gray-400 text-center py-8">Grafik için veri yok</p>
            ) : (
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="name" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f2137', border: '1px solid #374151' }}
                    labelStyle={{ color: '#fff' }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="sıcaklık" stroke="#22c55e" strokeWidth={2} />
                  <Line type="monotone" dataKey="nem" stroke="#3b82f6" strokeWidth={2} />
                  <Line type="monotone" dataKey="pH" stroke="#f59e0b" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </>
      ) : (
        <div className="bg-[#0f2137] rounded-lg p-12 border border-gray-800 text-center">
          <p className="text-gray-400 text-lg">Bu sera için henüz sensör verisi yok</p>
          <button
            onClick={handleSimulate}
            className="mt-4 px-6 py-3 bg-[#22c55e] hover:bg-[#10b981] text-white rounded-lg font-medium transition-colors"
          >
            Simüle Edilmiş Veri Oluştur
          </button>
        </div>
      )}
    </div>
  );
};

export default SensorsPage;
