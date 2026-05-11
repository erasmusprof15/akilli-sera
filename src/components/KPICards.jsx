import { Thermometer, Droplets, Sprout } from 'lucide-react';

export default function KPICards({ data }) {
  const temp = data?.temperature ?? '--';
  const hum = data?.humidity ?? '--';
  const soil = data?.soilMoisture ?? '--';

  return (
    <div className="kpi-grid">
      <div className="panel kpi-card">
        <div className="kpi-icon-wrapper">
          <Thermometer size={32} />
        </div>
        <div className="kpi-details">
          <span className="kpi-title">Sera Ortam Sıcaklığı</span>
          <span className="kpi-value">{temp} <span className="kpi-unit">°C</span></span>
        </div>
      </div>

      <div className="panel kpi-card">
        <div className="kpi-icon-wrapper">
          <Droplets size={32} />
        </div>
        <div className="kpi-details">
          <span className="kpi-title">Ortam Nemi</span>
          <span className="kpi-value">{hum} <span className="kpi-unit">%</span></span>
        </div>
      </div>

      <div className="panel kpi-card">
        <div className="kpi-icon-wrapper">
          <Sprout size={32} />
        </div>
        <div className="kpi-details">
          <span className="kpi-title">Toprak Nemi</span>
          <span className="kpi-value">{soil} <span className="kpi-unit">%</span></span>
        </div>
      </div>
    </div>
  );
}
