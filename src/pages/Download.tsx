import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Download, Monitor, Apple, Globe, Check, ExternalLink } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ParticleBackground from '@/components/ParticleBackground';
import { Button } from '@/components/ui/button';

const desktopDownloads = [
  {
    platform: 'Windows',
    icon: Monitor,
    versions: ['Windows 11', 'Windows 10'],
    version: 'v2.4.1',
    size: '128 MB',
    downloads: '32,450',
    sha: 'a7f3d2e1...',
  },
  {
    platform: 'macOS',
    icon: Apple,
    versions: ['macOS 14 Sonoma', 'macOS 13 Ventura'],
    version: 'v2.4.1',
    size: '145 MB',
    downloads: '18,230',
    sha: 'b8e4c3f2...',
  },
  {
    platform: 'Linux',
    icon: Monitor,
    versions: ['Ubuntu 22.04+', 'Fedora 38+', 'Debian 12+'],
    version: 'v2.4.1',
    size: '132 MB',
    downloads: '8,920',
    sha: 'c9d5e4a3...',
  },
];

const mobileDownloads = [
  {
    platform: 'iOS',
    store: 'App Store',
    version: 'v2.3.0',
    size: '89 MB',
    downloads: '15,400',
    rating: '4.8',
  },
  {
    platform: 'Android',
    store: 'Play Store',
    version: 'v2.3.0',
    size: '76 MB',
    downloads: '28,600',
    rating: '4.7',
  },
];

const whatsIncluded = [
  'AI-Powered Funnel Builder',
  'Drag & Drop Editor',
  'Code Export (React/TS)',
  '500+ Templates',
  'Payment Integrations',
  'CRM & Analytics',
  'Chat UI Builder',
  'Figma Import',
];

const olderVersions = [
  { version: 'v2.4.0', date: 'Dec 15, 2025', notes: 'Bug fixes and performance improvements' },
  { version: 'v2.3.0', date: 'Nov 28, 2025', notes: 'Added Figma import feature' },
  { version: 'v2.2.0', date: 'Oct 10, 2025', notes: 'New template marketplace' },
  { version: 'v2.1.0', date: 'Sep 5, 2025', notes: 'AI Co-Pilot improvements' },
];

const DownloadPage = () => {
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
                Download
              </span>
              <h1 className="mt-4 font-display text-4xl md:text-5xl font-bold">
                Get <span className="gradient-text">FunnelGenius JcentrIQ</span>
              </h1>
              <p className="mt-4 text-muted-foreground">
                Available on all major platforms. Download now and start building.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Desktop Downloads */}
        <section className="py-12">
          <div className="section-container">
            <h2 className="font-display text-2xl font-bold mb-8 text-center">Desktop</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {desktopDownloads.map((item, index) => (
                <motion.div
                  key={item.platform}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-hover rounded-2xl p-6"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold">{item.platform}</h3>
                      <p className="text-xs text-muted-foreground">{item.version}</p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4 text-sm">
                    {item.versions.map((v) => (
                      <div key={v} className="flex items-center gap-2 text-muted-foreground">
                        <Check className="w-4 h-4 text-primary" />
                        {v}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                    <span>Size: {item.size}</span>
                    <span>{item.downloads} downloads</span>
                  </div>

                  <Button className="w-full btn-primary">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>

                  <p className="mt-2 text-xs text-muted-foreground text-center">
                    SHA: {item.sha}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Mobile Downloads */}
        <section className="py-12">
          <div className="section-container">
            <h2 className="font-display text-2xl font-bold mb-8 text-center">Mobile</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {mobileDownloads.map((item, index) => (
                <motion.div
                  key={item.platform}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-hover rounded-2xl p-6"
                >
                  <h3 className="font-display font-semibold text-lg mb-2">{item.platform}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{item.store}</p>

                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                    <span>v{item.version}</span>
                    <span>{item.size}</span>
                    <span>{item.downloads} downloads</span>
                    <span>★ {item.rating}</span>
                  </div>

                  <Button className="w-full btn-primary">
                    Get on {item.store}
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-6">
              <Link to="/demo">
                <Button variant="outline" className="btn-secondary">
                  <Globe className="w-4 h-4 mr-2" />
                  Try in Web (Legacy)
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* What's Included */}
        <section className="py-16 border-t border-border/50">
          <div className="section-container">
            <h2 className="font-display text-2xl font-bold mb-8 text-center">
              What's <span className="gradient-text">Included</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {whatsIncluded.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 p-3 glass rounded-lg text-sm"
                >
                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Older Versions */}
        <section className="py-16 border-t border-border/50">
          <div className="section-container">
            <h2 className="font-display text-2xl font-bold mb-8 text-center">
              Previous Versions
            </h2>
            <div className="max-w-2xl mx-auto space-y-3">
              {olderVersions.map((ver) => (
                <div
                  key={ver.version}
                  className="glass-hover rounded-xl p-4 flex items-center justify-between"
                >
                  <div>
                    <span className="font-semibold">{ver.version}</span>
                    <span className="text-muted-foreground mx-2">•</span>
                    <span className="text-sm text-muted-foreground">{ver.date}</span>
                    <p className="text-sm text-muted-foreground mt-1">{ver.notes}</p>
                  </div>
                  <Button variant="outline" size="sm" className="btn-secondary">
                    Download
                  </Button>
                </div>
              ))}
            </div>
            <div className="text-center mt-6">
              <Link to="/releases">
                <Button variant="link" className="text-primary">
                  View All Release Notes →
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default DownloadPage;
