import React from 'react';

const StatCard = ({ title, value, icon, color = 'green' }) => {
  const colorClasses = {
    green: 'text-[#22c55e]',
    blue: 'text-blue-500',
    orange: 'text-orange-500',
    purple: 'text-purple-500',
  };

  return (
    <div className="bg-[#0f2137] rounded-lg p-6 border border-gray-800">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm mb-1">{title}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
        </div>
        <div className={`text-4xl ${colorClasses[color]}`}>{icon}</div>
      </div>
    </div>
  );
};

export default StatCard;
