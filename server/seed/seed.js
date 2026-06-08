const mongoose = require('mongoose');
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const Car = require('../models/Car');
const User = require('../models/User');

const adminUser = {
  name: 'Admin',
  email: 'admin@autogallery.com',
  password: 'Admin123!',
  role: 'admin'
};

const demoCars = [
  {
    brand: 'BMW',
    model: '320i',
    version: 'M Sport',
    year: 2022,
    price: 2850000,
    mileage: 28000,
    fuelType: 'Benzin',
    transmission: 'Otomatik',
    engineSize: '2.0L',
    horsepower: '170 HP',
    bodyType: 'Sedan',
    color: 'Siyah',
    driveType: 'Arkadan İtiş',
    condition: 'İkinci El',
    warranty: 'Var',
    location: 'İstanbul',
    description: 'BMW 320i M Sport paket, temiz kullanılmış, ekspertiz raporlu araçtır. Boyasız, değişensiz, tramersiz. Full donanım. Takas ve kredi seçenekleri mevcuttur.',
    features: ['LED Far', 'Navigasyon', 'Deri Koltuk', 'Isıtmalı Koltuk', 'Geri Görüş Kamerası', 'Park Sensörü', 'Cruise Control', 'Apple CarPlay', 'Android Auto', 'Otomatik Klima', 'Sunroof', 'ESP', 'ABS', 'Airbag'],
    images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=500&fit=crop', 'https://images.unsplash.com/photo-1520050206757-78faf854672e?w=800&h=500&fit=crop'],
    status: 'available',
    isFeatured: true
  },
  {
    brand: 'Mercedes-Benz',
    model: 'C200',
    version: 'AMG Line',
    year: 2023,
    price: 3450000,
    mileage: 15000,
    fuelType: 'Benzin',
    transmission: 'Otomatik',
    engineSize: '1.5L Turbo',
    horsepower: '204 HP',
    bodyType: 'Sedan',
    color: 'Beyaz',
    driveType: 'Arkadan İtiş',
    condition: 'İkinci El',
    warranty: 'Var',
    location: 'İstanbul',
    description: 'Mercedes-Benz C200 AMG Line, 2023 model, sadece 15.000 km. Showroom kondisyonunda. Tüm bakımları yetkili serviste yapılmıştır.',
    features: ['LED Far', 'Navigasyon', 'Deri Koltuk', 'Isıtmalı Koltuk', 'Panoramik Cam Tavan', 'Geri Görüş Kamerası', 'Park Sensörü', 'Cruise Control', 'Apple CarPlay', 'Android Auto', 'Otomatik Klima', 'Bluetooth', 'ESP', 'ABS', 'Airbag'],
    images: ['https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=500&fit=crop', 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&h=500&fit=crop'],
    status: 'available',
    isFeatured: true
  },
  {
    brand: 'Audi',
    model: 'A4',
    version: '2.0 TDI Quattro',
    year: 2021,
    price: 2250000,
    mileage: 52000,
    fuelType: 'Dizel',
    transmission: 'Otomatik',
    engineSize: '2.0L TDI',
    horsepower: '190 HP',
    bodyType: 'Sedan',
    color: 'Gri',
    driveType: 'Dört Çeker (AWD)',
    condition: 'İkinci El',
    warranty: 'Yok',
    location: 'Ankara',
    description: 'Audi A4 Quattro, dört çeker güvencesiyle kış aylarında da konforlu sürüş. Düzenli bakımları yapılmış, ekspertiz raporu mevcuttur.',
    features: ['Xenon Far', 'Navigasyon', 'Deri Koltuk', 'Isıtmalı Koltuk', 'Geri Görüş Kamerası', 'Park Sensörü', 'Cruise Control', 'Bluetooth', 'Otomatik Klima', 'ESP', 'ABS', 'Airbag'],
    images: ['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=500&fit=crop', 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&h=500&fit=crop'],
    status: 'available',
    isFeatured: true
  },
  {
    brand: 'Volkswagen',
    model: 'Passat',
    version: '1.5 TSI Elegance',
    year: 2022,
    price: 1950000,
    mileage: 35000,
    fuelType: 'Benzin',
    transmission: 'Otomatik',
    engineSize: '1.5L TSI',
    horsepower: '150 HP',
    bodyType: 'Sedan',
    color: 'Lacivert',
    driveType: 'Önden Çekiş',
    condition: 'İkinci El',
    warranty: 'Var',
    location: 'İstanbul',
    description: 'Volkswagen Passat Elegance, geniş iç hacmi ve konforuyla uzun yolculuklar için ideal. Hatasız, boyasız, tek elden kullanılmıştır.',
    features: ['LED Far', 'Navigasyon', 'Deri Koltuk', 'Park Sensörü', 'Geri Görüş Kamerası', 'Cruise Control', 'Apple CarPlay', 'Bluetooth', 'Otomatik Klima', 'ESP', 'ABS', 'Airbag'],
    images: ['https://images.unsplash.com/photo-1632245889029-e406faaa34cd?w=800&h=500&fit=crop', 'https://images.unsplash.com/photo-1619767886558-efdc259b6e09?w=800&h=500&fit=crop'],
    status: 'available',
    isFeatured: true
  },
  {
    brand: 'Toyota',
    model: 'Corolla',
    version: '1.8 Hybrid Vision',
    year: 2023,
    price: 1650000,
    mileage: 12000,
    fuelType: 'Hibrit',
    transmission: 'Otomatik',
    engineSize: '1.8L Hybrid',
    horsepower: '140 HP',
    bodyType: 'Sedan',
    color: 'Beyaz',
    driveType: 'Önden Çekiş',
    condition: 'İkinci El',
    warranty: 'Var',
    location: 'İzmir',
    description: 'Toyota Corolla Hybrid, düşük yakıt tüketimi ve çevre dostu motoruyla öne çıkıyor. 2023 model, çok düşük kilometre.',
    features: ['LED Far', 'Navigasyon', 'Geri Görüş Kamerası', 'Park Sensörü', 'Cruise Control', 'Apple CarPlay', 'Android Auto', 'Bluetooth', 'Otomatik Klima', 'ESP', 'ABS', 'Airbag'],
    images: ['https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=500&fit=crop', 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&h=500&fit=crop'],
    status: 'available',
    isFeatured: false
  },
  {
    brand: 'BMW',
    model: 'X5',
    version: 'xDrive30d M Sport',
    year: 2021,
    price: 4250000,
    mileage: 45000,
    fuelType: 'Dizel',
    transmission: 'Otomatik',
    engineSize: '3.0L',
    horsepower: '286 HP',
    bodyType: 'SUV',
    color: 'Siyah',
    driveType: 'Dört Çeker (AWD)',
    condition: 'İkinci El',
    warranty: 'Yok',
    location: 'İstanbul',
    description: 'BMW X5 M Sport, güçlü dizel motoruyla hem şehir içinde hem uzun yollarda üstün performans. Premium donanım, tam bakımlı.',
    features: ['LED Far', 'Panoramik Cam Tavan', 'Navigasyon', 'Deri Koltuk', 'Isıtmalı Koltuk', 'Geri Görüş Kamerası', 'Park Sensörü', 'Cruise Control', 'Apple CarPlay', 'Otomatik Klima', 'Sunroof', 'ESP', 'ABS', 'Airbag', 'Bluetooth'],
    images: ['https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=800&h=500&fit=crop', 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&h=500&fit=crop'],
    status: 'available',
    isFeatured: true
  },
  {
    brand: 'Mercedes-Benz',
    model: 'E200',
    version: 'd AMG',
    year: 2020,
    price: 2750000,
    mileage: 68000,
    fuelType: 'Dizel',
    transmission: 'Otomatik',
    engineSize: '2.0L',
    horsepower: '160 HP',
    bodyType: 'Sedan',
    color: 'Gri',
    driveType: 'Arkadan İtiş',
    condition: 'İkinci El',
    warranty: 'Yok',
    location: 'İstanbul',
    description: 'Mercedes E200d AMG paket. Yönetici aracı olarak kullanılmıştır. Bakımları düzenli, ekspertiz raporlu. Takas değerlendirilir.',
    features: ['LED Far', 'Navigasyon', 'Deri Koltuk', 'Isıtmalı Koltuk', 'Geri Görüş Kamerası', 'Park Sensörü', 'Cruise Control', 'Bluetooth', 'Otomatik Klima', 'Sunroof', 'ESP', 'ABS', 'Airbag'],
    images: ['https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&h=500&fit=crop', 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&h=500&fit=crop'],
    status: 'available',
    isFeatured: false
  },
  {
    brand: 'Renault',
    model: 'Clio',
    version: '1.0 TCe Touch',
    year: 2023,
    price: 850000,
    mileage: 8000,
    fuelType: 'Benzin',
    transmission: 'Otomatik',
    engineSize: '1.0L Turbo',
    horsepower: '100 HP',
    bodyType: 'Hatchback',
    color: 'Kırmızı',
    driveType: 'Önden Çekiş',
    condition: 'İkinci El',
    warranty: 'Var',
    location: 'Bursa',
    description: 'Renault Clio Touch, şehir içi kullanım için ideal kompakt araç. Çok düşük kilometre, garantisi devam etmektedir.',
    features: ['LED Far', 'Geri Görüş Kamerası', 'Park Sensörü', 'Cruise Control', 'Apple CarPlay', 'Android Auto', 'Bluetooth', 'Otomatik Klima', 'ESP', 'ABS', 'Airbag'],
    images: ['https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&h=500&fit=crop', 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=500&fit=crop'],
    status: 'available',
    isFeatured: false
  },
  {
    brand: 'Ford',
    model: 'Focus',
    version: '1.5 EcoBoost Titanium',
    year: 2020,
    price: 1150000,
    mileage: 72000,
    fuelType: 'Benzin',
    transmission: 'Otomatik',
    engineSize: '1.5L EcoBoost',
    horsepower: '182 HP',
    bodyType: 'Hatchback',
    color: 'Mavi',
    driveType: 'Önden Çekiş',
    condition: 'İkinci El',
    warranty: 'Yok',
    location: 'İstanbul',
    description: 'Ford Focus Titanium, sportif tasarımı ve güçlü motoruyla sürüş keyfi sunar. Hatasız, bakımlı araç.',
    features: ['LED Far', 'Navigasyon', 'Park Sensörü', 'Geri Görüş Kamerası', 'Cruise Control', 'Apple CarPlay', 'Bluetooth', 'Otomatik Klima', 'ESP', 'ABS', 'Airbag'],
    images: ['https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=500&fit=crop', 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=500&fit=crop'],
    status: 'available',
    isFeatured: false
  },
  {
    brand: 'Hyundai',
    model: 'Tucson',
    version: '1.6 CRDi Elite Plus',
    year: 2022,
    price: 1850000,
    mileage: 32000,
    fuelType: 'Dizel',
    transmission: 'Otomatik',
    engineSize: '1.6L CRDi',
    horsepower: '136 HP',
    bodyType: 'SUV',
    color: 'Beyaz',
    driveType: 'Önden Çekiş',
    condition: 'İkinci El',
    warranty: 'Var',
    location: 'Ankara',
    description: 'Hyundai Tucson Elite Plus, modern tasarımı ve geniş donanımıyla dikkat çekiyor. Temiz kullanılmış, ekspertiz raporlu.',
    features: ['LED Far', 'Panoramik Cam Tavan', 'Navigasyon', 'Deri Koltuk', 'Isıtmalı Koltuk', 'Geri Görüş Kamerası', 'Park Sensörü', 'Cruise Control', 'Apple CarPlay', 'Android Auto', 'Bluetooth', 'Otomatik Klima', 'ESP', 'ABS', 'Airbag'],
    images: ['https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=500&fit=crop', 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=500&fit=crop'],
    status: 'available',
    isFeatured: true
  },
  {
    brand: 'Audi',
    model: 'Q5',
    version: '2.0 TDI Quattro S Line',
    year: 2021,
    price: 3150000,
    mileage: 48000,
    fuelType: 'Dizel',
    transmission: 'Otomatik',
    engineSize: '2.0L TDI',
    horsepower: '204 HP',
    bodyType: 'SUV',
    color: 'Siyah',
    driveType: 'Dört Çeker (AWD)',
    condition: 'İkinci El',
    warranty: 'Yok',
    location: 'İstanbul',
    description: 'Audi Q5 S Line Quattro, premium SUV segmentinin en güçlü adaylarından. Dört çeker sistemiyle her koşulda güvenli sürüş.',
    features: ['LED Far', 'Panoramik Cam Tavan', 'Navigasyon', 'Deri Koltuk', 'Isıtmalı Koltuk', 'Geri Görüş Kamerası', 'Park Sensörü', 'Cruise Control', 'Apple CarPlay', 'Bluetooth', 'Otomatik Klima', 'ESP', 'ABS', 'Airbag'],
    images: ['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=500&fit=crop', 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=500&fit=crop'],
    status: 'available',
    isFeatured: false
  },
  {
    brand: 'Volkswagen',
    model: 'Golf',
    version: '1.5 TSI R-Line',
    year: 2023,
    price: 1550000,
    mileage: 18000,
    fuelType: 'Benzin',
    transmission: 'Otomatik',
    engineSize: '1.5L TSI',
    horsepower: '150 HP',
    bodyType: 'Hatchback',
    color: 'Beyaz',
    driveType: 'Önden Çekiş',
    condition: 'İkinci El',
    warranty: 'Var',
    location: 'İzmir',
    description: 'Volkswagen Golf R-Line, sportif R-Line paketiyle göz dolduruyor. 2023 model, düşük kilometre, garantili.',
    features: ['LED Far', 'Navigasyon', 'Park Sensörü', 'Geri Görüş Kamerası', 'Cruise Control', 'Apple CarPlay', 'Android Auto', 'Bluetooth', 'Otomatik Klima', 'ESP', 'ABS', 'Airbag'],
    images: ['https://images.unsplash.com/photo-1471444928139-48c5bf5173f8?w=800&h=500&fit=crop', 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=500&fit=crop'],
    status: 'available',
    isFeatured: false
  },
  {
    brand: 'Peugeot',
    model: '3008',
    version: '1.5 BlueHDi Allure',
    year: 2022,
    price: 1750000,
    mileage: 25000,
    fuelType: 'Dizel',
    transmission: 'Otomatik',
    engineSize: '1.5L BlueHDi',
    horsepower: '130 HP',
    bodyType: 'SUV',
    color: 'Gri',
    driveType: 'Önden Çekiş',
    condition: 'İkinci El',
    warranty: 'Var',
    location: 'İstanbul',
    description: 'Peugeot 3008 Allure, i-Cockpit teknolojisiyle fütüristik bir sürüş deneyimi. Temiz kullanılmış, hatasız.',
    features: ['LED Far', 'Panoramik Cam Tavan', 'Navigasyon', 'Park Sensörü', 'Geri Görüş Kamerası', 'Cruise Control', 'Apple CarPlay', 'Android Auto', 'Bluetooth', 'Otomatik Klima', 'ESP', 'ABS', 'Airbag'],
    images: ['https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&h=500&fit=crop', 'https://images.unsplash.com/photo-1549317661-bd32c8ce0afe?w=800&h=500&fit=crop'],
    status: 'available',
    isFeatured: true
  },
  {
    brand: 'Fiat',
    model: 'Egea',
    version: '1.4 Fire Urban Plus',
    year: 2022,
    price: 680000,
    mileage: 42000,
    fuelType: 'Benzin & LPG',
    transmission: 'Manuel',
    engineSize: '1.4L Fire',
    horsepower: '95 HP',
    bodyType: 'Sedan',
    color: 'Beyaz',
    driveType: 'Önden Çekiş',
    condition: 'İkinci El',
    warranty: 'Yok',
    location: 'Antalya',
    description: 'Fiat Egea Urban Plus, LPG\'li ekonomik kullanım. Geniş bagaj hacmi ve konforuyla günlük kullanım için ideal.',
    features: ['Park Sensörü', 'Cruise Control', 'Bluetooth', 'Otomatik Klima', 'ESP', 'ABS', 'Airbag'],
    images: ['https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&h=500&fit=crop', 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800&h=500&fit=crop'],
    status: 'sold',
    isFeatured: false
  },
  {
    brand: 'Toyota',
    model: 'RAV4',
    version: '2.5 Hybrid Passion X-Pack',
    year: 2023,
    price: 2950000,
    mileage: 10000,
    fuelType: 'Hibrit',
    transmission: 'Otomatik',
    engineSize: '2.5L Hybrid',
    horsepower: '218 HP',
    bodyType: 'SUV',
    color: 'Yeşil',
    driveType: 'Dört Çeker (AWD)',
    condition: 'İkinci El',
    warranty: 'Var',
    location: 'İstanbul',
    description: 'Toyota RAV4 Hybrid AWD, çevre dostu hibrit teknolojisiyle yakıt tasarrufu sağlarken 4x4 güvencesini sunuyor. Neredeyse sıfır.',
    features: ['LED Far', 'Panoramik Cam Tavan', 'Navigasyon', 'Deri Koltuk', 'Isıtmalı Koltuk', 'Geri Görüş Kamerası', 'Park Sensörü', 'Cruise Control', 'Apple CarPlay', 'Android Auto', 'Bluetooth', 'Otomatik Klima', 'ESP', 'ABS', 'Airbag'],
    images: ['https://images.unsplash.com/photo-1568844293986-8d0400f3a7b4?w=800&h=500&fit=crop', 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=500&fit=crop'],
    status: 'reserved',
    isFeatured: true
  }
];

const seedDB = async (silent = false) => {
  try {
    if (!silent) {
      console.log('Clearing existing data...');
    }

    // Clear existing data
    await Car.deleteMany({});
    await User.deleteMany({});

    // Create admin user
    const user = await User.create(adminUser);
    console.log(`Admin user created: ${user.email}`);

    // Create demo cars
    const cars = await Car.insertMany(demoCars);
    console.log(`${cars.length} demo cars created.`);

    if (!silent) {
      console.log('\n========================================');
      console.log('  Seed completed successfully!');
      console.log('========================================');
      console.log(`  Admin Email: ${adminUser.email}`);
      console.log(`  Admin Password: ${adminUser.password}`);
      console.log(`  Cars Created: ${cars.length}`);
      console.log('========================================\n');
      process.exit(0);
    }
  } catch (error) {
    console.error('Seeding error:', error);
    if (!silent) process.exit(1);
  }
};

if (process.env.NODE_ENV === 'seed') {
  mongoose.connect(process.env.MONGO_URI).then(() => seedDB()).catch(console.error);
}

module.exports = { seedDB, demoCars, adminUser };
