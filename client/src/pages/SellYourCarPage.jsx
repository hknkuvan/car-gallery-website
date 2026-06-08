import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2 } from 'lucide-react';
import { sellRequestService } from '../services/carService';
import { useToast } from '../context/ToastContext';

const SellYourCarPage = () => {
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', brand: '', model: '', year: '', mileage: '', fuelType: '', transmission: '', condition: '', expectedPrice: '', description: '' });

  useEffect(() => { document.title = 'Aracını Sat — Auto Gallery'; }, []);

  const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await sellRequestService.submit(form);
      toast.success('Araç satış talebiniz başarıyla alındı!');
      setForm({ name: '', phone: '', email: '', brand: '', model: '', year: '', mileage: '', fuelType: '', transmission: '', condition: '', expectedPrice: '', description: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="pt-24 pb-16">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 gradient-dark" />
        <div className="container-custom relative z-10 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold text-white mb-4">Aracınızı Satın</motion.h1>
          <p className="text-gray-300 max-w-2xl mx-auto">Aracınızı hızlı, güvenilir ve değerinde satmak için formu doldurun. Ekibimiz en kısa sürede sizinle iletişime geçsin.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm space-y-6">
            <h2 className="text-xl font-bold text-dark">Kişisel Bilgiler</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="text-sm text-gray-600 mb-1 block">Ad Soyad *</label><input name="name" value={form.name} onChange={handleChange} className="input-field" required /></div>
              <div><label className="text-sm text-gray-600 mb-1 block">Telefon *</label><input name="phone" value={form.phone} onChange={handleChange} className="input-field" required /></div>
              <div className="md:col-span-2"><label className="text-sm text-gray-600 mb-1 block">Email *</label><input name="email" type="email" value={form.email} onChange={handleChange} className="input-field" required /></div>
            </div>

            <hr className="border-gray-100" />
            <h2 className="text-xl font-bold text-dark">Araç Bilgileri</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="text-sm text-gray-600 mb-1 block">Marka *</label><input name="brand" value={form.brand} onChange={handleChange} className="input-field" required /></div>
              <div><label className="text-sm text-gray-600 mb-1 block">Model *</label><input name="model" value={form.model} onChange={handleChange} className="input-field" required /></div>
              <div><label className="text-sm text-gray-600 mb-1 block">Yıl *</label><input name="year" type="number" value={form.year} onChange={handleChange} className="input-field" required /></div>
              <div><label className="text-sm text-gray-600 mb-1 block">Kilometre *</label><input name="mileage" type="number" value={form.mileage} onChange={handleChange} className="input-field" required /></div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Yakıt Tipi</label>
                <select name="fuelType" value={form.fuelType} onChange={handleChange} className="select-field">
                  <option value="">Seçiniz</option>
                  {['Benzin', 'Dizel', 'Hibrit', 'Elektrik', 'LPG', 'Benzin & LPG'].map(f => <option key={f}>{f}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Vites</label>
                <select name="transmission" value={form.transmission} onChange={handleChange} className="select-field">
                  <option value="">Seçiniz</option>
                  {['Otomatik', 'Manuel', 'Yarı Otomatik'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Araç Durumu</label>
                <select name="condition" value={form.condition} onChange={handleChange} className="select-field">
                  <option value="">Seçiniz</option>
                  <option>Temiz</option><option>İyi</option><option>Orta</option><option>Bakım Gerekli</option>
                </select>
              </div>
              <div><label className="text-sm text-gray-600 mb-1 block">Beklenen Fiyat (₺)</label><input name="expectedPrice" type="number" value={form.expectedPrice} onChange={handleChange} className="input-field" /></div>
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Açıklama</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={4} className="input-field" placeholder="Aracınız hakkında ek bilgi..." />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full gap-2">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              {loading ? 'Gönderiliyor...' : 'Talep Gönder'}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default SellYourCarPage;
