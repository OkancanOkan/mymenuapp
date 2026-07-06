import React from 'react';
import './App.css';

function App() {
  const businessInfo = {
    name: "Örnek Esnaf İşletmesi",
    slogan: "Kaliteli Hizmet, Güvenilir Çözüm",
    phone: "+90 555 123 45 67",
    whatsapp: "905551234567",
    email: "info@ornek.com",
    address: "Örnek Mahallesi, Örnek Sokak No:1, İstanbul",
    workingHours: "Pazartesi - Cumartesi: 09:00 - 18:00",
    mapUrl: "https://maps.google.com/?q=41.0082,28.9784"
  };

  const services = [
    {
      icon: "🔧",
      title: "Hizmet 1",
      description: "Profesyonel ve kaliteli hizmet açıklaması"
    },
    {
      icon: "⚡",
      title: "Hizmet 2",
      description: "Hızlı ve güvenilir hizmet açıklaması"
    },
    {
      icon: "🛠️",
      title: "Hizmet 3",
      description: "Uygun fiyatlı hizmet açıklaması"
    },
    {
      icon: "✨",
      title: "Hizmet 4",
      description: "Müşteri memnuniyeti odaklı hizmet"
    }
  ];

  const handleCall = () => {
    window.location.href = `tel:${businessInfo.phone}`;
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${businessInfo.whatsapp}?text=Merhaba, bilgi almak istiyorum`, '_blank');
  };

  const handleEmail = () => {
    window.location.href = `mailto:${businessInfo.email}`;
  };

  const handleMap = () => {
    window.open(businessInfo.mapUrl, '_blank');
  };

  return (
    <div className="App">
      <header className="header">
        <div className="container">
          <h1 className="business-name">{businessInfo.name}</h1>
          <p className="slogan">{businessInfo.slogan}</p>
        </div>
      </header>

      <section className="hero">
        <div className="container">
          <h2 className="hero-title">Size Nasıl Yardımcı Olabiliriz?</h2>
          <p className="hero-subtitle">
            Uzman ekibimizle en kaliteli hizmeti sunmak için buradayız
          </p>
          <div className="cta-buttons">
            <button className="btn btn-primary" onClick={handleCall}>
              📞 Hemen Ara
            </button>
            <button className="btn btn-whatsapp" onClick={handleWhatsApp}>
              💬 WhatsApp
            </button>
          </div>
        </div>
      </section>

      <section className="services" id="hizmetler">
        <div className="container">
          <h2 className="section-title">Hizmetlerimiz</h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="why-us">
        <div className="container">
          <h2 className="section-title">Neden Bizi Tercih Etmelisiniz?</h2>
          <div className="features-grid">
            <div className="feature">
              <span className="feature-icon">✓</span>
              <h3>Deneyimli Ekip</h3>
              <p>Alanında uzman profesyoneller</p>
            </div>
            <div className="feature">
              <span className="feature-icon">✓</span>
              <h3>Uygun Fiyat</h3>
              <p>Kaliteden ödün vermeden</p>
            </div>
            <div className="feature">
              <span className="feature-icon">✓</span>
              <h3>Hızlı Servis</h3>
              <p>Zamanında ve güvenilir hizmet</p>
            </div>
            <div className="feature">
              <span className="feature-icon">✓</span>
              <h3>Müşteri Memnuniyeti</h3>
              <p>%100 müşteri memnuniyeti garantisi</p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="iletisim">
        <div className="container">
          <h2 className="section-title">İletişim</h2>
          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <div>
                  <h3>Telefon</h3>
                  <a href={`tel:${businessInfo.phone}`}>{businessInfo.phone}</a>
                </div>
              </div>
              
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <div>
                  <h3>E-posta</h3>
                  <a href={`mailto:${businessInfo.email}`}>{businessInfo.email}</a>
                </div>
              </div>
              
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div>
                  <h3>Adres</h3>
                  <p>{businessInfo.address}</p>
                  <button className="btn-link" onClick={handleMap}>
                    Haritada Gör →
                  </button>
                </div>
              </div>
              
              <div className="contact-item">
                <span className="contact-icon">🕐</span>
                <div>
                  <h3>Çalışma Saatleri</h3>
                  <p>{businessInfo.workingHours}</p>
                </div>
              </div>
            </div>

            <div className="contact-actions">
              <h3>Hemen İletişime Geçin</h3>
              <button className="btn btn-primary btn-block" onClick={handleCall}>
                📞 Telefon ile Ara
              </button>
              <button className="btn btn-whatsapp btn-block" onClick={handleWhatsApp}>
                💬 WhatsApp ile Yaz
              </button>
              <button className="btn btn-secondary btn-block" onClick={handleEmail}>
                📧 E-posta Gönder
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>© 2026 {businessInfo.name}. Tüm hakları saklıdır.</p>
          <p className="footer-note">
            Profesyonel hizmet için bizimle iletişime geçin
          </p>
        </div>
      </footer>

      <div className="floating-whatsapp" onClick={handleWhatsApp}>
        <span className="whatsapp-icon">💬</span>
      </div>
    </div>
  );
}

export default App;
