export default function Visualizers({ data }) {
  const temp = data?.temperature ?? 0;
  const soil = data?.soilMoisture ?? 0;

  // Gauge calculations (0-50 range)
  const maxTemp = 50;
  const radius = 65;
  const circumference = 2 * Math.PI * radius;
  // Limit temp to maxTemp for calculation
  const safeTemp = Math.min(Math.max(temp, 0), maxTemp);
  const tempPercentage = safeTemp / maxTemp;
  const dashoffset = circumference - tempPercentage * circumference;
  
  const isTempHigh = temp > 32;
  const isSoilLow = soil < 20;

  return (
    <div className="panel visualizers-container">
      {/* Temperature Gauge */}
      <div className="visualizer-item">
        <svg className="circular-gauge" viewBox="0 0 150 150">
          <circle
            className="gauge-bg"
            cx="75"
            cy="75"
            r={radius}
          />
          <circle
            className={`gauge-fill ${isTempHigh ? 'danger' : ''}`}
            cx="75"
            cy="75"
            r={radius}
            strokeDasharray={circumference}
            strokeDashoffset={dashoffset}
            transform="rotate(-90 75 75)"
          />
          <text x="75" y="75" className="gauge-text">
            {temp}°C
          </text>
        </svg>
        <span className="visualizer-label">Sıcaklık Göstergesi</span>
      </div>

      {/* Soil Moisture Progress Bar */}
      <div className="visualizer-item">
        <div className="progress-bar-container">
          <div 
            className={`progress-bar-fill ${isSoilLow ? 'warning' : ''}`}
            style={{ height: `${Math.min(Math.max(soil, 0), 100)}%` }}
          />
        </div>
        <span className="visualizer-label">Toprak Nemi Seviyesi</span>
      </div>
    </div>
  );
}
