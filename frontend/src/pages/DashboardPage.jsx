import React, { useState, useEffect } from 'react';
import StatCard from '../components/StatCard';
import { greenhouseService } from '../services/greenhouseService';
import { sensorService } from '../services/sensorService';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const DashboardPage = () => {
  const [greenhouses, setGreenhouses] = useState([]);
  const [latestReadings, setLatestReadings] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    try {
      const [greenhousesData, readingsData] = await Promise.all([
        greenhouseService.getAll(),
        sensorService.getLatest(),
      ]);

      setGreenhouses(greenhousesData);
      setLatestReadings(readingsData);

      const chartDataFormatted = readingsData.slice(0, 10).reverse().map((reading, index) => ({
        name: `#${index + 1}`,
        sıcaklık: reading.temperature,
        nem: reading.humidity,
      }));
      setChartData(chartDataFormatted);

      setLoading(false);
    } catch (error) {
      console.error('Load data error:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-white text-xl">Yükleniyor...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Toplam Sera Sayısı" value={greenhouses.length} icon="🏠" color="green" />
        <StatCard title="Aktif Sensör Okuma" value={latestReadings.length} icon="📡" color="blue" />
        <StatCard title="Bugünkü Hastalık Tespiti" value="0" icon="🔬" color="orange" />
        <StatCard title="Sistem Durumu" value="Online" icon="✅" color="purple" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#0f2137] rounded-lg p-6 border border-gray-800">
          <h2 className="text-xl font-bold text-white mb-4">Son Sensör Okumaları</h2>
          <div className="space-y-3">
            {latestReadings.length === 0 ? (
              <p className="text-gray-400 text-center py-8">Henüz sensör verisi yok</p>
            ) : (
              latestReadings.map((reading) => (
                <div key={reading.id} className="bg-[#0a1628] rounded-lg p-4 border border-gray-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-medium">{reading.greenhouse_name}</span>
                    <span className="text-gray-400 text-sm">
                      {new Date(reading.recorded_at).toLocaleTimeString('tr-TR')}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div>
                      <span className="text-gray-400">Sıcaklık:</span>
                      <span className="text-white ml-1">{reading.temperature}°C</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Nem:</span>
                      <span className="text-white ml-1">{reading.humidity}%</span>
                    </div>
                    <div>
                      <span className="text-gray-400">pH:</span>
                      <span className="text-white ml-1">{reading.ph_level}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-[#0f2137] rounded-lg p-6 border border-gray-800">
          <h2 className="text-xl font-bold text-white mb-4">Sıcaklık & Nem Grafiği</h2>
          {chartData.length === 0 ? (
            <p className="text-gray-400 text-center py-8">Grafik için veri yok</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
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
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
