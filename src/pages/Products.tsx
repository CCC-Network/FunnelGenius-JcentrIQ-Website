import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Figma, MessageSquare, MousePointer2, Bot, Code2, Rocket, 
  CreditCard, BarChart3, Wrench, FileDown, Users, Shield,
  ArrowRight, Check
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ParticleBackground from '@/components/ParticleBackground';

const coreFeatures = [
  {
    icon: Figma,
    title: 'Figma Import → Code Generation',
    description: 'Converts UI/UX designs into React/TS + Tailwind code instantly. Just paste your Figma link and watch the magic happen.',
    highlight: true,
  },
  {
    icon: MessageSquare,
    title: 'Chat UI Builder',
    description: 'Users can create funnels and sites through conversational prompts. Describe what you want, and AI builds it.',
    highlight: true,
  },
  {
    icon: MousePointer2,
    title: 'Drag & Drop Builder',
    description: 'Visual, no-code interface for intuitive funnel creation. Perfect for non-technical users.',
  },
  {
    icon: Bot,
    title: 'AI Co-Pilot',
    description: 'Smart content, layout, and code assistance. Get suggestions that boost conversions.',
    highlight: true,
  },
  {
    icon: Code2,
    title: 'Code Editor',
    description: 'Monaco-based editor for advanced users. Full control when you need it.',
  },
  {
    icon: Rocket,
    title: 'One-Click Deployment',
    description: 'GitHub sync and deploy to Vercel or Netlify. Go live in seconds.',
  },
  {
    icon: CreditCard,
    title: 'Payment Integration',
    description: 'Stripe, PayPal, GCash, PayMaya. Accept payments from anywhere in the world.',
  },
  {
    icon: BarChart3,
    title: 'CRM & Analytics',
    description: 'Real-time funnel performance tracking. Know exactly where leads drop off.',
  },
  {
    icon: Wrench,
    title: 'Autonomous Bug Fixing',
    description: 'AI monitoring and auto repair. Your funnels stay healthy 24/7.',
  },
  {
    icon: FileDown,
    title: 'Full Code Export',
    description: 'Complete project ownership. Export everything, no lock-in.',
  },
  {
    icon: Users,
    title: 'Job Hiring Integration',
    description: 'Hire talent in-platform for support, design, or development.',
  },
  {
    icon: Shield,
    title: 'Full Analytics Dashboard',
    description: 'Track leads, waitlist signups, conversions, and more in one place.',
  },
];

const Products = () => {
  return (
    <div className="relative min-h-screen bg-background">
      <ParticleBackground />
      <Navbar />

      <main className="pt-24">
        {/* Hero */}
        <section className="py-20">
          <div className="section-container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">
                Product Features
              </span>
              <h1 className="mt-4 font-display text-4xl md:text-6xl font-bold">
                <span className="gradient-text">Everything You Need</span>
                <br />
                <span className="text-foreground">to Build & Scale</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                From design to deployment, FunnelGenius JcentrIQ provides all the tools 
                you need to create high-converting funnels that work around the clock.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20">
          <div className="section-container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coreFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className={`glass-hover rounded-2xl p-6 ${
                    feature.highlight ? 'border-primary/30 glow-border' : ''
                  }`}
                >
                  <div className={`p-3 rounded-xl w-fit mb-4 ${
                    feature.highlight 
                      ? 'bg-primary/20 border border-primary/30' 
                      : 'bg-muted border border-border'
                  }`}>
                    <feature.icon className={`w-6 h-6 ${
                      feature.highlight ? 'text-primary' : 'text-muted-foreground'
                    }`} />
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Deployment section */}
        <section className="py-20 border-t border-border/50">
          <div className="section-container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="font-display text-3xl font-bold">
                Deploy <span className="gradient-text">Anywhere</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                Publish your funnels from FunnelGenius JcentrIQ or deploy to your own infrastructure.
              </p>
            </motion.div>

            <div className="flex flex-wrap justify-center gap-6">
              {['Vercel', 'Netlify', 'Render', 'AWS', 'Custom'].map((platform) => (
                <motion.div
                  key={platform}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="glass-hover rounded-xl px-8 py-4 flex items-center gap-2"
                >
                  <Check className="w-5 h-5 text-primary" />
                  <span className="font-medium">{platform}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="section-container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-12 text-center glow-border"
            >
              <h2 className="font-display text-3xl font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                Join thousands of creators, coaches, and entrepreneurs who are 
                already building amazing funnels with FunnelGenius JcentrIQ.
              </p>
              <Link to="/download">
                <button className="btn-primary text-lg px-10 py-4">
                  Download Now
                  <ArrowRight className="w-5 h-5 ml-2 inline" />
                </button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Products;
