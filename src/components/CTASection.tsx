import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Download, ArrowRight, Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const CTASection = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setEmail('');
    toast({
      title: 'Welcome to the waitlist! 🎉',
      description: "You'll be the first to know when new features drop.",
    });
  };

  return (
    <section className="relative py-20 md:py-32">
      {/* Background glow */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ 
          background: 'radial-gradient(ellipse at center, hsla(150, 100%, 50%, 0.08) 0%, transparent 50%)' 
        }}
      />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 md:p-16 text-center max-w-4xl mx-auto glow-border"
        >
          {/* Heading */}
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">Ready to</span>{' '}
            <span className="gradient-text">Transform</span>{' '}
            <span className="text-foreground">Your Funnels?</span>
          </h2>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Download FunnelGenius JcentrIQ today and join millions of users who've 
            already supercharged their conversion rates.
          </p>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link to="/download">
              <Button size="lg" className="btn-primary text-base px-8 py-6 w-full sm:w-auto">
                <Download className="w-5 h-5 mr-2" />
                Download Now
              </Button>
            </Link>
            <Link to="/pricing">
              <Button size="lg" variant="outline" className="btn-secondary text-base px-8 py-6 w-full sm:w-auto">
                View Pricing
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 h-px bg-border" />
            <span className="text-muted-foreground text-sm">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Waitlist form */}
          <div className="max-w-md mx-auto">
            <p className="text-sm text-muted-foreground mb-4">
              Join our waitlist for early access to new features
            </p>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-muted border-border focus:border-primary"
              />
              <Button 
                type="submit" 
                disabled={isLoading}
                className="btn-primary px-6"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  'Join Waitlist'
                )}
              </Button>
            </form>
          </div>

          {/* Trust indicators */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-primary" />
              Free to start
            </span>
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-primary" />
              No credit card required
            </span>
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-primary" />
              Cancel anytime
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
