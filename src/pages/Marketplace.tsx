import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Star, ChevronRight, Check, User } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ParticleBackground from '@/components/ParticleBackground';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const categories = ['All', 'Landing Pages', 'Sales Funnels', 'Opt-in Pages', 'Webinars', 'E-commerce'];

const templates = [
  { id: 1, name: 'High-Ticket Coach', category: 'Sales Funnels', price: 'Free', rating: 4.9, downloads: 1240 },
  { id: 2, name: 'Product Launch', category: 'Landing Pages', price: '₱499', rating: 4.8, downloads: 890 },
  { id: 3, name: 'Webinar Registration', category: 'Webinars', price: 'Free', rating: 4.7, downloads: 2100 },
  { id: 4, name: 'Lead Magnet', category: 'Opt-in Pages', price: 'Free', rating: 4.9, downloads: 3200 },
  { id: 5, name: 'Course Sales', category: 'Sales Funnels', price: '₱799', rating: 4.8, downloads: 670 },
  { id: 6, name: 'SaaS Landing', category: 'Landing Pages', price: '₱599', rating: 4.6, downloads: 450 },
];

const experts = [
  { name: 'Maria Santos', skill: 'Funnel Strategist', badge: 'team', avatar: 'MS' },
  { name: 'John Rivera', skill: 'Copywriter', badge: 'verified', avatar: 'JR' },
  { name: 'Anna Cruz', skill: 'UI/UX Designer', badge: 'verified', avatar: 'AC' },
  { name: 'Mark Dela Cruz', skill: 'Developer', badge: 'starter', avatar: 'MD' },
];

const badgeColors = {
  team: 'bg-primary text-primary-foreground',
  verified: 'bg-blue-500 text-white',
  starter: 'bg-amber-600 text-white',
};

const Marketplace = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTemplates = templates.filter((t) => 
    (activeCategory === 'All' || t.category === activeCategory) &&
    t.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative min-h-screen bg-background">
      <ParticleBackground />
      <Navbar />

      <main className="pt-24">
        {/* Hero */}
        <section className="py-16">
          <div className="section-container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">
                Marketplace
              </span>
              <h1 className="mt-4 font-display text-4xl md:text-5xl font-bold">
                Templates & <span className="gradient-text">Expert Services</span>
              </h1>
              <p className="mt-4 text-muted-foreground">
                Browse ready-to-use templates or hire verified experts to build your funnels.
              </p>
            </motion.div>

            {/* Search */}
            <div className="mt-8 max-w-xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search templates, experts..."
                  className="pl-12 pr-4 py-6 bg-muted border-border"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Category tabs */}
        <section className="py-8">
          <div className="section-container">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? 'bg-primary text-primary-foreground'
                      : 'glass hover:bg-primary/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Templates */}
        <section className="py-12">
          <div className="section-container">
            <h2 className="font-display text-2xl font-bold mb-6">Templates</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTemplates.map((template, index) => (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="glass-hover rounded-2xl overflow-hidden"
                >
                  <div className="h-40 bg-gradient-to-br from-primary/20 to-primary/5" />
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold">{template.name}</h3>
                      <span className={`text-sm font-medium ${template.price === 'Free' ? 'text-primary' : ''}`}>
                        {template.price}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">{template.category}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-accent text-accent" />
                        {template.rating}
                      </span>
                      <span>{template.downloads.toLocaleString()} downloads</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Experts */}
        <section className="py-12 border-t border-border/50">
          <div className="section-container">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-2xl font-bold">Featured Experts</h2>
              <Button variant="link" className="text-primary">
                View All <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {experts.map((expert, index) => (
                <motion.div
                  key={expert.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-hover rounded-2xl p-5 text-center"
                >
                  <div className="relative inline-block mb-3">
                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-lg">
                      {expert.avatar}
                    </div>
                    <span className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center ${badgeColors[expert.badge as keyof typeof badgeColors]}`}>
                      <Check className="w-3 h-3" />
                    </span>
                  </div>
                  <h4 className="font-semibold text-sm">{expert.name}</h4>
                  <p className="text-xs text-muted-foreground">{expert.skill}</p>
                </motion.div>
              ))}
            </div>

            {/* Badge Legend */}
            <div className="mt-8 flex flex-wrap gap-4 justify-center text-xs">
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 text-primary-foreground" />
                </span>
                FunnelGenius Team
              </span>
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 text-white" />
                </span>
                Verified Expert
              </span>
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-amber-600 flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 text-white" />
                </span>
                Starter
              </span>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Marketplace;
