import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Zap, Crown, Building2, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ParticleBackground from '@/components/ParticleBackground';
import { Button } from '@/components/ui/button';

const plans = [
  {
    name: 'Free',
    icon: Zap,
    price: '₱0',
    period: 'forever',
    description: 'Perfect for getting started',
    features: [
      '3 Funnels',
      '5 Templates',
      'Basic Analytics',
      'Community Support',
      'FunnelGenius Branding',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Pro',
    icon: Sparkles,
    price: '₱999',
    period: '/month',
    description: 'For serious creators & coaches',
    features: [
      'Unlimited Funnels',
      '100+ Templates',
      'Advanced Analytics',
      'Priority Support',
      'Remove Branding',
      'AI Co-Pilot',
      'Figma Import',
      'Custom Domain',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Developer',
    icon: Crown,
    price: '₱2,499',
    period: '/month',
    description: 'For funnel experts & agencies',
    features: [
      'Everything in Pro',
      'Full Code Export',
      'White-Label',
      'API Access',
      'Team Collaboration (5 seats)',
      'Priority Bug Fixes',
      'Dedicated Account Manager',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Enterprise',
    icon: Building2,
    price: 'Custom',
    period: '',
    description: 'For large organizations',
    features: [
      'Everything in Developer',
      'Unlimited Team Seats',
      'SSO/SAML',
      'SLA Guarantee',
      'On-Premise Deployment',
      'Custom Integrations',
      '24/7 Dedicated Support',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);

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
                Pricing
              </span>
              <h1 className="mt-4 font-display text-4xl md:text-5xl font-bold">
                Simple, <span className="gradient-text">Transparent</span> Pricing
              </h1>
              <p className="mt-4 text-muted-foreground">
                Choose the plan that fits your needs. All plans include core features.
              </p>

              {/* Toggle */}
              <div className="mt-8 flex items-center justify-center gap-4">
                <span className={!isAnnual ? 'text-foreground' : 'text-muted-foreground'}>
                  Monthly
                </span>
                <button
                  onClick={() => setIsAnnual(!isAnnual)}
                  className={`relative w-14 h-7 rounded-full transition-colors ${
                    isAnnual ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <span
                    className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-transform ${
                      isAnnual ? 'translate-x-8' : 'translate-x-1'
                    }`}
                  />
                </button>
                <span className={isAnnual ? 'text-foreground' : 'text-muted-foreground'}>
                  Annual
                  <span className="ml-2 text-xs text-primary">Save 20%</span>
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Plans Grid */}
        <section className="py-12">
          <div className="section-container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {plans.map((plan, index) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative glass-hover rounded-2xl p-6 ${
                    plan.popular ? 'border-primary glow-border' : ''
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-primary text-primary-foreground text-xs font-semibold px-4 py-1 rounded-full">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2 rounded-lg ${plan.popular ? 'bg-primary/20' : 'bg-muted'}`}>
                      <plan.icon className={`w-5 h-5 ${plan.popular ? 'text-primary' : 'text-muted-foreground'}`} />
                    </div>
                    <h3 className="font-display font-semibold text-lg">{plan.name}</h3>
                  </div>

                  <div className="mb-4">
                    <span className="font-display text-4xl font-bold">
                      {plan.price === 'Custom' ? plan.price : (isAnnual && plan.price !== '₱0' ? `₱${Math.floor(parseInt(plan.price.replace('₱', '').replace(',', '')) * 0.8).toLocaleString()}` : plan.price)}
                    </span>
                    <span className="text-muted-foreground text-sm">{plan.period}</span>
                  </div>

                  <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>

                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    {plan.cta}
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Full Service */}
        <section className="py-16 border-t border-border/50">
          <div className="section-container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-8 md:p-12 text-center max-w-3xl mx-auto"
            >
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
                Need a <span className="gradient-text">Done-For-You</span> Funnel?
              </h2>
              <p className="text-muted-foreground mb-6">
                For non-technical clients who want a fully functional funnel built by our 
                expert team. From strategy to deployment, we handle everything.
              </p>
              <p className="text-sm text-muted-foreground mb-6">
                Pricing varies based on project scope and requirements.
              </p>
              <Link to="/support">
                <Button className="btn-primary">
                  Contact Our Team
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Pricing;
