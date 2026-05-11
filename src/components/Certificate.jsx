import { useState, useRef } from 'react';
import { Award, Download, CheckCircle, Target, XCircle } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { plants } from '../data/plants';

export default function Certificate({ score, plantId, passed, showResults, onGrow }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const certificateRef = useRef(null);
  
  const plant = plants.find(p => p.id === plantId);

  const generatePDF = async () => {
    if (!certificateRef.current) return;
    setIsGenerating(true);
    
    try {
      certificateRef.current.style.display = 'block';
      
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        backgroundColor: '#121212'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('landscape', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Sertifika_${plant?.name || 'Sera'}.pdf`);
    } catch (error) {
      console.error("PDF oluşturulurken hata oluştu:", error);
    } finally {
      certificateRef.current.style.display = 'none';
      setIsGenerating(false);
    }
  };

  if (!plantId) return null;

  return (
    <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', textAlign: 'center' }}>
      
      {!showResults ? (
        <>
          <Target size={48} color="var(--accent-color)" />
          <h2 style={{ margin: 0 }}>Hedefe Ulaştınız Mı?</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            <strong>{plant?.name}</strong> bitkisi için ideal sıcaklık, ortam nemi ve toprak nemini yakaladığınızı düşünüyorsanız aşağıdaki butona tıklayarak ürünü yetiştirin.
          </p>
          <button 
            className="btn-primary" 
            style={{ width: '100%', justifyContent: 'center', padding: '0.75rem', marginTop: '0.5rem', backgroundColor: 'rgba(0, 255, 157, 0.1)' }}
            onClick={onGrow}
          >
            <CheckCircle size={18} />
            Ürünü Yetiştir
          </button>
        </>
      ) : (
        <>
          {passed ? <Award size={48} color="var(--accent-color)" /> : <XCircle size={48} color="var(--warning-color)" />}
          
          <h2 style={{ margin: 0 }}>
            Hasat Sonucu: <span style={{ color: passed ? 'var(--accent-color)' : 'var(--warning-color)' }}>{Math.round(score)} / 100</span>
          </h2>
          
          {!passed ? (
            <div style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--warning-color)', width: '100%' }}>
              <p style={{ color: 'var(--text-main)', margin: '0 0 1rem 0' }}>
                Maalesef yetiştirme koşulları <strong>{plant?.name}</strong> için yeterli değildi. Lütfen tekrar deneyin!
              </p>
              <div style={{ textAlign: 'left', fontSize: '0.9rem' }}>
                <strong>Öğrenmeniz Gereken İdeal Değerler:</strong>
                <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem', color: 'var(--text-muted)' }}>
                  <li>Sıcaklık: {plant?.idealTemp[0]}°C - {plant?.idealTemp[1]}°C</li>
                  <li>Ortam Nemi: %{plant?.idealHum[0]} - %{plant?.idealHum[1]}</li>
                  <li>Toprak Nemi: %{plant?.idealSoil[0]} - %{plant?.idealSoil[1]}</li>
                </ul>
              </div>
            </div>
          ) : (
            <div style={{ backgroundColor: 'rgba(0,255,157,0.1)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--accent-color)', width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--accent-color)', fontWeight: 'bold' }}>
                <CheckCircle size={20} />
                <span>Tebrikler! Ürünü Başarıyla Yetiştirdiniz.</span>
              </div>
              
              <div style={{ textAlign: 'left', fontSize: '0.9rem', marginBottom: '1rem' }}>
                <strong>Tutturduğunuz İdeal Değerler:</strong>
                <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem', color: 'var(--text-main)' }}>
                  <li>Sıcaklık: {plant?.idealTemp[0]}°C - {plant?.idealTemp[1]}°C</li>
                  <li>Ortam Nemi: %{plant?.idealHum[0]} - %{plant?.idealHum[1]}</li>
                  <li>Toprak Nemi: %{plant?.idealSoil[0]} - %{plant?.idealSoil[1]}</li>
                </ul>
              </div>

              <button 
                className="btn-primary" 
                style={{ width: '100%', justifyContent: 'center', padding: '0.75rem' }}
                onClick={generatePDF}
                disabled={isGenerating}
              >
                <Download size={18} />
                {isGenerating ? 'Oluşturuluyor...' : 'Sertifikayı İndir'}
              </button>
            </div>
          )}
        </>
      )}

      {/* Hidden Certificate HTML Template */}
      <div 
        ref={certificateRef} 
        style={{
          display: 'none',
          position: 'absolute',
          top: '-9999px',
          width: '1122px', // A4 Landscape
          height: '793px',
          backgroundColor: '#1e1e1e',
          color: '#e2e8f0',
          padding: '60px',
          border: '20px solid #00ff9d',
          boxSizing: 'border-box',
          fontFamily: 'sans-serif',
          textAlign: 'center'
        }}
      >
        <div style={{ border: '2px solid rgba(0,255,157,0.3)', height: '100%', padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Award size={80} color="#00ff9d" style={{ margin: '0 auto 20px' }} />
          <h1 style={{ fontSize: '48px', color: '#00ff9d', textTransform: 'uppercase', marginBottom: '10px' }}>BAŞARI SERTİFİKASI</h1>
          <h2 style={{ fontSize: '28px', color: '#94a3b8', marginBottom: '40px' }}>Akıllı Sera Yönetimi Uzmanı</h2>
          
          <p style={{ fontSize: '20px', lineHeight: '1.6', maxWidth: '800px', margin: '0 auto 40px' }}>
            Bu sertifika, <strong>{plant?.name}</strong> yetiştiriciliği simülasyonunda; Sera Ortam Sıcaklığı, Ortam Nemi ve Toprak Nemi parametrelerini ideal aralıklarda tutmayı başarıyla tamamlayan kursiyere verilmiştir.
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
