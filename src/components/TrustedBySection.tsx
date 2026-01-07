import { motion } from 'framer-motion';

const companies = [
  'TechCorp',
  'GrowthLab',
  'StartupX',
  'Digital Co',
  'FutureScale',
  'InnovatePH',
  'CloudFirst',
  'DataDriven',
  'ScaleUp',
  'VentureHub',
];

const TrustedBySection = () => {
  return (
    <section className="relative py-16 overflow-hidden border-y border-border/50">
      <div className="section-container">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted-foreground uppercase tracking-widest mb-8"
        >
          Trusted by innovative companies worldwide
        </motion.p>

        {/* Infinite scroll container */}
        <div className="relative">
          {/* Gradient masks */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

          {/* Scrolling content */}
          <motion.div
            className="flex gap-12 items-center"
            animate={{
              x: [0, -1920],
            }}
            transition={{
              x: {
                duration: 30,
                repeat: Infinity,
                ease: 'linear',
              },
            }}
          >
            {[...companies, ...companies, ...companies].map((company, index) => (
              <div
                key={`${company}-${index}`}
                className="flex-shrink-0 px-8 py-4 glass rounded-xl"
              >
                <span className="font-display text-lg md:text-xl text-muted-foreground/70 whitespace-nowrap">
                  {company}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBySection;
