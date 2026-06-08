import { Link } from 'react-router-dom';
import { Car, MapPin, Phone, Mail, Clock, Globe, Share2, Video, MessageCircle } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

const Footer = () => {
  const quickLinks = [
    { path: '/', label: 'Ana Sayfa' },
    { path: '/cars', label: 'Araçlar' },
    { path: '/about', label: 'Hakkımızda' },
    { path: '/contact', label: 'İletişim' },
    { path: '/faq', label: 'Sıkça Sorulan Sorular' },
  ];

  const serviceLinks = [
    { path: '/services', label: 'Araç Satışı' },
    { path: '/services', label: 'Araç Alımı' },
    { path: '/services', label: 'Takas İşlemleri' },
    { path: '/sell-your-car', label: 'Aracını Sat' },
    { path: '/services', label: 'Finansman Desteği' },
  ];

  const socialLinks = [
    { icon: MessageCircle, url: siteConfig.socialMedia.instagram, label: 'Instagram' },
    { icon: Globe, url: siteConfig.socialMedia.facebook, label: 'Facebook' },
    { icon: Share2, url: siteConfig.socialMedia.twitter, label: 'Twitter' },
    { icon: Video, url: siteConfig.socialMedia.youtube, label: 'YouTube' },
  ];

  return (
    <footer className="gradient-dark text-gray-300">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                <Car className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">{siteConfig.dealershipName}</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Yılların verdiği otomotiv tecrübesiyle müşterilerimize güvenli, şeffaf ve profesyonel bir araç alım-satım deneyimi sunuyoruz.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-primary-600 flex items-center justify-center transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Hızlı Bağlantılar</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <Link to={link.path} className="text-sm text-gray-400 hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Hizmetlerimiz</h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((link, i) => (
                <li key={i}>
                  <Link to={link.path} className="text-sm text-gray-400 hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">İletişim</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-primary-400 flex-shrink-0" />
                <span className="text-sm text-gray-400">{siteConfig.address}</span>
              </li>
              <li>
                <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-3 text-sm text-gray-400 hover:text-primary-400 transition-colors">
                  <Phone className="w-4 h-4 text-primary-400 flex-shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-sm text-gray-400 hover:text-primary-400 transition-colors">
                  <Mail className="w-4 h-4 text-primary-400 flex-shrink-0" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-primary-400 flex-shrink-0" />
                <span className="text-sm text-gray-400">{siteConfig.workingHoursShort}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} {siteConfig.dealershipName}. Tüm hakları saklıdır.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="text-xs text-gray-500 hover:text-gray-400 transition-colors">Gizlilik Politikası</Link>
            <Link to="/about" className="text-xs text-gray-500 hover:text-gray-400 transition-colors">Kullanım Şartları</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
