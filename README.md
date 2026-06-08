# 🏎️ Premium Car Dealership & Gallery Platform

![Project Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/React-18-61dafb.svg?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933.svg?logo=nodedotjs)
![MongoDB](https://img.shields.io/badge/MongoDB-In--Memory-47A248.svg?logo=mongodb)

Modern, yüksek performanslı ve tam teşekküllü bir araç galerisi yönetim ve vitrinleme sistemidir. Galeri sahiplerinin araçlarını lüks bir arayüzde sergileyebilmesi, müşteri taleplerini yönetebilmesi ve uçtan uca dijital varlıklarını oluşturabilmesi amacıyla geliştirilmiştir.

> **Yasal Uyarı (Disclaimer):** Bu proje, tamamıyla bir **örnek (demo) çalışması** olarak eğitim ve portfolyo amaçlı geliştirilmiştir. Proje içerisinde yer alan araçlar, fiyatlar, fotoğraflar, şirket isimleri, iletişim bilgileri ve metinlerin tamamı hayal ürünüdür veya rastgele veri (placeholder) olarak kullanılmıştır. Gerçek hiçbir kurum, kuruluş veya kişiyle bağlantısı yoktur. Bu yazılımın gerçek bir ticari faaliyette kullanılmasından doğabilecek her türlü hukuki, ticari ve finansal sorumluluk kullanıcıya aittir.

## 🌟 Proje Özeti

Günümüz otomotiv sektörünün ihtiyaçlarına uygun olarak tasarlanan bu platform; ziyaretçilere kesintisiz bir kullanıcı deneyimi sunarken, galeri yöneticilerine de araç envanterini, iletişim mesajlarını ve satış/takas taleplerini tek merkezden yönetme imkanı sağlar. 

Uygulama, veritabanı kurulumu gerektirmeyen **In-Memory MongoDB** altyapısıyla gelmekte olup, tek bir komutla ayağa kaldırılıp anında test edilebilir durumdadır.

---

## 🚀 Temel Özellikler

### Müşteri Arayüzü (Frontend)
- **Premium Tasarım Sistemi:** Altın sarısı, antrasit ve koyu tonların ağırlıkta olduğu lüks hissiyatlı arayüz tasarımı.
- **Duyarlı (Responsive) Mimari:** Mobil cihazlardan tabletlere, dizüstü bilgisayarlardan dev ekranlara kadar %100 uyumlu çalışma.
- **Akıcı Animasyonlar:** `Framer Motion` entegrasyonu ile sayfalar arası geçişlerde ve bileşen yüklemelerinde mikro animasyonlar.
- **Gelişmiş Arama Motoru:** Marka, model, yıl, fiyat, kasa tipi ve vites türü gibi çoklu parametrelerle dinamik araç filtreleme sistemi.
- **Kredi Hesaplama Aracı:** Araç detay sayfalarında yerleşik olarak bulunan, peşinat ve vadeye göre tahmini aylık ödeme hesaplayıcısı.
- **Çoklu İletişim Kanalları:** Form üzerinden e-posta, doğrudan telefon ve yüzen (floating) buton ile WhatsApp üzerinden anında erişim.
- **Araç Satış/Takas Başvurusu:** Müşterilerin kendi araçlarını satmak veya takasa sokmak için kullanabileceği detaylı başvuru formu.

### Yönetici Paneli (Admin Backend)
- **Güvenli Kimlik Doğrulama:** JWT (JSON Web Token) tabanlı güvenli oturum yönetimi.
- **Performans Gösterge Paneli (Dashboard):** Sistemin genel durumunu, satılık/satılan araç sayılarını ve yeni mesajları tek bakışta görebileceğiniz özet ekran.
- **Envanter Yönetimi:** Hızlı ve kolay bir şekilde yeni araç ekleme, teknik özellikleri düzenleme, çoklu fotoğraf yükleme ve araç durumu (Satılık, Satıldı, Rezerve) güncelleme.
- **Talep ve Mesaj Takibi:** Gelen iletişim formlarını ve "Aracını Sat" başvurularını durum bazlı (Yeni, İletişime Geçildi, Kapatıldı) takip edebilme.

---

## 🛠️ Kurulum Rehberi

Proje, hızlı kurulum ve test için özel olarak optimize edilmiştir. Harici bir veritabanı kurmanıza gerek kalmadan sanal veritabanı ile çalıştırabilirsiniz.

### 1. Gereksinimler
- **Node.js** (v18.0 veya üzeri)
- Git (Projeyi klonlamak için)

### 2. Projeyi Klonlama
```bash
git clone https://github.com/hknkuvan/car-gallery-website.git
cd car-gallery-website
```

### 3. Backend (Sunucu) Kurulumu
Yeni bir terminal açın ve sunucu klasörüne gidin:
```bash
cd server
npm install
```
Kurulum tamamlandıktan sonra sunucuyu başlatın:
```bash
npm run dev
```
*(Not: Sunucu başlatıldığında in-memory (sanal) MongoDB otomatik olarak kurulacak ve 15 adet lüks örnek araç veritabanına otomatik olarak eklenecektir.)*

### 4. Frontend (İstemci) Kurulumu
Farklı bir terminal açın ve istemci klasörüne gidin:
```bash
cd client
npm install
```
Kurulum tamamlandıktan sonra React uygulamasını başlatın:
```bash
npm run dev
```

### 5. Sisteme Giriş
Her iki sunucu da çalıştıktan sonra tarayıcınızda şu adrese gidin:
- **Web Sitesi:** `http://localhost:5173`
- **Admin Paneli:** `http://localhost:5173/admin/login`

**Demo Admin Bilgileri:**
- E-posta: `admin@autogallery.com`
- Şifre: `Admin123!`

---

## 📁 Proje Klasör Yapısı

```
car-gallery-website/
├── client/                 # Frontend (React + Vite)
│   ├── src/
│   │   ├── admin/          # Yönetici Paneli Sayfaları
│   │   ├── components/     # UI Bileşenleri (Navbar, Footer, Card)
│   │   ├── config/         # Site Ayarları (siteConfig.js)
│   │   ├── context/        # React Context (Auth, Toast)
│   │   ├── pages/          # Genel Sayfalar (Home, Cars, vb.)
│   │   └── services/       # API İstekleri (Axios)
│   └── package.json
│
├── server/                 # Backend (Node.js + Express)
│   ├── config/             # Veritabanı ve Sunucu Ayarları
│   ├── controllers/        # API İş Mantığı (Auth, Car, Contact)
│   ├── middleware/         # Hata Yönetimi, Upload ve JWT
│   ├── models/             # Mongoose Şemaları
│   ├── routes/             # Express Rotaları
│   ├── seed/               # Demo Veri Yükleyici Script
│   └── server.js
│
└── README.md
```

## ⚙️ Site Ayarlarını Düzenleme
Galerinin adını, iletişim numaralarını, adresini ve sosyal medya hesaplarını değiştirmek çok kolaydır. Bunun için `client/src/config/siteConfig.js` dosyasını açıp dilediğiniz gibi güncelleyebilirsiniz. Yapılan değişiklikler sitenin tüm noktalarına (header, footer, iletişim sayfası vb.) otomatik olarak yansıyacaktır.

---

*Bu proje modern web teknolojileri kullanılarak geliştirilmiş bir örnek uygulamadır.*
