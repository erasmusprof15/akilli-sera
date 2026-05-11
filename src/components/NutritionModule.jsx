import { useState, useRef } from 'react';
import { Leaf, Award, Download, CheckCircle, Target, XCircle, Sprout, TestTube2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { plants } from '../data/plants';

export default function NutritionModule({ selectedPlantId }) {
  const [stage, setStage] = useState('vejetatif');
  const [nutrients, setNutrients] = useState({ n: 0, p: 0, k: 0, ca: 0, mg: 0, fe: 0 });
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [hasPassed, setHasPassed] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  
  const certificateRef = useRef(null);
  
  const plant = plants.find(p => p.id === selectedPlantId);

  const handleSliderChange = (element, value) => {
    setNutrients(prev => ({ ...prev, [element]: parseInt(value) }));
  };

  const handleFertilize = () => {
    if (!plant) return;

    const ideal = plant.nutrition[stage];
    
    // Puan hesaplama
    const calculateSubScore = (val, [min, max], penaltyMultiplier) => {
      if (val >= min && val <= max) return 100;
      const distance = val < min ? (min - val) : (val - max);
      const penalty = distance * penaltyMultiplier;
      return Math.max(0, 100 - penalty);
    };

    // Tüm 6 element için hesapla
    const sN = calculateSubScore(nutrients.n, ideal.n, 2);
    const sP = calculateSubScore(nutrients.p, ideal.p, 2);
    const sK = calculateSubScore(nutrients.k, ideal.k, 2);
    const sCa = calculateSubScore(nutrients.ca, ideal.ca, 2);
    const sMg = calculateSubScore(nutrients.mg, ideal.mg, 2);
    const sFe = calculateSubScore(nutrients.fe, ideal.fe, 2);

    const average = (sN + sP + sK + sCa + sMg + sFe) / 6;
    setScore(average);
    setHasPassed(average >= 70);
    setShowResults(true);
  };

  const resetModule = () => {
    setShowResults(false);
    setScore(0);
    setHasPassed(false);
  };

  const generatePDF = async () => {
    if (!certificateRef.current) return;
    setIsGenerating(true);
    
    try {
      certificateRef.current.style.display = 'block';
      const canvas = await html2canvas(certificateRef.current, { scale: 2, backgroundColor: '#121212' });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('landscape', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Besleme_Sertifikasi_${plant?.name || 'Sera'}.pdf`);
    } catch (error) {
      console.error("PDF hatası:", error);
    } finally {
      certificateRef.current.style.display = 'none';
      setIsGenerating(false);
    }
  };

  const stageNames = {
    fide: "Fide Dönemi (Köklenme)",
    vejetatif: "Vejetatif (Yapraklanma)",
    ciceklenme: "Çiçeklenme",
    meyve: "Meyve/Hasat Dönemi"
  };

  const nutrientLabels = {
    n: "Azot (N) - Yaprak ve Gövde Gelişimi",
    p: "Fosfor (P) - Kök ve Çiçeklenme",
    k: "Potasyum (K) - Meyve Kalitesi",
    ca: "Kalsiyum (Ca) - Hücre Duvarı Direnci",
    mg: "Magnezyum (Mg) - Klorofil Sentezi",
    fe: "Demir (Fe) - Fotosentez ve Enzimler"
  };

  if (!plant) {
    return (
      <div className="panel" style={{ textAlign: 'center', padding: '3rem' }}>
        <Sprout size={48} color="var(--text-muted)" style={{ margin: '0 auto 1rem' }} />
        <h2>Bitki Seçimi Bekleniyor</h2>
        <p style={{ color: 'var(--text-muted)' }}>Lütfen besleme simülasyonunu başlatmak için ana menüden bir hedef bitki seçin.</p>
      </div>
    );
  }

  const ideal = plant.nutrition[stage];

  return (
    <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--panel-border)', paddingBottom: '1rem' }}>
        <TestTube2 size={32} color="var(--accent-color)" />
        <div>
          <h2 style={{ margin: 0 }}>Bitki Besleme Simülasyonu</h2>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Hedef Bitki: <strong>{plant.name}</strong></span>
        </div>
      </div>

      {!showResults ? (
        <>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Gelişim Evresi Seçin:</label>
            <select 
              value={stage} 
              onChange={(e) => setStage(e.target.value)}
              style={{
                padding: '0.75rem', borderRadius: '8px', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)',
                border: '1px solid var(--panel-border)', fontFamily: 'inherit', width: '100%', fontSize: '1rem', outline: 'none'
              }}
            >
              {Object.entries(stageNames).map(([key, name]) => (
                <option key={key} value={key}>{name}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <p style={{ margin: 0, color: 'var(--text-muted)' }}>Bu dönemde bitkinin ihtiyacı olan gübreleme formülünü ayarlayın (Dozaj 0-100%):</p>
            
            {Object.entries(nutrients).map(([elem, value]) => (
              <div key={elem}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                  <label>{nutrientLabels[elem]}</label>
                  <span style={{ color: 'var(--accent-color)' }}>%{value}</span>
                </div>
                <input 
                  type="range" min="0" max="100" value={value} 
                  onChange={(e) => handleSliderChange(elem, e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--accent-color)' }}
                />
              </div>
            ))}
          </div>

          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '1rem', fontSize: '1.1rem' }} onClick={handleFertilize}>
            <TestTube2 size={20} /> Gübreyi Uygula (Formülü Analiz Et)
          </button>
        </>
      ) : (
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {hasPassed ? <Award size={64} color="var(--accent-color)" style={{ margin: '0 auto' }} /> : <XCircle size={64} color="var(--warning-color)" style={{ margin: '0 auto' }} />}
          
          <h2 style={{ margin: 0 }}>Besleme Başarı Puanı: <span style={{ color: hasPassed ? 'var(--accent-color)' : 'var(--warning-color)' }}>{Math.round(score)} / 100</span></h2>
          
          <div style={{ backgroundColor: hasPassed ? 'rgba(0,255,157,0.1)' : 'rgba(245, 158, 11, 0.1)', padding: '1.5rem', borderRadius: '8px', border: `1px solid ${hasPassed ? 'var(--accent-color)' : 'var(--warning-color)'}`, textAlign: 'left' }}>
            <h3 style={{ margin: '0 0 1rem 0', color: 'var(--text-main)' }}>{stageNames[stage]} İdeal Reçete:</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', color: 'var(--text-muted)' }}>
              <div>• N (Azot): %{ideal.n[0]} - %{ideal.n[1]}</div>
              <div>• Ca (Kalsiyum): %{ideal.ca[0]} - %{ideal.ca[1]}</div>
              <div>• P (Fosfor): %{ideal.p[0]} - %{ideal.p[1]}</div>
              <div>• Mg (Magnezyum): %{ideal.mg[0]} - %{ideal.mg[1]}</div>
              <div>• K (Potasyum): %{ideal.k[0]} - %{ideal.k[1]}</div>
              <div>• Fe (Demir): %{ideal.fe[0]} - %{ideal.fe[1]}</div>
            </div>
          </div>

          {hasPassed && (
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '0.75rem' }} onClick={generatePDF} disabled={isGenerating}>
              <Download size={18} /> {isGenerating ? 'Oluşturuluyor...' : 'Besleme Uzmanlığı Sertifikasını İndir'}
            </button>
          )}

          <button 
            style={{ background: 'transparent', border: '1px solid var(--panel-border)', color: 'var(--text-main)', padding: '0.75rem', borderRadius: '6px', cursor: 'pointer', marginTop: '0.5rem' }}
            onClick={resetModule}
          >
            Tekrar Dene
          </button>
        </div>
      )}

      {/* Hidden Certificate */}
      <div ref={certificateRef} style={{ display: 'none', position: 'absolute', top: '-9999px', width: '1122px', height: '793px', backgroundColor: '#1e1e1e', color: '#e2e8f0', padding: '60px', border: '20px solid #00ff9d', boxSizing: 'border-box', fontFamily: 'sans-serif', textAlign: 'center' }}>
        <div style={{ border: '2px solid rgba(0,255,157,0.3)', height: '100%', padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <TestTube2 size={80} color="#00ff9d" style={{ margin: '0 auto 20px' }} />
          <h1 style={{ fontSize: '48px', color: '#00ff9d', textTransform: 'uppercase', marginBottom: '10px' }}>UZMANLIK SERTİFİKASI</h1>
          <h2 style={{ fontSize: '28px', color: '#94a3b8', marginBottom: '40px' }}>İleri Bitki Besleme (Fertigasyon) Uzmanı</h2>
          <p style={{ fontSize: '20px', lineHeight: '1.6', maxWidth: '800px', margin: '0 auto 40px' }}>
            Bu sertifika, <strong>{plant?.name}</strong> türünün <strong>{stageNames[stage]}</strong> evresindeki N-P-K ve mikro element ihtiyaçlarını başarıyla formüle eden kursiyere verilmiştir.
          </p>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#e2e8f0', marginBottom: '60px' }}>
            Başarı Puanı: {Math.round(score)} / 100
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 'auto' }}>
            <div>
              <div style={{ borderBottom: '2px solid #94a3b8', width: '200px', marginBottom: '10px' }}></div>
              <div style={{ fontSize: '18px', color: '#94a3b8' }}>Tarih</div>
              <div style={{ fontSize: '16px', marginTop: '5px' }}>{new Date().toLocaleDateString('tr-TR')}</div>
            </div>
            <div>
              <div style={{ borderBottom: '2px solid #94a3b8', width: '250px', marginBottom: '10px', display: 'flex', justifyContent: 'center' }}>
                <span style={{ fontFamily: 'cursive', fontSize: '24px', position: 'relative', top: '10px' }}>T. Ünal</span>
              </div>
              <div style={{ fontSize: '18px', color: '#94a3b8' }}>Eğitmen</div>
              <div style={{ fontSize: '16px', marginTop: '5px' }}>Tayfur ÜNAL</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
