import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { getWhatsAppUrl } from '../../utils/formatters';

const CallToAction = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400&h=600&fit=crop"
              alt="CTA background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-dark/95 to-dark/70" />
          </div>
          <div className="relative z-10 px-8 py-16 md:px-16 md:py-20 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Aracınızı Satmak veya Yeni Bir Araç Almak mı İstiyorsunuz?
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto mb-8">
              Profesyonel ekibimiz ile güvenli ve hızlı bir alım-satım deneyimi için hemen bizimle iletişime geçin.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/cars" className="btn-primary gap-2 text-base">
                Araçları İncele <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={getWhatsAppUrl(siteConfig.whatsapp, siteConfig.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp gap-2 text-base"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp ile İletişime Geç
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;
