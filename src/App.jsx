import { useState, useEffect } from 'react';
import Papa from 'papaparse';
import { Leaf, Thermometer, TestTube2 } from 'lucide-react';
import KPICards from './components/KPICards';
import Visualizers from './components/Visualizers';
import ManualControls from './components/ManualControls';
import AIAgronomist from './components/AIAgronomist';
import PlantSelector from './components/PlantSelector';
import Certificate from './components/Certificate';
import NutritionModule from './components/NutritionModule';
import { plants } from './data/plants';

export default function App() {
  const [activeTab, setActiveTab] = useState('climate'); // 'climate' or 'nutrition'
  const [csvUrl, setCsvUrl] = useState('');
  const [apiKey, setApiKey] = useState('');
  
  const [baseData, setBaseData] = useState(null);
  const [sensorData, setSensorData] = useState(null);
  const [controls, setControls] = useState({ 
    fan: false, heater: false, shadenet: false, 
    fogger: false, ventilation: false, pump: false 
  });
  const [lastUpdated, setLastUpdated] = useState('');
  
  // İklim Sertifika ve Hedef Yönetimi
  const [selectedPlantId, setSelectedPlantId] = useState('');
  const [score, setScore] = useState(0);
  const [hasPassed, setHasPassed] = useState(false);
  const [showResults, setShowResults] = useState(false);

  // 1. Veri Çekme Efekti (Sadece Google Sheets modunda geçerlidir)
  useEffect(() => {
    // Eğer bir bitki seçiliyse, Google Sheets okumasını durdur (Oyun Modu aktif)
    if (selectedPlantId || !csvUrl) return;

    let processUrl = csvUrl;
    if (processUrl.includes('/edit?')) {
      processUrl = processUrl.replace(/\/edit\?.*$/, '/export?format=csv');
    }

    const fetchData = () => {
      Papa.parse(processUrl, {
        download: true,
        header: true,
        dynamicTyping: true,
        complete: (results) => {
          if (results.data && results.data.length > 0) {
            const latest = results.data[0];
            const parsedData = {
              temperature: latest.Temp || latest.Sıcaklık || latest.Temperature || 25,
              humidity: latest.Humidity || latest.Nem || 60,
              soilMoisture: latest.Soil_Moisture || latest.Toprak_Nemi || 45
            };
            setBaseData(parsedData);
            setSensorData(prev => prev ? prev : parsedData);
            setLastUpdated(new Date().toLocaleTimeString('tr-TR'));
          }
        },
        error: (error) => {
          console.error("CSV okuma hatası:", error);
        }
      });
    };

    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, [csvUrl, selectedPlantId]);

  // 2. Simülasyon Efekti (Fiziksel Değişimler)
  useEffect(() => {
    const interval = setInterval(() => {
      setSensorData(prev => {
        let current = prev || baseData || { temperature: 24, humidity: 60, soilMoisture: 45 };
        let newTemp = current.temperature;
        let newHum = current.humidity;
        let newSoil = current.soilMoisture;
        const targetBase = baseData || { temperature: 24, humidity: 60, soilMoisture: 45 };

        let tempDelta = 0;
        if (controls.heater) tempDelta += 0.8;
        if (controls.fan) tempDelta -= 0.5;
        if (controls.shadenet) tempDelta -= 0.3;
        
        if (tempDelta !== 0) {
          newTemp += tempDelta;
        } else if (!selectedPlantId) {
          if (newTemp < targetBase.temperature) newTemp += 0.5;
          if (newTemp > targetBase.temperature) newTemp -= 0.5;
        }

        let humDelta = 0;
        if (controls.fogger) humDelta += 1.5;
        if (controls.ventilation) humDelta -= 1.0;
        
        if (humDelta !== 0) {
          newHum += humDelta;
        } else if (!selectedPlantId) {
          if (newHum < targetBase.humidity) newHum += 0.5;
          if (newHum > targetBase.humidity) newHum -= 0.5;
        }

        if (controls.pump) {
          if (newSoil < 95) newSoil += 1.0;
        } else if (!selectedPlantId) {
          if (newSoil > targetBase.soilMoisture) newSoil -= 0.5;
          if (newSoil < targetBase.soilMoisture) newSoil += 0.5;
        }

        newTemp = Math.max(0, Math.min(60, Math.round(newTemp * 10) / 10));
        newHum = Math.max(0, Math.min(100, Math.round(newHum * 10) / 10));
        newSoil = Math.max(0, Math.min(100, Math.round(newSoil * 10) / 10));

        if (newTemp === current.temperature && newHum === current.humidity && newSoil === current.soilMoisture) return current;

        return { temperature: newTemp, humidity: newHum, soilMoisture: newSoil };
      });
    }, 1000); 

    return () => clearInterval(interval);
  }, [controls, baseData, selectedPlantId]);

  const generateRandomSensorData = () => {
    return {
      temperature: Math.round((Math.random() * 20 + 15) * 10) / 10,
      humidity: Math.round((Math.random() * 60 + 30) * 10) / 10,
      soilMoisture: Math.round((Math.random() * 60 + 20) * 10) / 10
    };
  };

  const handlePlantSelect = (id) => {
    setSelectedPlantId(id);
    setHasPassed(false);
    setShowResults(false);
    setScore(0);
    setControls({ fan: false, heater: false, shadenet: false, fogger: false, ventilation: false, pump: false });
    setSensorData(generateRandomSensorData());
    setLastUpdated('');
  };

  const handleGrowCrop = () => {
    if (!selectedPlantId || !sensorData) return;

    const plant = plants.find(p => p.id === selectedPlantId);
    if (!plant) return;

    const calculateSubScore = (val, [min, max], penaltyMultiplier) => {
      if (val >= min && val <= max) return 100;
      const distance = val < min ? (min - val) : (val - max);
      const penalty = distance * penaltyMultiplier;
      return Math.max(0, 100 - penalty);
    };

    const tempScore = calculateSubScore(sensorData.temperature, plant.idealTemp, 10);
    const humScore = calculateSubScore(sensorData.humidity, plant.idealHum, 3);
    const soilScore = calculateSubScore(sensorData.soilMoisture, plant.idealSoil, 3);

    const average = (tempScore + humScore + soilScore) / 3;
    setScore(average);
    setHasPassed(average >= 70);
    setShowResults(true);
  };

  const defaultData = { temperature: 24, humidity: 60, soilMoisture: 45 };

  return (
    <div className="dashboard-container">
      <header className="header" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
          <h1>
            <Leaf className="header-accent" size={32} />
            Akıllı Sera Dijital İkiz Panosu
          </h1>
          {lastUpdated && activeTab === 'climate' && (
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
              <span className="status-indicator"></span>
              Son Güncelleme: {lastUpdated}
            </div>
          )}
        </div>
        
        {/* Sekmeler */}
        <div style={{ display: 'flex', gap: '1rem', width: '100%', borderBottom: '1px solid var(--panel-border)' }}>
          <button 
            style={{ 
              background: 'transparent', border: 'none', color: activeTab === 'climate' ? 'var(--accent-color)' : 'var(--text-muted)',
              borderBottom: activeTab === 'climate' ? '2px solid var(--accent-color)' : '2px solid transparent',
              padding: '0.5rem 1rem', fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem',
              fontWeight: activeTab === 'climate' ? 'bold' : 'normal', transition: 'all 0.3s'
            }}
            onClick={() => setActiveTab('climate')}
          >
            <Thermometer size={20} /> İklimlendirme Modülü
          </button>
          <button 
            style={{ 
              background: 'transparent', border: 'none', color: activeTab === 'nutrition' ? 'var(--accent-color)' : 'var(--text-muted)',
              borderBottom: activeTab === 'nutrition' ? '2px solid var(--accent-color)' : '2px solid transparent',
              padding: '0.5rem 1rem', fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem',
              fontWeight: activeTab === 'nutrition' ? 'bold' : 'normal', transition: 'all 0.3s'
            }}
            onClick={() => setActiveTab('nutrition')}
          >
            <TestTube2 size={20} /> Bitki Besleme (Fertigasyon)
          </button>
        </div>
      </header>

      {/* Ortak Bitki Seçici */}
      <PlantSelector selectedPlantId={selectedPlantId} onSelectPlant={handlePlantSelect} />

      {activeTab === 'climate' ? (
        <>
          <div className="panel setup-container">
            <div className="input-group">
              <label htmlFor="csvUrl">Google Sheets Yayınlanmış CSV URL'si (Sadece Veri Okuma Modu İçin)</label>
              <input 
                type="text" id="csvUrl" placeholder="https://docs.google.com/spreadsheets/.../pub?output=csv" 
                value={csvUrl} onChange={(e) => setCsvUrl(e.target.value)} disabled={!!selectedPlantId}
              />
            </div>
            <div className="input-group">
              <label htmlFor="apiKey">OpenAI API Anahtarı (Yapay Zeka Analizi İçin)</label>
              <input 
                type="password" id="apiKey" placeholder="sk-..." 
                value={apiKey} onChange={(e) => setApiKey(e.target.value)}
              />
            </div>
          </div>

          <KPICards data={sensorData || defaultData} />

          <div className="main-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {selectedPlantId && (
                <Certificate 
                  score={score} plantId={selectedPlantId} 
                  passed={hasPassed} showResults={showResults} onGrow={handleGrowCrop}
                />
              )}
              <Visualizers data={sensorData || defaultData} />
              <AIAgronomist data={sensorData || defaultData} controls={controls} apiKey={apiKey} />
            </div>
            <div>
              <ManualControls controls={controls} setControls={setControls} />
            </div>
          </div>
        </>
      ) : (
        <NutritionModule selectedPlantId={selectedPlantId} />
      )}
    </div>
  );
}
