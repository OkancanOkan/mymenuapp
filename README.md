# Küçük İşletme Web Sitesi 🏪

Modern, SEO dostu ve mobil uyumlu bir işletme web sitesi. Google'da kolayca bulunabilir ve müşterilerinizle hızlıca iletişim kurmanızı sağlar.

## 📱 Özellikler

- ✅ **Mobil Uyumlu** - Tüm cihazlarda mükemmel görünüm
- ✅ **SEO Optimize** - Google'da üst sıralarda çıkmanız için optimize edildi
- ✅ **Hızlı İletişim** - Telefon, WhatsApp, E-posta düğmeleri
- ✅ **Modern Tasarım** - Profesyonel ve çağdaş görünüm
- ✅ **Kolay Özelleştirme** - Tüm bilgileri kolayca değiştirebilirsiniz
- ✅ **Sabit WhatsApp Butonu** - Sayfanın sağ alt köşesinde her zaman görünür
- ✅ **Google Harita Entegrasyonu** - Müşterileriniz sizi kolayca bulabilir

## 🚀 Hızlı Başlangıç

### 1. Projeyi Çalıştırma

```bash
# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm start
```

Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

### 2. İşletme Bilgilerinizi Güncelleme

`src/App.js` dosyasını açın ve `businessInfo` objesini güncelleyin:

```javascript
const businessInfo = {
  name: "İŞLETME ADINIZ",
  slogan: "İşletmenizin Sloganı",
  phone: "+90 555 123 45 67",          // Telefon numaranız
  whatsapp: "905551234567",             // WhatsApp numarası (90 ile başlayan)
  email: "info@isletmeniz.com",
  address: "Tam adresiniz burada",
  workingHours: "Pazartesi - Cumartesi: 09:00 - 18:00",
  mapUrl: "https://maps.google.com/?q=41.0082,28.9784"  // Google Maps linkiniz
};
```

### 3. Hizmetlerinizi Güncelleme

`services` dizisini düzenleyin:

```javascript
const services = [
  {
    icon: "🔧",
    title: "Hizmet Adı",
    description: "Hizmet açıklaması buraya"
  },
  // Daha fazla hizmet ekleyebilirsiniz
];
```

### 4. SEO Bilgilerini Güncelleme

`public/index.html` dosyasını açın ve köşeli parantez `[]` içindeki yerleri doldurun:

- `[DÜKKAN ADI]` - İşletmenizin adı
- `[ŞEHİR]` - Bulunduğunuz şehir
- `[HİZMETLER]` - Sunduğunuz hizmetler
- `[MAHALLE]`, `[SOKAK ADRESİ]`, vb.

## 🌐 Yayınlama (Deployment)

### Seçenek 1: Vercel (ÖNERİLEN - ÜCRETSİZ) ⭐

**Avantajlar:**
- ✅ Tamamen ücretsiz
- ✅ Otomatik HTTPS
- ✅ Ücretsiz subdomain (isletmeniz.vercel.app)
- ✅ Kendi domain'inizi bağlayabilirsiniz
- ✅ Her git push'ta otomatik yayınlanır
- ✅ En hızlı ve kolay yöntem

**Adımlar:**

