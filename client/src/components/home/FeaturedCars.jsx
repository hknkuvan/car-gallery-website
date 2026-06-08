import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Loader2 } from 'lucide-react';
import CarCard from '../cards/CarCard';
import { carService } from '../../services/carService';

const FeaturedCars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await carService.getFeaturedCars();
        setCars(data);
      } catch (err) {
        console.error('Featured cars error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-primary-600 font-semibold text-sm uppercase tracking-wider"
            >
              Öne Çıkan Araçlar
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-dark mt-2"
            >
              Seçkin Araç Portföyümüz
            </motion.h2>
          </div>
          <Link to="/cars" className="mt-4 md:mt-0 text-primary-600 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
            Tüm Araçları Gör <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
          </div>
        ) : cars.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {cars.slice(0, 8).map((car, i) => (
              <CarCard key={car._id} car={car} index={i} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-400 py-16">Henüz öne çıkan araç bulunmuyor.</p>
        )}
      </div>
    </section>
  );
};

export default FeaturedCars;
