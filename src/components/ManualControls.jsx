import { Fan, Droplet, Flame, CloudFog, CloudRain, SunMedium } from 'lucide-react';

export default function ManualControls({ controls, setControls }) {
  const toggleControl = (key) => {
    setControls(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="panel">
      <h2>Sera Kontrol Sistemleri</h2>
      <div className="controls-list">
        
        {/* Sıcaklık Kontrolleri */}
        <div style={{ marginTop: '1rem', borderBottom: '1px solid var(--panel-border)', paddingBottom: '0.5rem', color: 'var(--text-muted)' }}>
          <small>Sera Ortam Sıcaklığı</small>
        </div>
        
        <div className="control-item">
          <div className="control-label">
            <Flame size={20} className={controls.heater ? 'header-accent' : ''} />
            <span>Isıtıcı (Sıcaklığı Artırır)</span>
          </div>
          <label className="switch">
            <input type="checkbox" checked={controls.heater} onChange={() => toggleControl('heater')} />
            <span className="slider"></span>
          </label>
        </div>

        <div className="control-item">
          <div className="control-label">
            <Fan size={20} className={controls.fan ? 'header-accent' : ''} />
            <span>Egzoz Fanı (Sıcaklığı Düşürür)</span>
          </div>
          <label className="switch">
            <input type="checkbox" checked={controls.fan} onChange={() => toggleControl('fan')} />
            <span className="slider"></span>
          </label>
        </div>

        <div className="control-item">
          <div className="control-label">
            <SunMedium size={20} className={controls.shadenet ? 'header-accent' : ''} />
            <span>Gölge Perdesi (Güneşi Keser)</span>
          </div>
          <label className="switch">
            <input type="checkbox" checked={controls.shadenet} onChange={() => toggleControl('shadenet')} />
            <span className="slider"></span>
          </label>
        </div>

        {/* Nem Kontrolleri */}
        <div style={{ marginTop: '1rem', borderBottom: '1px solid var(--panel-border)', paddingBottom: '0.5rem', color: 'var(--text-muted)' }}>
          <small>Ortam Nemi</small>
        </div>

        <div className="control-item">
          <div className="control-label">
            <CloudFog size={20} className={controls.fogger ? 'header-accent' : ''} />
            <span>Sisleme Sistemi (Nemi Artırır)</span>
          </div>
          <label className="switch">
            <input type="checkbox" checked={controls.fogger} onChange={() => toggleControl('fogger')} />
            <span className="slider"></span>
          </label>
        </div>

        <div className="control-item">
          <div className="control-label">
            <CloudRain size={20} className={controls.ventilation ? 'header-accent' : ''} />
            <span>Havalandırma (Nemi Düşürür)</span>
          </div>
          <label className="switch">
            <input type="checkbox" checked={controls.ventilation} onChange={() => toggleControl('ventilation')} />
            <span className="slider"></span>
          </label>
        </div>

        {/* Toprak Nemi Kontrolleri */}
        <div style={{ marginTop: '1rem', borderBottom: '1px solid var(--panel-border)', paddingBottom: '0.5rem', color: 'var(--text-muted)' }}>
          <small>Toprak Nemi</small>
        </div>

        <div className="control-item">
          <div className="control-label">
            <Droplet size={20} className={controls.pump ? 'header-accent' : ''} />
            <span>Su Pompası / Damlama (Artırır)</span>
          </div>
          <label className="switch">
            <input type="checkbox" checked={controls.pump} onChange={() => toggleControl('pump')} />
            <span className="slider"></span>
          </label>
        </div>

      </div>
    </div>
  );
}
