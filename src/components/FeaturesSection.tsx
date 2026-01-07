import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Figma, MessageSquare, MousePointer2, Bot, 
  Code2, Rocket, CreditCard, BarChart3, 
  Wrench, FileDown, ArrowRight 
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  {
    icon: Figma,
    title: 'Figma Import → Code',
    description: 'Convert UI/UX designs into React/TS + Tailwind code instantly.',
  },
  {
    icon: MessageSquare,
    title: 'Chat UI Builder',
    description: 'Create funnels and sites through conversational AI prompts.',
  },
  {
    icon: MousePointer2,
    title: 'Drag & Drop Builder',
    description: 'Visual, no-code interface for intuitive funnel creation.',
  },
  {
    icon: Bot,
    title: 'AI Co-Pilot',
    description: 'Smart content, layout, and code assistance at your fingertips.',
  },
  {
    icon: Code2,
    title: 'Code Editor',
    description: 'Monaco-based editor for advanced users and customization.',
  },
  {
    icon: Rocket,
    title: 'One-Click Deploy',
    description: 'GitHub sync and deploy to Vercel or Netlify seamlessly.',
  },
  {
    icon: CreditCard,
    title: 'Payment Integration',
    description: 'Stripe, PayPal, GCash, PayMaya built-in payment support.',
  },
  {
    icon: BarChart3,
    title: 'CRM & Analytics',
    description: 'Real-time funnel performance tracking and insights.',
  },
];

const FeaturesSection = () => {
  return (
    <section className="relative py-20 md:py-32">
      {/* Section glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[150px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, hsla(150, 100%, 50%, 0.05) 0%, transparent 60%)' }}
      />

      <div className="section-container relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Features</span>
          <h2 className="mt-4 font-display text-3xl md:text-5xl font-bold">
            <span className="gradient-text">Everything You Need</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            From design to deployment, FunnelGenius JcentrIQ provides all the tools 
            you need to build high-converting funnels.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group glass-hover rounded-2xl p-6 cursor-pointer"
            >
              <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {feature.description}
              </p>
              <span className="inline-flex items-center text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Learn More <ArrowRight className="w-4 h-4 ml-1" />
              </span>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link to="/products">
            <Button size="lg" className="btn-primary">
              Explore All Features
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
