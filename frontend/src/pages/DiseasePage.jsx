import React, { useState, useEffect } from 'react';
import DiseaseResultCard from '../components/DiseaseResultCard';
import { greenhouseService } from '../services/greenhouseService';
import { diseaseService } from '../services/diseaseService';

const DiseasePage = () => {
  const [greenhouses, setGreenhouses] = useState([]);
  const [selectedGreenhouse, setSelectedGreenhouse] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [greenhousesData, historyData] = await Promise.all([
        greenhouseService.getAll(),
        diseaseService.getHistory(),
      ]);
      setGreenhouses(greenhousesData);
      setHistory(historyData);
      if (greenhousesData.length > 0) {
        setSelectedGreenhouse(greenhousesData[0].id);
      }
    } catch (error) {
      console.error('Load data error:', error);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile || !selectedGreenhouse) {
      alert('Lütfen sera seçin ve resim yükleyin');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('image', selectedFile);
      formData.append('greenhouse_id', selectedGreenhouse);

      const data = await diseaseService.detect(formData);
      setResult(data);
      loadData();
    } catch (error) {
      console.error('Analyze error:', error);
      alert('Analiz sırasında hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoTest = async () => {
    setLoading(true);
    try {
      const data = await diseaseService.demoTest();
      setResult(data);
    } catch (error) {
      console.error('Demo test error:', error);
      alert('Demo test sırasında hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Hastalık Tespiti</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-[#0f2137] rounded-lg p-6 border border-gray-800">
          <h2 className="text-xl font-bold text-white mb-4">Resim Yükle</h2>

          <div className="mb-4">
            <label className="block text-gray-300 mb-2 text-sm font-medium">Sera Seçin</label>
            <select
              value={selectedGreenhouse}
              onChange={(e) => setSelectedGreenhouse(e.target.value)}
              className="w-full px-4 py-3 bg-[#0a1628] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#22c55e]"
            >
              {greenhouses.map((greenhouse) => (
                <option key={greenhouse.id} value={greenhouse.id}>
                  {greenhouse.name}
                </option>
              ))}
            </select>
          </div>

          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive ? 'border-[#22c55e] bg-[#22c55e]/10' : 'border-gray-700'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            {selectedFile ? (
              <div>
                <p className="text-white mb-2">✅ {selectedFile.name}</p>
                <button
                  onClick={() => setSelectedFile(null)}
                  className="text-red-500 text-sm hover:underline"
                >
                  Kaldır
                </button>
              </div>
            ) : (
              <div>
                <p className="text-gray-400 mb-4">
                  📸 Yaprak fotoğrafı yükle veya demo testi yap
                </p>
                <input
                  type="file"
                  id="file-upload"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label
                  htmlFor="file-upload"
                  className="inline-block px-6 py-3 bg-[#22c55e] hover:bg-[#10b981] text-white rounded-lg font-medium cursor-pointer transition-colors"
                >
                  Dosya Seç
                </label>
              </div>
            )}
          </div>

          <div className="flex gap-3 mt-4">
            <button
              onClick={handleAnalyze}
              disabled={loading || !selectedFile}
              className="flex-1 px-6 py-3 bg-[#22c55e] hover:bg-[#10b981] text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Analiz ediliyor...' : '🔬 Analiz Et'}
            </button>
            <button
              onClick={handleDemoTest}
              disabled={loading}
              className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Test ediliyor...' : '🎲 Demo Test'}
            </button>
          </div>
        </div>

        <DiseaseResultCard result={result} />
      </div>

      <div className="bg-[#0f2137] rounded-lg p-6 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-4">Tespit Geçmişi</h2>
        {history.length === 0 ? (
          <p className="text-gray-400 text-center py-8">Henüz tespit geçmişi yok</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left text-gray-400 py-3 px-4">Sera</th>
                  <th className="text-left text-gray-400 py-3 px-4">Hastalık</th>
                  <th className="text-left text-gray-400 py-3 px-4">Güven</th>
                  <th className="text-left text-gray-400 py-3 px-4">Şiddet</th>
                  <th className="text-left text-gray-400 py-3 px-4">Tarih</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item) => (
                  <tr key={item.id} className="border-b border-gray-800 hover:bg-[#0a1628]">
                    <td className="py-3 px-4 text-white">{item.greenhouse_name}</td>
                    <td className="py-3 px-4 text-white">{item.disease_name}</td>
                    <td className="py-3 px-4 text-white">{(item.confidence * 100).toFixed(1)}%</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs ${
                        item.severity === 'none' ? 'bg-[#22c55e]' :
                        item.severity === 'low' ? 'bg-yellow-500' :
                        item.severity === 'medium' ? 'bg-orange-500' :
                        'bg-red-500'
                      } text-white`}>
                        {item.severity}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-400 text-sm">
                      {new Date(item.detected_at).toLocaleString('tr-TR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiseasePage;
