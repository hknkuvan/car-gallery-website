import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, Loader2, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { getWhatsAppUrl } from '../utils/formatters';
import { contactService } from '../services/carService';
import { useToast } from '../context/ToastContext';

const ContactPage = () => {
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' });
  useEffect(() => { document.title = 'İletişim — Auto Gallery'; }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await contactService.submit(form);
      toast.success('Mesajınız başarıyla gönderildi!');
      setForm({ name: '', phone: '', email: '', subject: '', message: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Bir hata oluştu.');
    } finally { setLoading(false); }
  };

  const update = (k, v) => setForm(p => ({ ...p, [k]: v }));

  return (
    <main className="pt-24 pb-16">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 gradient-dark" />
        <div className="container-custom relative z-10 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold text-white mb-4">İletişim</motion.h1>
          <p className="text-gray-300 max-w-2xl mx-auto">Sorularınız için bizimle iletişime geçin.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="space-y-4">
              {[
                { icon: MapPin, label: 'Adres', value: siteConfig.address },
                { icon: Phone, label: 'Telefon', value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
                { icon: Mail, label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
                { icon: Clock, label: 'Çalışma Saatleri', value: siteConfig.workingHours },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">{item.label}</p>
                      {item.href ? <a href={item.href} className="text-sm font-medium text-dark hover:text-primary-600">{item.value}</a> : <p className="text-sm font-medium text-dark">{item.value}</p>}
                    </div>
                  </div>
                </div>
              ))}
              <a href={getWhatsAppUrl(siteConfig.whatsapp, siteConfig.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full gap-2">
                <MessageCircle className="w-4 h-4" /> WhatsApp ile Yazın
              </a>
              <div className="bg-gray-200 rounded-2xl h-48 flex items-center justify-center text-sm text-gray-500">
                <MapPin className="w-5 h-5 mr-2" /> Google Maps
              </div>
            </div>
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 border border-gray-100 space-y-4">
                <h2 className="text-xl font-bold text-dark mb-2">Mesaj Gönderin</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><label className="text-sm text-gray-600 mb-1 block">Ad Soyad *</label><input value={form.name} onChange={e => update('name', e.target.value)} className="input-field" required /></div>
                  <div><label className="text-sm text-gray-600 mb-1 block">Telefon *</label><input value={form.phone} onChange={e => update('phone', e.target.value)} className="input-field" required /></div>
                  <div><label className="text-sm text-gray-600 mb-1 block">Email *</label><input type="email" value={form.email} onChange={e => update('email', e.target.value)} className="input-field" required /></div>
                  <div><label className="text-sm text-gray-600 mb-1 block">Konu *</label><input value={form.subject} onChange={e => update('subject', e.target.value)} className="input-field" required /></div>
                </div>
                <div><label className="text-sm text-gray-600 mb-1 block">Mesaj *</label><textarea value={form.message} onChange={e => update('message', e.target.value)} rows={5} className="input-field" required /></div>
                <button type="submit" disabled={loading} className="btn-primary gap-2">
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  {loading ? 'Gönderiliyor...' : 'Mesaj Gönder'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
