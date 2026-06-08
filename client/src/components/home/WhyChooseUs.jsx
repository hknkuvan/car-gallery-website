import { motion } from 'framer-motion';
import { ShieldCheck, FileCheck, RefreshCw, Users, Headphones, MessageSquare } from 'lucide-react';

const items = [
  { icon: ShieldCheck, title: 'Güvenilir Satış Süreci', desc: 'Şeffaf ve güvenilir bir satış süreci ile aracınıza kavuşun.' },
  { icon: FileCheck, title: 'Ekspertiz Raporlu Araçlar', desc: 'Tüm araçlarımız detaylı ekspertiz raporuyla sunulmaktadır.' },
  { icon: RefreshCw, title: 'Takas ve Finansman Desteği', desc: 'Takas ve kredi seçenekleriyle size en uygun çözümü sunuyoruz.' },
  { icon: Users, title: 'Profesyonel Danışmanlık', desc: 'Uzman ekibimiz araç seçiminde size rehberlik eder.' },
  { icon: Headphones, title: 'Satış Sonrası Destek', desc: 'Satış sonrasında da yanınızdayız, her sorunuza cevap veriyoruz.' },
  { icon: MessageSquare, title: 'Hızlı İletişim', desc: 'WhatsApp ve telefon ile anında bize ulaşabilirsiniz.' },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary-600 font-semibold text-sm uppercase tracking-wider"
          >
            Neden Biz?
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-dark mt-2"
          >
            Bizi Tercih Etmeniz İçin 6 Neden
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-6 rounded-2xl border border-gray-100 hover:border-primary-100 hover:bg-primary-50/30 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors duration-300">
                <item.icon className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-bold text-dark text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
