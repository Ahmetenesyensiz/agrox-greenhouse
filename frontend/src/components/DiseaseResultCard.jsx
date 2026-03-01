import React from 'react';

const DiseaseResultCard = ({ result }) => {
  if (!result) {
    return (
      <div className="bg-[#0f2137] rounded-lg p-8 border border-gray-800 text-center">
        <p className="text-gray-400">Analiz sonucu burada görünecek</p>
      </div>
    );
  }

  const severityColors = {
    none: 'bg-[#22c55e]',
    low: 'bg-yellow-500',
    medium: 'bg-orange-500',
    high: 'bg-red-500',
  };

  const severityText = {
    none: 'Yok',
    low: 'Düşük',
    medium: 'Orta',
    high: 'Yüksek',
  };

  return (
    <div className="bg-[#0f2137] rounded-lg p-8 border border-gray-800">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-white mb-2">{result.disease_name}</h2>
        <p className="text-gray-400 text-sm">{result.analyzed_at}</p>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-400">Güven Skoru</span>
          <span className="text-white font-bold">{result.confidence_percent}</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-3">
          <div
            className="bg-[#22c55e] h-3 rounded-full transition-all"
            style={{ width: result.confidence_percent }}
          ></div>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between">
          <span className="text-gray-400">Şiddet Seviyesi</span>
          <span className={`px-4 py-2 rounded-full text-white font-medium ${severityColors[result.severity]}`}>
            {severityText[result.severity]}
          </span>
        </div>
      </div>

      <div className="bg-[#0a1628] rounded-lg p-4 border border-gray-800">
        <h3 className="text-[#22c55e] font-bold mb-2">💡 Öneri</h3>
        <p className="text-gray-300 text-sm leading-relaxed">{result.recommendation}</p>
      </div>

      {result.note && (
        <p className="text-gray-500 text-xs text-center mt-4">{result.note}</p>
      )}
    </div>
  );
};

export default DiseaseResultCard;
