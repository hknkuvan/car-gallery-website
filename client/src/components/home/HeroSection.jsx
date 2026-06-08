import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Shield, Award, RefreshCw, CreditCard } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { getWhatsAppUrl } from '../../utils/formatters';

const trustBadges = [
  { icon: Shield, text: 'Ekspertizli Araçlar' },
  { icon: Award, text: 'Güvenli Satış' },
  { icon: RefreshCw, text: 'Takas İmkanı' },
  { icon: CreditCard, text: 'Finansman Desteği' },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&h=1080&fit=crop"
          alt="Premium araç"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/90 via-dark/70 to-dark/40" />
      </div>

      <div className="container-custom relative z-10 py-32">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-primary-600/20 text-primary-400 text-sm font-medium rounded-full mb-6 border border-primary-600/30">
              {siteConfig.dealershipName} — Güvenilir Araç Alım & Satım
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
          >
            Hayalinizdeki Aracı{' '}
            <span className="text-primary-400">Güvenle</span>{' '}
            Satın Alın
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-gray-300 leading-relaxed max-w-xl"
          >
            Geniş araç portföyümüz, güvenilir ekspertiz desteğimiz ve profesyonel satış ekibimizle size en uygun aracı buluyoruz.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link to="/cars" className="btn-primary gap-2 text-base">
              Araçları İncele
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/contact" className="btn-secondary !bg-white/10 !text-white !border-white/20 hover:!bg-white/20 gap-2">
              Bize Ulaşın
            </Link>
            <a
              href={getWhatsAppUrl(siteConfig.whatsapp, siteConfig.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {trustBadges.map((badge, i) => (
              <div key={i} className="flex items-center gap-2.5 glass-card rounded-xl px-4 py-3">
                <badge.icon className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <span className="text-sm text-white/80 font-medium">{badge.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
