import { useState } from 'react';
import { motion } from 'framer-motion';
import { Book, Users, Mail, HelpCircle, ChevronDown, ExternalLink } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ParticleBackground from '@/components/ParticleBackground';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const tabs = [
  { id: 'docs', label: 'Documentation', icon: Book },
  { id: 'community', label: 'Community', icon: Users },
  { id: 'contact', label: 'Contact Us', icon: Mail },
  { id: 'faq', label: 'FAQ', icon: HelpCircle },
];

const faqs = [
  {
    q: 'How do I import my Figma designs?',
    a: 'Simply copy your Figma link and paste it into the import dialog. Our AI will analyze your design and generate clean React/TypeScript code.',
  },
  {
    q: 'Can I export my funnel code?',
    a: 'Yes! Pro and Developer plans include full code export. You own 100% of the code and can deploy anywhere.',
  },
  {
    q: 'What payment providers are supported?',
    a: 'We support Stripe, PayPal, GCash, and PayMaya. More integrations are coming soon.',
  },
  {
    q: 'Is there a free trial?',
    a: 'Yes! All paid plans come with a 14-day free trial. No credit card required.',
  },
  {
    q: 'How does the AI Co-Pilot work?',
    a: 'The AI Co-Pilot analyzes your funnel content and suggests improvements for copy, layout, and conversions based on industry best practices.',
  },
];

const Support = () => {
  const [activeTab, setActiveTab] = useState('docs');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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
                Support
              </span>
              <h1 className="mt-4 font-display text-4xl md:text-5xl font-bold">
                How Can We <span className="gradient-text">Help</span>?
              </h1>
              <p className="mt-4 text-muted-foreground">
                Find answers in our docs, join the community, or reach out directly.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Tabs */}
        <section className="py-8">
          <div className="section-container">
            <div className="flex flex-wrap gap-2 justify-center mb-12">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-primary text-primary-foreground'
                      : 'glass hover:bg-primary/10'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="max-w-3xl mx-auto">
              {activeTab === 'docs' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass rounded-2xl p-8 text-center"
                >
                  <Book className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h2 className="font-display text-2xl font-bold mb-4">Documentation</h2>
                  <p className="text-muted-foreground mb-6">
                    Comprehensive guides, tutorials, and API references to help you get the most out of FunnelGenius JcentrIQ.
                  </p>
                  <Button className="btn-primary">
                    View Documentation
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </motion.div>
              )}

              {activeTab === 'community' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass rounded-2xl p-8 text-center"
                >
                  <Users className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h2 className="font-display text-2xl font-bold mb-4">Join Our Community</h2>
                  <p className="text-muted-foreground mb-6">
                    Connect with thousands of funnel builders, share tips, get feedback, and stay updated.
                  </p>
                  <div className="flex flex-wrap gap-4 justify-center">
                    <Button className="btn-primary">Join Discord</Button>
                    <Button variant="outline" className="btn-secondary">
                      Facebook Group
                    </Button>
                  </div>
                </motion.div>
              )}

              {activeTab === 'contact' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass rounded-2xl p-8"
                >
                  <h2 className="font-display text-2xl font-bold mb-6 text-center">Contact Us</h2>
                  <form className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input placeholder="Your Name" className="bg-muted border-border" />
                      <Input placeholder="Email Address" type="email" className="bg-muted border-border" />
                    </div>
                    <Input placeholder="Subject" className="bg-muted border-border" />
                    <Textarea placeholder="Your message..." rows={5} className="bg-muted border-border" />
                    <Button className="w-full btn-primary">Send Message</Button>
                  </form>
                </motion.div>
              )}

              {activeTab === 'faq' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4"
                >
                  {faqs.map((faq, index) => (
                    <div
                      key={index}
                      className="glass rounded-xl overflow-hidden"
                    >
                      <button
                        onClick={() => setOpenFaq(openFaq === index ? null : index)}
                        className="w-full p-5 flex items-center justify-between text-left"
                      >
                        <span className="font-medium">{faq.q}</span>
                        <ChevronDown
                          className={`w-5 h-5 transition-transform ${
                            openFaq === index ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {openFaq === index && (
                        <div className="px-5 pb-5">
                          <p className="text-muted-foreground text-sm">{faq.a}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Support;
