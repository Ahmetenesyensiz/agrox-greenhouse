import React from 'react';

const SensorCard = ({ title, value, unit, icon, status = 'normal', min, max }) => {
  const statusColors = {
    normal: 'border-[#22c55e] bg-[#22c55e]/10',
    warning: 'border-orange-500 bg-orange-500/10',
    critical: 'border-red-500 bg-red-500/10',
  };

  const statusText = {
    normal: 'Normal',
    warning: 'Uyarı',
    critical: 'Kritik',
  };

  return (
    <div className={`bg-[#0f2137] rounded-lg p-6 border-2 ${statusColors[status]}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-300 font-medium">{title}</h3>
        <span className="text-3xl">{icon}</span>
      </div>
      
      <div className="mb-3">
        <p className="text-4xl font-bold text-white">
          {value}
          <span className="text-xl text-gray-400 ml-1">{unit}</span>
        </p>
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-400">
          Min: {min} | Max: {max}
        </span>
        <span className={`px-2 py-1 rounded text-xs font-medium ${
          status === 'normal' ? 'bg-[#22c55e] text-white' :
          status === 'warning' ? 'bg-orange-500 text-white' :
          'bg-red-500 text-white'
        }`}>
          {statusText[status]}
        </span>
      </div>
    </div>
  );
};

export default SensorCard;
