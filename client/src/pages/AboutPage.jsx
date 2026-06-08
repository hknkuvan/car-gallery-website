import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Award, Shield, Users, Star } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const values = [
  { icon: Shield, title: 'Güvenilirlik', desc: 'Tüm işlemlerimizde şeffaflık ve dürüstlük ilkesiyle hareket ediyoruz.' },
  { icon: Award, title: 'Kalite', desc: 'Araç portföyümüzdeki her araç titizlikle incelenir ve ekspertiz raporuyla sunulur.' },
  { icon: Users, title: 'Müşteri Odaklılık', desc: 'Müşterilerimizin ihtiyaçlarını anlamak ve en uygun çözümü sunmak önceliğimizdir.' },
  { icon: Star, title: 'Profesyonellik', desc: 'Sektördeki yılların tecrübesiyle profesyonel hizmet anlayışını benimsiyoruz.' },
];

const AboutPage = () => {
  useEffect(() => { document.title = 'Hakkımızda — Auto Gallery'; }, []);

  return (
    <main className="pt-24 pb-16">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1920&h=600&fit=crop" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-dark/80" />
        </div>
        <div className="container-custom relative z-10 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold text-white mb-4">Hakkımızda</motion.h1>
          <p className="text-gray-300 max-w-2xl mx-auto">Yılların verdiği otomotiv tecrübesiyle müşterilerimize yalnızca araç değil, güvenli ve şeffaf bir satın alma deneyimi sunuyoruz.</p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Hikayemiz</span>
              <h2 className="text-3xl font-bold text-dark mt-2 mb-6">{siteConfig.foundedYear} Yılından Beri Güvenilir Hizmet</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>{siteConfig.dealershipName}, {siteConfig.foundedYear} yılında {siteConfig.city}'da kurulmuş ve kısa sürede sektörün güvenilir isimlerinden biri haline gelmiştir.</p>
                <p>Misyonumuz, müşterilerimize en kaliteli araçları en uygun koşullarla sunmak ve araç alım-satım sürecini güvenli, şeffaf ve keyifli hale getirmektir.</p>
                <p>Deneyimli ekibimiz, geniş araç portföyümüz ve müşteri odaklı yaklaşımımızla her gün daha çok müşterinin güvenini kazanıyoruz.</p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="rounded-2xl overflow-hidden aspect-[4/3]">
              <img src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=600&fit=crop" alt="Showroom" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white rounded-2xl p-8 border border-gray-100">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-dark mb-3">Misyonumuz</h3>
              <p className="text-gray-600 leading-relaxed">Müşterilerimize güvenilir, şeffaf ve profesyonel bir araç alım-satım deneyimi sunarak sektörde fark yaratmak. Her müşterimizin beklentilerini aşan bir hizmet anlayışıyla çalışmak.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl p-8 border border-gray-100">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                <Eye className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-dark mb-3">Vizyonumuz</h3>
              <p className="text-gray-600 leading-relaxed">Türkiye'nin en güvenilir ve tercih edilen araç galerisi olmak. Dijital dönüşümle müşteri deneyimini en üst seviyeye taşıyarak sektöre öncülük etmek.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Değerlerimiz</span>
            <h2 className="text-3xl font-bold text-dark mt-2">İş İlkelerimiz</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center p-6">
                <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="font-bold text-dark mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
