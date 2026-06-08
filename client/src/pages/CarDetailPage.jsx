import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, MapPin, Calendar, Gauge, Fuel, Phone, MessageCircle, Share2, Printer, Check, Loader2, ArrowLeft, Heart, Calculator } from 'lucide-react';
import { carService } from '../services/carService';
import { siteConfig } from '../config/siteConfig';
import { formatPrice, formatMileage, formatDate, getStatusBadge, getWhatsAppUrl, getCarWhatsAppMessage } from '../utils/formatters';
import CarCard from '../components/cards/CarCard';

const CarDetailPage = () => {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImg, setSelectedImg] = useState(0);
  const [showCalc, setShowCalc] = useState(false);
  const [calc, setCalc] = useState({ down: '', term: 36, rate: 2.49 });
  const fallback = 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=500&fit=crop';

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchCar();
  }, [id]);

  const fetchCar = async () => {
    setLoading(true);
    try {
      const { data } = await carService.getCarById(id);
      setCar(data);
      document.title = `${data.brand} ${data.model} ${data.year} — Auto Gallery`;
      // fetch similar
      const { data: simData } = await carService.getCars({ brand: data.brand, limit: 4, status: 'available' });
      setSimilar(simData.cars.filter(c => c._id !== data._id).slice(0, 3));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const monthlyPayment = () => {
    if (!car) return 0;
    const principal = car.price - (Number(calc.down) || 0);
    const r = (calc.rate / 100);
    const n = calc.term;
    if (r === 0) return principal / n;
    return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  };

  if (loading) return <div className="flex justify-center items-center min-h-screen pt-24"><Loader2 className="w-8 h-8 text-primary-600 animate-spin" /></div>;
  if (!car) return <div className="pt-24 text-center py-20"><p className="text-gray-500">Araç bulunamadı.</p><Link to="/cars" className="btn-primary mt-4">Araçlara Dön</Link></div>;

  const specs = [
    ['Marka', car.brand], ['Model', car.model], ['Versiyon', car.version],
    ['Yıl', car.year], ['Kilometre', formatMileage(car.mileage)], ['Yakıt', car.fuelType],
    ['Vites', car.transmission], ['Motor Hacmi', car.engineSize], ['Motor Gücü', car.horsepower],
    ['Kasa Tipi', car.bodyType], ['Çekiş', car.driveType], ['Renk', car.color],
    ['Garanti', car.warranty], ['Durum', car.condition], ['Konum', car.location],
  ].filter(([, v]) => v);

  const statusBadge = getStatusBadge(car.status);

  return (
    <main className="pt-24 pb-16 bg-gray-50 min-h-screen">
      <div className="container-custom">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
          <Link to="/" className="hover:text-primary-600">Ana Sayfa</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/cars" className="hover:text-primary-600">Araçlar</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-gray-600">{car.brand} {car.model}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Images & Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Gallery */}
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-100">
              <div className="aspect-[16/9] bg-gray-100">
                <img src={car.images?.[selectedImg] || fallback} alt={`${car.brand} ${car.model}`} className="w-full h-full object-cover" onError={(e) => { e.target.src = fallback; }} />
              </div>
              {car.images?.length > 1 && (
                <div className="p-3 flex gap-2 overflow-x-auto">
                  {car.images.map((img, i) => (
                    <button key={i} onClick={() => setSelectedImg(i)} className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${i === selectedImg ? 'border-primary-600' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                      <img src={img} alt="" className="w-full h-full object-cover" onError={(e) => { e.target.src = fallback; }} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Title & Price */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={statusBadge.class}>{statusBadge.text}</span>
                    {car.isFeatured && <span className="badge-featured">Öne Çıkan</span>}
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold text-dark">{car.brand} {car.model}</h1>
                  {car.version && <p className="text-gray-500 mt-1">{car.version}</p>}
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-primary-600">{formatPrice(car.price)}</p>
                  <p className="text-xs text-gray-400 mt-1">İlan Tarihi: {formatDate(car.createdAt)}</p>
                </div>
              </div>
              {/* Quick specs */}
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  [Calendar, car.year, 'Yıl'], [Gauge, formatMileage(car.mileage), 'Kilometre'],
                  [Fuel, car.fuelType, 'Yakıt'], [MapPin, car.location, 'Konum']
                ].map(([Icon, val, label], i) => val && (
                  <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <Icon className="w-5 h-5 text-primary-600" />
                    <div><p className="text-xs text-gray-400">{label}</p><p className="text-sm font-semibold text-dark">{val}</p></div>
                  </div>
                ))}
              </div>
              {/* Share / Print */}
              <div className="mt-4 flex gap-3">
                <button onClick={() => navigator.share?.({ title: `${car.brand} ${car.model}`, url: window.location.href }).catch(() => navigator.clipboard.writeText(window.location.href))} className="text-xs text-gray-400 hover:text-primary-600 flex items-center gap-1"><Share2 className="w-3.5 h-3.5" /> Paylaş</button>
                <button onClick={() => window.print()} className="text-xs text-gray-400 hover:text-primary-600 flex items-center gap-1"><Printer className="w-3.5 h-3.5" /> Yazdır</button>
              </div>
            </div>

            {/* Description */}
            {car.description && (
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h2 className="text-lg font-bold text-dark mb-3">Araç Açıklaması</h2>
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">{car.description}</p>
              </div>
            )}

            {/* Specs Table */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h2 className="text-lg font-bold text-dark mb-4">Teknik Özellikler</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1">
                {specs.map(([label, val], i) => (
                  <div key={i} className="flex justify-between py-2.5 border-b border-gray-50">
                    <span className="text-sm text-gray-500">{label}</span>
                    <span className="text-sm font-medium text-dark">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            {car.features?.length > 0 && (
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h2 className="text-lg font-bold text-dark mb-4">Donanım & Özellikler</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {car.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 py-1.5">
                      <Check className="w-4 h-4 text-emerald-500" />
                      <span className="text-sm text-gray-600">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Finance Calculator */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <button onClick={() => setShowCalc(!showCalc)} className="flex items-center gap-2 text-lg font-bold text-dark">
                <Calculator className="w-5 h-5 text-primary-600" /> Kredi Hesaplama
              </button>
              {showCalc && (
                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Peşinat (₺)</label>
                    <input type="number" value={calc.down} onChange={e => setCalc(p => ({ ...p, down: e.target.value }))} className="input-field text-sm" placeholder="0" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Vade (Ay)</label>
                    <select value={calc.term} onChange={e => setCalc(p => ({ ...p, term: Number(e.target.value) }))} className="select-field text-sm">
                      {[12, 24, 36, 48, 60].map(t => <option key={t} value={t}>{t} Ay</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Aylık Faiz (%)</label>
                    <input type="number" step="0.01" value={calc.rate} onChange={e => setCalc(p => ({ ...p, rate: Number(e.target.value) }))} className="input-field text-sm" />
                  </div>
                  <div className="md:col-span-3 p-4 bg-primary-50 rounded-xl text-center">
                    <p className="text-sm text-gray-500">Tahmini Aylık Taksit</p>
                    <p className="text-2xl font-bold text-primary-600">{formatPrice(monthlyPayment())}</p>
                    <p className="text-xs text-gray-400 mt-1">* Bu hesaplama tahminidir, kesin rakamlar için bizimle iletişime geçin.</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar - Contact Box */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 sticky top-28">
              <h3 className="font-bold text-dark text-lg mb-4">İletişime Geçin</h3>
              <div className="space-y-3">
                <a href={`tel:${siteConfig.phone}`} className="btn-dark w-full gap-2"><Phone className="w-4 h-4" /> Hemen Ara</a>
                <a href={getWhatsAppUrl(siteConfig.whatsapp, getCarWhatsAppMessage(car))} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full gap-2"><MessageCircle className="w-4 h-4" /> WhatsApp ile Yaz</a>
                <Link to="/contact" className="btn-secondary w-full text-sm">Bu araç hakkında bilgi al</Link>
                <Link to="/contact" className="btn-secondary w-full text-sm">Randevu Al</Link>
                <Link to="/sell-your-car" className="btn-secondary w-full text-sm">Takas Teklifi Al</Link>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-400">Çalışma Saatleri</p>
                <p className="text-sm text-gray-600">{siteConfig.workingHours}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Cars */}
        {similar.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-dark mb-6">Benzer Araçlar</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similar.map((c, i) => <CarCard key={c._id} car={c} index={i} />)}
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default CarDetailPage;
