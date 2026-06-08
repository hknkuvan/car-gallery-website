import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { q: 'Araçlar ekspertizli mi?', a: 'Evet, galeriye giriş yapan tüm araçlar detaylı ekspertiz sürecinden geçmektedir. Ekspertiz raporu talep edildiğinde paylaşılmaktadır.' },
  { q: 'Takas yapıyor musunuz?', a: 'Evet, takas imkanı sunuyoruz. Mevcut aracınızın değerlemesi uzman ekibimiz tarafından yapılmakta olup, takas farkı hesaplanarak işlem gerçekleştirilmektedir.' },
  { q: 'Kredi desteği sağlıyor musunuz?', a: 'Evet, anlaşmalı bankalarımız aracılığıyla araç kredisi konusunda danışmanlık hizmeti veriyoruz. Size en uygun kredi seçeneklerini sunuyoruz.' },
  { q: 'Araçlar garantili mi?', a: 'Sıfır araçlar üretici garantisi kapsamındadır. İkinci el araçlarda ise garanti durumu araç bazında değişmekte olup, ilan detayında belirtilmektedir.' },
  { q: 'Şehir dışına satış yapıyor musunuz?', a: 'Evet, Türkiye genelinde satış yapıyoruz. Şehir dışı müşterilerimiz için araç teslimatı ve gerekli süreçler hakkında detaylı bilgi veriyoruz.' },
  { q: 'Kapora süreci nasıl işliyor?', a: 'Beğendiğiniz aracı rezerve etmek için kapora ödemeniz gerekmektedir. Kapora bedeli ve koşulları hakkında satış ekibimizle iletişime geçebilirsiniz.' },
  { q: 'Araç rezervasyonu yapılabilir mi?', a: 'Evet, kapora bedeli ödenerek araç rezervasyonu yapılabilmektedir. Rezerve edilen araçlar web sitesinde "Rezerve" olarak işaretlenir.' },
  { q: 'Aracımı size satabilir miyim?', a: 'Evet! "Aracını Sat" sayfamızdaki formu doldurarak araç satış talebinizi bize iletebilirsiniz. Uzman ekibimiz en kısa sürede sizinle iletişime geçecektir.' },
];

const FAQPage = () => {
  const [open, setOpen] = useState(null);
  useEffect(() => { document.title = 'Sıkça Sorulan Sorular — Auto Gallery'; }, []);

  return (
    <main className="pt-24 pb-16">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 gradient-dark" />
        <div className="container-custom relative z-10 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold text-white mb-4">Sıkça Sorulan Sorular</motion.h1>
          <p className="text-gray-300 max-w-2xl mx-auto">Merak ettiğiniz soruların cevaplarını burada bulabilirsiniz.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom max-w-3xl space-y-3">
          {faqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
                <span className="font-semibold text-dark pr-4">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="px-5 pb-5 text-gray-600 leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default FAQPage;
