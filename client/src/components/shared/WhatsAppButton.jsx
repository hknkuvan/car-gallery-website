import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { getWhatsAppUrl } from '../../utils/formatters';

const WhatsAppButton = ({ message, className = '' }) => {
  const msg = message || siteConfig.whatsappMessage;

  return (
    <a
      href={getWhatsAppUrl(siteConfig.whatsapp, msg)}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full 
        flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-300 
        hover:scale-110 animate-pulse-glow ${className}`}
      aria-label="WhatsApp ile iletişime geçin"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
};

export default WhatsAppButton;
