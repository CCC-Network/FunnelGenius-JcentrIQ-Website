import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const categories = [
  'Creators',
  'Coaches',
  'Entrepreneurs',
  'Agencies',
];

const testimonials = {
  Creators: [
    {
      name: 'Alex Rivera',
      role: 'Content Creator',
      rating: 5,
      text: 'FunnelGenius transformed my content monetization. Built my entire course funnel in just 2 hours!',
      avatar: 'AR',
    },
    {
      name: 'Sarah Chen',
      role: 'YouTuber',
      rating: 5,
      text: 'The AI co-pilot is incredible. It suggested copy that increased my conversions by 40%.',
      avatar: 'SC',
    },
    {
      name: 'Mike Johnson',
      role: 'Podcaster',
      rating: 5,
      text: 'Finally, a funnel builder that understands creators. No coding, just results.',
      avatar: 'MJ',
    },
  ],
  Coaches: [
    {
      name: 'Dr. Emily Watson',
      role: 'Business Coach',
      rating: 5,
      text: 'Went from zero to 6-figure funnel in one weekend. The templates are gold!',
      avatar: 'EW',
    },
    {
      name: 'James Miller',
      role: 'Life Coach',
      rating: 5,
      text: 'My clients are amazed at how fast I can deliver custom funnels. Game changer!',
      avatar: 'JM',
    },
    {
      name: 'Lisa Park',
      role: 'Fitness Coach',
      rating: 5,
      text: 'The payment integration with GCash was exactly what I needed for my local market.',
      avatar: 'LP',
    },
  ],
  Entrepreneurs: [
    {
      name: 'David Kim',
      role: 'Startup Founder',
      rating: 5,
      text: 'Saved us $50k in development costs. Our MVP funnel was live in days, not months.',
      avatar: 'DK',
    },
    {
      name: 'Rachel Green',
      role: 'E-commerce Owner',
      rating: 5,
      text: 'The analytics dashboard alone is worth the price. I can see exactly where leads drop off.',
      avatar: 'RG',
    },
    {
      name: 'Tom Anderson',
      role: 'SaaS Founder',
      rating: 5,
      text: 'Figma import is mind-blowing. Designer hands off, I have working code in minutes.',
      avatar: 'TA',
    },
  ],
  Agencies: [
    {
      name: 'Digital Spark Agency',
      role: 'Marketing Agency',
      rating: 5,
      text: 'We deliver 10x more projects now. Our clients love the speed and quality.',
      avatar: 'DS',
    },
    {
      name: 'Growth Labs',
      role: 'Growth Agency',
      rating: 5,
      text: 'White-label capabilities let us brand everything. Clients think we\'re wizards.',
      avatar: 'GL',
    },
    {
      name: 'Funnel Masters Inc',
      role: 'Funnel Agency',
      rating: 5,
      text: 'Hired 2 people from their marketplace. Both were exceptional. Highly recommend!',
      avatar: 'FM',
    },
  ],
};

const TestimonialsSection = () => {
  const [activeCategory, setActiveCategory] = useState('Creators');
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentTestimonials = testimonials[activeCategory as keyof typeof testimonials];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % currentTestimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + currentTestimonials.length) % currentTestimonials.length);
  };

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Testimonials</span>
          <h2 className="mt-4 font-display text-3xl md:text-5xl font-bold">
            Loved by <span className="gradient-text">{activeCategory}</span>
          </h2>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setCurrentIndex(0);
              }}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'glass hover:bg-primary/10'
              }`}
            >
              Loved by {category}
            </button>
          ))}
        </motion.div>

        {/* Testimonial carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 p-3 rounded-full glass-hover z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 p-3 rounded-full glass-hover z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Testimonial card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${currentIndex}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="glass rounded-3xl p-8 md:p-12 text-center"
            >
              <Quote className="w-12 h-12 text-primary/30 mx-auto mb-6" />
              
              {/* Rating */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(currentTestimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-xl md:text-2xl text-foreground/90 mb-8 leading-relaxed">
                "{currentTestimonials[currentIndex].text}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold">
                  {currentTestimonials[currentIndex].avatar}
                </div>
                <div className="text-left">
                  <h4 className="font-semibold">{currentTestimonials[currentIndex].name}</h4>
                  <p className="text-sm text-muted-foreground">{currentTestimonials[currentIndex].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {currentTestimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-primary w-8' : 'bg-muted-foreground/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
