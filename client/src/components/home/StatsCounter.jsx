import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Car, Calendar, Users, FileText } from 'lucide-react';

const stats = [
  { icon: Car, value: 500, suffix: '+', label: 'Satılan Araç' },
  { icon: Calendar, value: 10, suffix: '+', label: 'Yıllık Tecrübe' },
  { icon: Users, value: 1000, suffix: '+', label: 'Mutlu Müşteri' },
  { icon: FileText, value: 50, suffix: '+', label: 'Güncel İlan' },
];

const CountUp = ({ target, suffix, inView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span>{count}{suffix}</span>;
};

const StatsCounter = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="gradient-dark py-16 md:py-20">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-14 h-14 bg-primary-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-7 h-7 text-primary-400" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                <CountUp target={stat.value} suffix={stat.suffix} inView={inView} />
              </div>
              <p className="text-sm text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
