import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Download, Users, Layout, Star } from 'lucide-react';

const stats = [
  { icon: Download, label: 'Downloads', value: 50000, suffix: '+', prefix: '' },
  { icon: Users, label: 'Active Users', value: 25000, suffix: '+', prefix: '' },
  { icon: Layout, label: 'Templates', value: 500, suffix: '+', prefix: '' },
  { icon: Star, label: 'User Rating', value: 4.9, suffix: '★', prefix: '', decimals: 1 },
];

const Counter = ({ 
  value, 
  suffix, 
  prefix, 
  decimals = 0, 
  inView 
}: { 
  value: number; 
  suffix: string; 
  prefix: string; 
  decimals?: number;
  inView: boolean;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value, inView]);

  return (
    <span className="font-display text-4xl md:text-5xl font-bold gradient-text">
      {prefix}
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toLocaleString()}
      {suffix}
    </span>
  );
};

const StatsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-20 md:py-32">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-hover rounded-2xl p-6 md:p-8 text-center"
            >
              <div className="flex justify-center mb-4">
                <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
              </div>
              <Counter 
                value={stat.value} 
                suffix={stat.suffix} 
                prefix={stat.prefix}
                decimals={stat.decimals}
                inView={isInView}
              />
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;
