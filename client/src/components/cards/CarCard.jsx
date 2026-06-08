import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Fuel, Gauge, Calendar, Star } from 'lucide-react';
import { formatPrice, formatMileage, getStatusBadge } from '../../utils/formatters';

const CarCard = ({ car, index = 0 }) => {
  const statusBadge = getStatusBadge(car.status);
  const fallbackImg = 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link
        to={`/cars/${car._id}`}
        className="group block bg-white rounded-2xl overflow-hidden card-shadow border border-gray-100"
      >
        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
          <img
            src={car.images?.[0] || fallbackImg}
            alt={`${car.brand} ${car.model}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            onError={(e) => { e.target.src = fallbackImg; }}
          />
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-2">
            {car.status !== 'available' && (
              <span className={statusBadge.class}>{statusBadge.text}</span>
            )}
            {car.isFeatured && (
              <span className="badge-featured flex items-center gap-1">
                <Star className="w-3 h-3" /> Öne Çıkan
              </span>
            )}
          </div>
          {/* Price overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-8">
            <p className="text-white font-bold text-lg">{formatPrice(car.price)}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-bold text-dark text-base group-hover:text-primary-600 transition-colors">
            {car.brand} {car.model}
          </h3>
          {car.version && (
            <p className="text-xs text-gray-400 mt-0.5">{car.version}</p>
          )}

          {/* Specs grid */}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <Calendar className="w-3.5 h-3.5 text-gray-400" />
              {car.year}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <Gauge className="w-3.5 h-3.5 text-gray-400" />
              {formatMileage(car.mileage)}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <Fuel className="w-3.5 h-3.5 text-gray-400" />
              {car.fuelType}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <svg className="w-3.5 h-3.5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="6" width="20" height="12" rx="2" />
                <path d="M12 6v12M6 12h12" />
              </svg>
              {car.transmission}
            </div>
          </div>

          {/* Location & CTA */}
          <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
            {car.location && (
              <div className="flex items-center gap-1 text-xs text-gray-400">
                <MapPin className="w-3 h-3" />
                {car.location}
              </div>
            )}
            <span className="text-xs font-semibold text-primary-600 group-hover:text-primary-700 transition-colors">
              Detayları Gör →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default CarCard;
