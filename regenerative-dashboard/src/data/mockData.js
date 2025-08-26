export const generateSoilHealthData = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    return months.map((month, index) => ({
      month,
      organicMatter: Math.round((2.5 + Math.sin(index * 0.5) * 0.8 + Math.random() * 0.4) * 10) / 10,
      pH: Math.round((6.2 + Math.cos(index * 0.3) * 0.6 + Math.random() * 0.3) * 10) / 10,
      nitrogen: Math.round((15 + Math.sin(index * 0.4) * 3 + Math.random() * 2) * 10) / 10,
      carbonSequestration: Math.round((1.2 + Math.sin(index * 0.3) * 0.3 + Math.random() * 0.2) * 100) / 100,
      biodiversityIndex: Math.round((0.65 + Math.sin(index * 0.4) * 0.15 + Math.random() * 0.1) * 100) / 100,
      waterRetention: Math.round((35 + Math.cos(index * 0.5) * 8 + Math.random() * 5) * 10) / 10
    }));
  };
  
  export const generateRegionalData = () => {
    return [
      { name: 'Costa Rica', farms: 1245, area: 15600, co2Sequestered: 2340, biodiversity: 0.78 },
      { name: 'Guatemala', farms: 2180, area: 28900, co2Sequestered: 4250, biodiversity: 0.72 },
      { name: 'Colombia', farms: 3450, area: 45200, co2Sequestered: 6780, biodiversity: 0.85 },
      { name: 'Peru', farms: 1890, area: 22100, co2Sequestered: 3340, biodiversity: 0.69 },
      { name: 'Ecuador', farms: 980, area: 12800, co2Sequestered: 1920, biodiversity: 0.74 }
    ];
  };