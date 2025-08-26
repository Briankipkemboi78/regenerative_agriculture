import React from 'react';
import { TrendingUp } from 'lucide-react';

const MetricCard = ({ title, value, unit, trend, icon: Icon, color }) => (
  <div className={`bg-white p-6 rounded-xl shadow-lg border-l-4 border-${color}-500 hover:shadow-xl transition-all duration-300`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
        <p className="text-3xl font-bold text-gray-900">{value}{unit}</p>
        <div className={`flex items-center mt-2 text-sm ${trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          <TrendingUp className="h-4 w-4 mr-1" />
          <span>{trend >= 0 ? '+' : ''}{trend}% from last period</span>
        </div>
      </div>
      <Icon className={`h-12 w-12 text-${color}-500 opacity-80`} />
    </div>
  </div>
);

export default MetricCard;