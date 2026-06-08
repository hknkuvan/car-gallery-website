export const formatPrice = (price) => {
  if (!price && price !== 0) return '';
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

export const formatMileage = (mileage) => {
  if (!mileage && mileage !== 0) return '';
  return new Intl.NumberFormat('tr-TR').format(mileage) + ' km';
};

export const formatDate = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const formatDateShort = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
};

export const getStatusBadge = (status) => {
  switch (status) {
    case 'available': return { text: 'Satılık', class: 'badge-available' };
    case 'sold': return { text: 'Satıldı', class: 'badge-sold' };
    case 'reserved': return { text: 'Rezerve', class: 'badge-reserved' };
    default: return { text: status, class: 'badge' };
  }
};

export const getSellRequestStatus = (status) => {
  switch (status) {
    case 'new': return { text: 'Yeni', class: 'bg-blue-100 text-blue-700' };
    case 'contacted': return { text: 'İletişime Geçildi', class: 'bg-amber-100 text-amber-700' };
    case 'closed': return { text: 'Kapatıldı', class: 'bg-gray-100 text-gray-700' };
    default: return { text: status, class: '' };
  }
};

export const getWhatsAppUrl = (phone, message) => {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};

export const getCarWhatsAppMessage = (car) => {
  return `Merhaba, ${car.brand} ${car.model} ${car.year} model aracınız hakkında bilgi almak istiyorum.`;
};

export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};
