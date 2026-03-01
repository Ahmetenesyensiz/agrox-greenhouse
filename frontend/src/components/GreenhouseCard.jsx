import React from 'react';

const GreenhouseCard = ({ greenhouse, onDelete, onView }) => {
  return (
    <div className="bg-[#0f2137] rounded-lg p-6 border border-gray-800 hover:border-[#22c55e] transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-white mb-1">{greenhouse.name}</h3>
          <p className="text-gray-400 text-sm">📍 {greenhouse.location || 'Konum belirtilmemiş'}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          greenhouse.status === 'active' 
            ? 'bg-[#22c55e] text-white' 
            : 'bg-gray-600 text-white'
        }`}>
          {greenhouse.status === 'active' ? 'Aktif' : 'Pasif'}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Ürün Tipi:</span>
          <span className="text-white font-medium">{greenhouse.crop_type || '-'}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Alan:</span>
          <span className="text-white font-medium">{greenhouse.area_m2 ? `${greenhouse.area_m2} m²` : '-'}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onView(greenhouse)}
          className="flex-1 px-4 py-2 bg-[#22c55e] hover:bg-[#10b981] text-white rounded-lg transition-colors text-sm font-medium"
        >
          Detay
        </button>
        <button
          onClick={() => onDelete(greenhouse.id)}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors text-sm font-medium"
        >
          Sil
        </button>
      </div>
    </div>
  );
};

export default GreenhouseCard;
