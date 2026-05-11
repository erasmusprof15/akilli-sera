import { useState } from 'react';
import { Bot, Sparkles, Loader2 } from 'lucide-react';

export default function AIAgronomist({ data, controls, apiKey }) {
  const [insight, setInsight] = useState('Henüz analiz yapılmadı. Analiz oluşturmak için butona tıklayın.');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const generateAnalysis = async () => {
    setIsLoading(true);
    setError('');

    try {
      if (!apiKey) {
        // Simülasyon (Mock) Yanıtı
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        let mockInsight = "";
        const temp = data?.temperature || 0;
        const soil = data?.soilMoisture || 0;
        
        if (temp > 32 && !controls.fan) {
          mockInsight = "Sıcaklık kritik seviyenin üzerinde; bitkilerde ısı stresi oluşmasını engellemek için derhal egzoz fanını çalıştırmalısınız.";
        } else if (soil < 20 && !controls.pump) {
          mockInsight = "Toprak nemi %20'nin altına düşmüş durumda, kök kurumalarını önlemek için su pompasını aktif hale getirmeniz tavsiye edilir.";
        } else if (temp > 32 && controls.fan) {
          mockInsight = "Egzoz fanı devrede ancak sıcaklık hala yüksek, ekstra havalandırma veya gölgeleme sistemlerini devreye sokmayı değerlendirin.";
        } else if (temp >= 20 && temp <= 28 && soil >= 40 && soil <= 60) {
          mockInsight = "Sera içi mikro iklim değerleri bitki gelişimi için ideal aralıkta seyrediyor, mevcut otomasyon ayarlarını korumaya devam edin.";
        } else {
          mockInsight = `Sıcaklık ${temp}°C ve toprak nemi %${soil} seviyelerinde; bitki metabolik faaliyetleri stabil, parametreleri periyodik olarak izlemeye devam edin.`;
        }

        setInsight(`(Simülasyon Modu) ${mockInsight}`);
        setIsLoading(false);
        return;
      }

      const prompt = `
        Aşağıdaki Akıllı Sera verilerine dayanarak bitki stres seviyelerini değerlendir ve tek cümlelik teknik bir ziraat mühendisi tavsiyesi ver:
        - Sıcaklık: ${data?.temperature || '--'}°C
        - Nem: ${data?.humidity || '--'}%
        - Toprak Nemi: ${data?.soilMoisture || '--'}%
        - Egzoz Fanı: ${controls.fan ? 'Açık' : 'Kapalı'}
        - Su Pompası: ${controls.pump ? 'Açık' : 'Kapalı'}
        
        Sadece tek bir profesyonel, Türkçe cümle ile teknik tavsiye ver.
      `;

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7,
          max_tokens: 100
        })
      });

      if (!response.ok) {
        throw new Error('API isteği başarısız oldu.');
      }

      const result = await response.json();
      const generatedText = result.choices[0]?.message?.content?.trim();
      setInsight(generatedText || 'Analiz sonucu alınamadı.');
    } catch (err) {
      setError('Hata: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="panel ai-section">
      <div className="ai-header">
        <h2>Yapay Zeka Ziraat Mühendisi</h2>
        <button 
          className="btn-primary" 
          onClick={generateAnalysis} 
          disabled={isLoading || !data}
        >
          {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
          Analiz Oluştur
        </button>
      </div>
      
      {error && <div style={{ color: 'var(--danger-color)', fontSize: '0.875rem' }}>{error}</div>}
      
      <div className="ai-insight-box">
        <Bot size={28} className="ai-icon" />
        <p style={{ margin: 0 }}>{insight}</p>
      </div>
    </div>
  );
}