1. [Vercel.com](https://vercel.com) sitesine gidin
2. GitHub hesabınızla giriş yapın
3. "Add New Project" butonuna tıklayın
4. GitHub repo'nuzu seçin
5. "Deploy" butonuna tıklayın
6. 2-3 dakika içinde siteniz yayında! 🎉

**Domain Bağlama:**
- Vercel dashboard'unuzda "Domains" sekmesine gidin
- Kendi domain'inizi ekleyin
- DNS ayarlarını güncelleyin (Vercel size gösterecek)

### Seçenek 2: Netlify (ÜCRETSİZ)

**Adımlar:**

1. [Netlify.com](https://netlify.com) sitesine gidin
2. "Add new site" → "Import an existing project"
3. GitHub repo'nuzu bağlayın
4. Build command: `npm run build`
5. Publish directory: `build`
6. Deploy butonuna tıklayın

### Seçenek 3: GitHub Pages (ÜCRETSİZ)

1. `package.json` dosyasına ekleyin:

```json
"homepage": "https://kullaniciadi.github.io/repo-adi"
```

2. Deploy script'ini ekleyin:

```bash
npm install --save-dev gh-pages

# package.json'a ekleyin:
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

3. Deploy edin:

```bash
npm run deploy
```

## 🌍 Domain Satın Alma

### Türkiye'de Domain Sağlayıcıları:

1. **Natro.com** - ₺29-99/yıl
2. **Turhost.com** - ₺35-120/yıl  
3. **Hostinger.com.tr** - $9.99/yıl (~₺300)
4. **Namecheap.com** - $8.88-13.98/yıl (Global, Türkçe destek var)

### Domain Seçimi İpuçları:

- ✅ `.com.tr` veya `.com` tercih edin (güvenilir görünür)
- ✅ Kısa ve akılda kalıcı seçin
- ✅ İşletme adınızı içeren domain alın
- ❌ Tire (-) ve rakam kullanmaktan kaçının

### Örnek Domain Fiyatları:

| Domain Türü | Yıllık Maliyet |
|-------------|----------------|
| .com.tr     | ₺29-60         |
| .com        | $10-15 (~₺300) |
| .net        | $12 (~₺360)    |

## 📊 Google'da Görünmek İçin (SEO)

### 1. Google Search Console'a Kayıt

1. [Google Search Console](https://search.google.com/search-console) adresine gidin
2. Sitenizi ekleyin
3. Domain doğrulaması yapın
4. Sitemap gönderin: `https://siteniz.com/sitemap.xml`

### 2. Google My Business Kaydı

1. [Google My Business](https://business.google.com) adresine gidin
2. İşletmenizi ekleyin
3. Adres ve telefon bilgilerini girin
4. Fotoğraflar ekleyin
5. **Web sitesi linkinizi ekleyin** ⭐

### 3. SEO İyileştirmeleri

- ✅ `public/index.html` dosyasındaki tüm `[PARANTEZ]` içi alanları doldurun
- ✅ İşletmenizin tam adresini ekleyin
- ✅ Telefon numarasını doğru formatta yazın
- ✅ Şehir ve mahalle bilgilerini ekleyin
- ✅ Düzenli içerik güncelleyin

## 💰 Toplam Maliyet Tahmini

### Minimum (ÜCRETSİZ):
- ✅ Hosting: **₺0** (Vercel/Netlify)
- ✅ Subdomain: **₺0** (isletmeniz.vercel.app)
- **TOPLAM: ₺0/yıl** 🎉

### Önerilen (Profesyonel):
- ✅ Hosting: **₺0** (Vercel/Netlify)
- ✅ Domain (.com.tr): **₺29-60/yıl**
- **TOPLAM: ₺29-60/yıl** ⭐

### Tam Paket:
- ✅ Hosting: **₺0** (Vercel)
- ✅ Domain (.com): **~₺300/yıl**
- ✅ E-posta (opsiyonel): **₺50-100/yıl**
- **TOPLAM: ₺350-400/yıl**

## 🔧 Özelleştirme

### Renkleri Değiştirme

`src/App.css` dosyasında `:root` bölümünü düzenleyin:

```css
:root {
  --primary-color: #2563eb;      /* Ana renk (mavi) */
  --primary-dark: #1d4ed8;       /* Koyu mavi */
  --secondary-color: #10b981;    /* İkincil renk (yeşil) */
  --whatsapp-color: #25D366;     /* WhatsApp yeşili */
}
```

### Logo Ekleme

1. Logo dosyanızı `public` klasörüne ekleyin (örn: `logo.png`)
2. `src/App.js` içinde header bölümüne ekleyin:

```javascript
<header className="header">
  <div className="container">
    <img src="/logo.png" alt="Logo" style={{height: '60px', marginBottom: '1rem'}} />
    <h1 className="business-name">{businessInfo.name}</h1>
  </div>
</header>
```

## 📞 Destek

Sorularınız için:
- 📧 Bu README'yi okuyun
- 🔍 Google'da "React deployment" araması yapın
- 💬 Vercel/Netlify dökümantasyonlarına bakın

## 🎯 Sonraki Adımlar

1. ✅ İşletme bilgilerinizi güncelleyin
2. ✅ Hizmetlerinizi ekleyin  
3. ✅ SEO bilgilerini doldurun
4. ✅ Vercel'e deploy edin
5. ✅ Domain satın alın (opsiyonel)
6. ✅ Google My Business'a kayıt olun
7. ✅ Sosyal medyada paylaşın

---

**Not:** Backend gerekmez, bu tamamen statik bir sitedir. Vercel/Netlify gibi platformlar otomatik olarak her şeyi halleder! 🚀
