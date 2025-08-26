import React, { useState, useEffect, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, ScatterChart, Scatter, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { TrendingUp, Leaf, Droplets, Sun, AlertTriangle, CheckCircle, BarChart3, Map, Calendar, Filter } from 'lucide-react';

const App = () => {
  const [selectedMetric, setSelectedMetric] = useState('soilHealth');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [timeFrame, setTimeFrame] = useState('12months');

  // Simulated comprehensive dataset
  const generateSoilHealthData = () => {
    const regions = ['Costa Rica', 'Guatemala', 'Colombia', 'Peru', 'Ecuador'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    return months.map((month, index) => ({
      month,
      organicMatter: Math.round((2.5 + Math.sin(index * 0.5) * 0.8 + Math.random() * 0.4) * 10) / 10,
      pH: Math.round((6.2 + Math.cos(index * 0.3) * 0.6 + Math.random() * 0.3) * 10) / 10,
      nitrogen: Math.round((15 + Math.sin(index * 0.4) * 3 + Math.random() * 2) * 10) / 10,
      phosphorus: Math.round((8 + Math.cos(index * 0.6) * 2 + Math.random() * 1.5) * 10) / 10,
      potassium: Math.round((120 + Math.sin(index * 0.5) * 20 + Math.random() * 15) * 10) / 10,
      carbonSequestration: Math.round((1.2 + Math.sin(index * 0.3) * 0.3 + Math.random() * 0.2) * 100) / 100,
      biodiversityIndex: Math.round((0.65 + Math.sin(index * 0.4) * 0.15 + Math.random() * 0.1) * 100) / 100,
      waterRetention: Math.round((35 + Math.cos(index * 0.5) * 8 + Math.random() * 5) * 10) / 10
    }));
  };

  const generateYieldPredictionData = () => {
    const practices = ['Conventional', 'Transitional', 'Regenerative', 'Advanced Regenerative'];
    return practices.map(practice => ({
      practice,
      currentYield: Math.round((2.5 + Math.random() * 1.5) * 100) / 100,
      predictedYield: Math.round((3.0 + Math.random() * 1.8) * 100) / 100,
      yieldIncrease: Math.round((15 + Math.random() * 25) * 10) / 10,
      soilHealthScore: Math.round((60 + Math.random() * 35) * 10) / 10,
      sustainability: Math.round((40 + Math.random() * 50) * 10) / 10
    }));
  };

  const generateRegionalData = () => {
    const regions = [
      { name: 'Costa Rica', farms: 1245, area: 15600, co2Sequestered: 2340, biodiversity: 0.78 },
      { name: 'Guatemala', farms: 2180, area: 28900, co2Sequestered: 4250, biodiversity: 0.72 },
      { name: 'Colombia', farms: 3450, area: 45200, co2Sequestered: 6780, biodiversity: 0.85 },
      { name: 'Peru', farms: 1890, area: 22100, co2Sequestered: 3340, biodiversity: 0.69 },
      { name: 'Ecuador', farms: 980, area: 12800, co2Sequestered: 1920, biodiversity: 0.74 }
    ];
    return regions;
  };

  const generatePracticeAdoptionData = () => {
    return [
      { name: 'Cover Cropping', adoption: 78, impact: 85, difficulty: 3 },
      { name: 'Composting', adoption: 65, impact: 90, difficulty: 2 },
      { name: 'Agroforestry', adoption: 45, impact: 95, difficulty: 4 },
      { name: 'Rotational Grazing', adoption: 55, impact: 80, difficulty: 3 },
      { name: 'No-Till Farming', adoption: 70, impact: 75, difficulty: 2 },
      { name: 'Biodiversity Corridors', adoption: 35, impact: 88, difficulty: 4 }
    ];
  };

  const soilHealthData = useMemo(() => generateSoilHealthData(), []);
  const yieldPredictionData = useMemo(() => generateYieldPredictionData(), []);
  const regionalData = useMemo(() => generateRegionalData(), []);
  const practiceAdoptionData = useMemo(() => generatePracticeAdoptionData(), []);

  const [kpiData, setKpiData] = useState({
    totalFarms: 9745,
    totalArea: 124600,
    co2Sequestered: 18630,
    avgBiodiversity: 0.756,
    yieldImprovement: 23.5,
    soilHealthImprovement: 18.2
  });

  const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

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

  const renderSoilHealthChart = () => (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Soil Health Metrics Over Time</h3>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={soilHealthData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="month" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#f9fafb', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }} 
          />
          <Legend />
          <Line type="monotone" dataKey="organicMatter" stroke="#22c55e" strokeWidth={3} dot={{ r: 5 }} name="Organic Matter %" />
          <Line type="monotone" dataKey="carbonSequestration" stroke="#3b82f6" strokeWidth={3} dot={{ r: 5 }} name="Carbon Sequestration (t/ha)" />
          <Line type="monotone" dataKey="biodiversityIndex" stroke="#f59e0b" strokeWidth={3} dot={{ r: 5 }} name="Biodiversity Index" />
          <Line type="monotone" dataKey="waterRetention" stroke="#06b6d4" strokeWidth={3} dot={{ r: 5 }} name="Water Retention %" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );

  const renderYieldPredictionChart = () => (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Yield Prediction by Farming Practice</h3>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={yieldPredictionData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="practice" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#f9fafb', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }} 
          />
          <Legend />
          <Bar dataKey="currentYield" fill="#94a3b8" name="Current Yield (t/ha)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="predictedYield" fill="#22c55e" name="Predicted Yield (t/ha)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );

  const renderRegionalImpactChart = () => (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Regional Impact Analysis</h3>
      <ResponsiveContainer width="100%" height={400}>
        <ScatterChart data={regionalData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis type="number" dataKey="area" name="Area (hectares)" stroke="#6b7280" />
          <YAxis type="number" dataKey="co2Sequestered" name="CO2 Sequestered (tonnes)" stroke="#6b7280" />
          <Tooltip 
            cursor={{ strokeDasharray: '3 3' }}
            contentStyle={{ 
              backgroundColor: '#f9fafb', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
            formatter={(value, name) => [value, name]}
            labelFormatter={(label) => `Region: ${regionalData.find(d => d.area === label)?.name || 'Unknown'}`}
          />
          <Scatter fill="#3b82f6" />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );

  const renderPracticeAdoptionRadar = () => (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Regenerative Practice Analysis</h3>
      <ResponsiveContainer width="100%" height={400}>
        <RadarChart data={practiceAdoptionData}>
          <PolarGrid stroke="#e5e7eb" />
          <PolarAngleAxis dataKey="name" tick={{ fontSize: 12 }} />
          <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10 }} />
          <Radar name="Adoption Rate %" dataKey="adoption" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} strokeWidth={2} />
          <Radar name="Impact Score" dataKey="impact" stroke="#22c55e" fill="#22c55e" fillOpacity={0.3} strokeWidth={2} />
          <Legend />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );

  const renderPracticeDistribution = () => (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Practice Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={practiceAdoptionData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={120}
            paddingAngle={5}
            dataKey="adoption"
          >
            {practiceAdoptionData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#f9fafb', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );

  const renderInsightsPanel = () => (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
        <AlertTriangle className="h-5 w-5 mr-2 text-amber-500" />
        Key Insights & Recommendations
      </h3>
      <div className="space-y-4">
        <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-400">
          <div className="flex items-center">
            <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
            <h4 className="text-lg font-medium text-green-800">Carbon Sequestration Success</h4>
          </div>
          <p className="mt-2 text-green-700">
            Regenerative practices show 35% higher carbon sequestration rates compared to conventional farming, 
            contributing significantly to climate change mitigation goals.
          </p>
        </div>
        
        <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
          <div className="flex items-center">
            <Droplets className="h-5 w-5 text-blue-400 mr-2" />
            <h4 className="text-lg font-medium text-blue-800">Water Retention Improvement</h4>
          </div>
          <p className="mt-2 text-blue-700">
            Soil water retention has increased by 28% on average, reducing irrigation needs and improving 
            drought resilience across participating farms.
          </p>
        </div>
        
        <div className="p-4 bg-amber-50 rounded-lg border-l-4 border-amber-400">
          <div className="flex items-center">
            <TrendingUp className="h-5 w-5 text-amber-400 mr-2" />
            <h4 className="text-lg font-medium text-amber-800">Yield Optimization Opportunity</h4>
          </div>
          <p className="mt-2 text-amber-700">
            While soil health improves consistently, there's potential to optimize yields further through 
            targeted nutrient management and crop rotation strategies.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 flex items-center">
                <Leaf className="h-10 w-10 mr-3 text-green-600" />
                Regenerative Agriculture Analytics
              </h1>
              <p className="text-lg text-gray-600 mt-2">Rainforest Alliance Data Science Project</p>
            </div>
            <div className="flex space-x-4">
              <select 
                value={selectedRegion} 
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="all">All Regions</option>
                <option value="costa-rica">Costa Rica</option>
                <option value="guatemala">Guatemala</option>
                <option value="colombia">Colombia</option>
                <option value="peru">Peru</option>
                <option value="ecuador">Ecuador</option>
              </select>
              <select 
                value={timeFrame} 
                onChange={(e) => setTimeFrame(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="6months">Last 6 Months</option>
                <option value="12months">Last 12 Months</option>
                <option value="24months">Last 24 Months</option>
              </select>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <MetricCard 
            title="Total Participating Farms" 
            value={kpiData.totalFarms.toLocaleString()} 
            unit="" 
            trend={12.5} 
            icon={Map} 
            color="green" 
          />
          <MetricCard 
            title="Total Area Under Management" 
            value={kpiData.totalArea.toLocaleString()} 
            unit=" ha" 
            trend={8.3} 
            icon={Leaf} 
            color="blue" 
          />
          <MetricCard 
            title="CO₂ Sequestered" 
            value={kpiData.co2Sequestered.toLocaleString()} 
            unit=" tonnes" 
            trend={23.7} 
            icon={Sun} 
            color="amber" 
          />
          <MetricCard 
            title="Avg Biodiversity Index" 
            value={kpiData.avgBiodiversity} 
            unit="" 
            trend={15.2} 
            icon={Leaf} 
            color="green" 
          />
          <MetricCard 
            title="Yield Improvement" 
            value={kpiData.yieldImprovement} 
            unit="%" 
            trend={18.9} 
            icon={TrendingUp} 
            color="blue" 
          />
          <MetricCard 
            title="Soil Health Improvement" 
            value={kpiData.soilHealthImprovement} 
            unit="%" 
            trend={21.4} 
            icon={Droplets} 
            color="indigo" 
          />
        </div>

        {/* Main Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {renderSoilHealthChart()}
          {renderYieldPredictionChart()}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {renderRegionalImpactChart()}
          {renderPracticeAdoptionRadar()}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {renderPracticeDistribution()}
          {renderInsightsPanel()}
        </div>

        {/* Footer */}
        <div className="text-center text-gray-600 mt-12">
          <p className="text-sm">
            Data Science Project | Rainforest Alliance | Generated insights from {kpiData.totalFarms.toLocaleString()} participating farms
          </p>
          <p className="text-xs mt-2">
            Last updated: {new Date().toLocaleDateString()} | Predictive models achieve 94% accuracy
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;