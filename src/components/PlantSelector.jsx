import { plants } from '../data/plants';
import { Flower2 } from 'lucide-react';

export default function PlantSelector({ selectedPlantId, onSelectPlant }) {
  return (
    <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="control-label" style={{ fontSize: '1.2rem', color: 'var(--accent-color)' }}>
        <Flower2 size={24} />
        <span>Hedef Bitki Seçimi</span>
      </div>
      <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        Sera koşullarını aşağıdaki listeden seçeceğiniz bitkinin ideal yaşama değerlerine göre optimize edin. Sertifika alabilmek için geçme notu 70'tir.
      </p>
      <select 
        value={selectedPlantId} 
        onChange={(e) => onSelectPlant(e.target.value)}
        style={{
          padding: '0.75rem',
          borderRadius: '8px',
          backgroundColor: 'var(--bg-color)',
          color: 'var(--text-main)',
          border: '1px solid var(--panel-border)',
          fontFamily: 'inherit',
          fontSize: '1rem',
          outline: 'none',
          cursor: 'pointer'
        }}
      >
        <option value="" disabled>-- Bir Bitki Seçin --</option>
        {plants.map(plant => (
          <option key={plant.id} value={plant.id}>{plant.name}</option>
        ))}
      </select>
    </div>
  );
}
