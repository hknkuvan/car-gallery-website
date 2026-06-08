import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, DollarSign, RefreshCw, CreditCard, FileSearch, Shield, Headphones, ArrowRight } from 'lucide-react';

const services = [
  { icon: ShoppingCart, title: 'Araç Satışı', desc: 'Geniş araç portföyümüzden ihtiyacınıza uygun, ekspertizli ve güvenilir araçları uygun koşullarla satın alabilirsiniz. Her bütçeye uygun seçeneklerimiz mevcuttur.', cta: 'Araçları İncele', link: '/cars' },
  { icon: DollarSign, title: 'Araç Alımı', desc: 'Aracınızı piyasa değerinde, hızlı ve güvenilir şekilde satın alıyoruz. Profesyonel değerleme ekibimiz aracınız için en uygun fiyatı belirler.', cta: 'Aracını Sat', link: '/sell-your-car' },
  { icon: RefreshCw, title: 'Takas İşlemleri', desc: 'Mevcut aracınızı takas ederek yeni aracınıza sahip olabilirsiniz. Takas farkı hesaplama ve değerleme işlemleri uzman ekibimiz tarafından yapılır.', cta: 'İletişime Geç', link: '/contact' },
  { icon: CreditCard, title: 'Kredi / Finansman Danışmanlığı', desc: 'Anlaşmalı bankalarımız aracılığıyla size en uygun kredi seçeneklerini sunuyoruz. Aylık taksit planlaması ve faiz karşılaştırma hizmetlerimizden yararlanabilirsiniz.', cta: 'Bilgi Al', link: '/contact' },
  { icon: FileSearch, title: 'Ekspertiz Yönlendirmesi', desc: 'Satışa sunduğumuz tüm araçlar detaylı ekspertiz sürecinden geçmektedir. Dilerseniz bağımsız ekspertiz merkezlerine de yönlendirme yapıyoruz.', cta: 'Detaylı Bilgi', link: '/contact' },
  { icon: Shield, title: 'Sigorta & Kasko Yönlendirmesi', desc: 'Araç alımınızın ardından sigorta ve kasko işlemleriniz için anlaşmalı sigorta şirketlerimize yönlendirme yapıyoruz.', cta: 'Bilgi Al', link: '/contact' },
  { icon: Headphones, title: 'Satış Sonrası Destek', desc: 'Araç teslimatının ardından da yanınızdayız. Herhangi bir sorunuz veya ihtiyacınız olduğunda bize ulaşabilirsiniz.', cta: 'İletişime Geç', link: '/contact' },
];

const ServicesPage = () => {
  useEffect(() => { document.title = 'Hizmetlerimiz — Auto Gallery'; }, []);

  return (
    <main className="pt-24 pb-16">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 gradient-dark" />
        <div className="container-custom relative z-10 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold text-white mb-4">Hizmetlerimiz</motion.h1>
          <p className="text-gray-300 max-w-2xl mx-auto">Araç alım-satım sürecinde ihtiyacınız olan tüm hizmetleri profesyonel ekibimizle sunuyoruz.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="group bg-white rounded-2xl p-8 border border-gray-100 hover:border-primary-100 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary-600 transition-colors">
                  <s.icon className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-dark mb-3">{s.title}</h3>
                <p className="text-gray-500 leading-relaxed mb-5">{s.desc}</p>
                <Link to={s.link} className="text-primary-600 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  {s.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default ServicesPage;
