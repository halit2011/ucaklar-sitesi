import React, { useState } from 'react';
import './App.css'; // CSS dosyanız zaten yüklü

// Uçak verileri, GÖRSELİNİZDEKİ UZANTILAR İLE UYUMLU YEREL YOLLAR ile
const aircraftData = [
  {
    id: 1,
    name: "Boeing 747-8",
    family: "Boeing",
    capacity: "467 yolcu",
    range: "14,815 km",
    speed: "920 km/h",
    // UZANTI DEĞİŞTİ: boeing_747.jpg.jpg
    imageUrl: "/images/boeing_747.jpg.jpg", 
    wikiUrl: "https://tr.wikipedia.org/wiki/Boeing_747-8",
    description: "Gökyüzünün Kraliçesi olarak bilinen, uzun menzilli, geniş gövdeli bir yolcu uçağıdır. Yenilenmiş kanatlar ve daha verimli motorlarla 747 ailesinin en son ve en gelişmiş versiyonudur."
  },
  {
    id: 2,
    name: "Airbus A380",
    family: "Airbus",
    capacity: "544 yolcu",
    range: "15,200 km",
    speed: "1020 km/h",
    // UZANTI DEĞİŞTİ: airbus_a380.jpg.jpg
    imageUrl: "/images/airbus_a380.jpg.jpg", 
    wikiUrl: "https://tr.wikipedia.org/wiki/Airbus_A380",
    description: "Dünyanın en büyük yolcu uçağı olan A380, çift katlı ve dört motorlu devasa bir gövdeye sahiptir. Lüks ve konforlu seyahat deneyimi sunar."
  },
  {
    id: 3,
    name: "Boeing 787 Dreamliner",
    family: "Boeing",
    capacity: "242-330 yolcu",
    range: "13,620 - 15,750 km",
    speed: "956 km/h",
    // UZANTI DEĞİŞTİ: boeing_787.jpg.jpg
    imageUrl: "/images/boeing_787.jpg.jpg", 
    wikiUrl: "https://tr.wikipedia.org/wiki/Boeing_787_Dreamliner",
    description: "Yüksek yakıt verimliliği ve kompozit malzemelerle üretilen bu modern uçak, yolcu konforunu artırmak için özel tasarlanmıştır. Uzun mesafeli uçuşlar için idealdir."
  },
  {
    id: 4,
    name: "Airbus A350 XWB",
    family: "Airbus",
    capacity: "300-440 yolcu",
    range: "15,000 - 16,100 km",
    speed: "945 km/h",
    // UZANTI DEĞİŞTİ: airbus_a350.jpg.jfif
    imageUrl: "/images/airbus_a350.jpg.jfif", 
    wikiUrl: "https://tr.wikipedia.org/wiki/Airbus_A350_XWB",
    description: "Yeni nesil geniş gövdeli uçak olan A350, gelişmiş aerodinamiği ve yakıt verimliliği ile dikkat çeker. Uzun mesafelerde üstün performans sunar."
  },
  {
    id: 5,
    name: "Boeing 737 MAX",
    family: "Boeing",
    capacity: "138-204 yolcu",
    range: "6,110 - 7,035 km",
    speed: "842 km/h",
    // UZANTI DEĞİŞTİ: boeing_737.jpg.jfif
    imageUrl: "/images/boeing_737.jpg.jfif", 
    wikiUrl: "https://tr.wikipedia.org/wiki/Boeing_737_MAX",
    description: "Tek koridorlu, kısa ve orta mesafeli uçuşlar için tasarlanmış, en popüler ticari jetlerden birinin modernleşmiş versiyonudur. Daha verimli motorlara sahiptir."
  },
  {
    id: 6,
    name: "Airbus A320neo",
    family: "Airbus",
    capacity: "150-186 yolcu",
    range: "6,850 - 7,400 km",
    speed: "828 km/h",
    // UZANTI DEĞİŞTİ: airbus_a320.jpg.jpg
    imageUrl: "/images/airbus_a320.jpg.jpg", 
    wikiUrl: "https://tr.wikipedia.org/wiki/Airbus_A320neo",
    description: "A320 ailesinin yeni motor seçeneğine sahip (New Engine Option) versiyonu, yakıt tüketimini ve gürültüyü önemli ölçüde azaltır. Kısa ve orta mesafeli uçuşlar için dünya genelinde yaygın olarak kullanılır."
  }
];

function App() {
  const [selectedAircraft, setSelectedAircraft] = useState(null);

  const handleAircraftClick = (aircraft) => {
    setSelectedAircraft(aircraft);
  };

  const handleCloseModal = () => {
    setSelectedAircraft(null);
  };

  return (
    <div className="App">
     <header className="App-header">
  <h1>Gökyüzünün Devleri: Airbus ve Boeing</h1>
  <p>Uçak dünyasının efsanevi modellerini keşfedin!</p>
  {/* YENİ EKLENEN KISIM BURADA */}
  <p className="designer-credit">Designed by Halit</p>
</header>

      <main className="aircraft-grid">
        {aircraftData.map((aircraft) => (
          <div
            key={aircraft.id}
            className="aircraft-card"
            onClick={() => handleAircraftClick(aircraft)}
          >
            {/* Görsel yükleme alanı (Dosya adlarıyla tam eşleşiyor) */}
            <img src={aircraft.imageUrl} alt={aircraft.name} className="aircraft-image" />
            
            <div className="aircraft-info">
              <h2>{aircraft.name}</h2>
              <p>Aile: **{aircraft.family}**</p>
            </div>
            {/* Animasyon katmanı */}
            <div className="overlay"></div>
          </div>
        ))}
      </main>

      {/* Detay Modal'ı */}
      {selectedAircraft && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}> 
            <button className="close-button" onClick={handleCloseModal}>X</button>
            <h2>{selectedAircraft.name} ({selectedAircraft.family})</h2>
            <img src={selectedAircraft.imageUrl} alt={selectedAircraft.name} className="modal-image" />
            <p className="description">{selectedAircraft.description}</p>
            <div className="details">
              <p><strong>Kapasite:</strong> {selectedAircraft.capacity}</p>
              <p><strong>Menzil:</strong> {selectedAircraft.range}</p>
              <p><strong>Hız:</strong> {selectedAircraft.speed}</p>
            </div>
            <a
              href={selectedAircraft.wikiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="wikipedia-link"
            >
              Wikipedia'da Daha Fazla Bilgi Edinin
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;