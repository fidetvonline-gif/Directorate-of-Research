import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingCart, Hammer, Car, Wheat, Zap, Layout, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const enterprisesData: Record<string, any> = {
  'automobile': {
    title: 'Research Commercialization Centre',
    icon: Car,
    description: 'Transforming innovative research prototypes into market-ready products with industrial support.',
    services: ['Prototype Validation', 'Technology Licensing', 'Market Analysis', 'Industrial Prototypes'],
    features: ['Technical Feasibility', 'Commercialization Support', 'Industry Network', 'Product Lifecycle Management']
  },
  'incubation': {
    title: 'Innovation Incubation Hub',
    icon: Hammer,
    description: 'A dedicated space nurturing early-stage research-based startups within the Polytechnic ecosystem.',
    services: ['Startup Mentorship', 'Business Model Design', 'Access to Labs', 'Seed Funding Guidance'],
    features: ['Dedicated Workspace', 'Expert Mentors', 'Networking Events', 'Growth Acceleration']
  },
  'partnerships': {
    title: 'Industry Partnership Desk',
    icon: Wheat,
    description: 'Fostering strategic collaborations between DRID researchers and external industry partners.',
    services: ['Joint Research Projects', 'Consultancy Services', 'Technology Transfer', 'Corporate Training'],
    features: ['Strategic Alignment', 'Collaborative Innovation', 'Resource Sharing', 'Mutual Growth']
  }
};

export default function Enterprises() {
  const { slug } = useParams();
  const data = enterprisesData[slug || ''] || {
    title: slug?.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') || 'FPU Enterprise',
    icon: Layout,
    description: 'Commercial wings of Federal Polytechnic Ukana providing quality services to the public while fostering internal innovation.',
    services: ['Consultancy', 'Technical Services', 'Production', 'Training'],
    features: ['Professional Standards', 'Student Involvement', 'Research Integration', 'Community Impact']
  };

  const Icon = data.icon;

  return (
    <div className="bg-white min-h-screen pt-40 lg:pt-48 pb-24">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center text-brand-primary font-bold text-xs uppercase tracking-widest mb-12 hover:gap-3 transition-all">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Home
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary mb-8">
              <Icon className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-widest">FPU ENTERPRISES</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-brand-text mb-8 leading-tight">
              {data.title}
            </h1>
            <p className="text-xl text-brand-text/60 mb-12 leading-relaxed">
              {data.description}
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-brand-primary text-white h-16 px-10 rounded-2xl font-bold">
                Our Services <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-gray-200 h-16 px-10 rounded-2xl font-bold">
                Contact Enterprise
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {data.features.map((feature: string, i: number) => (
              <div key={i} className="bg-surface-subtle p-8 rounded-2xl border border-stone-200 hover:border-brand-primary/40 transition-colors">
                <CheckCircle2 className="h-7 w-7 text-brand-primary mb-5" />
                <p className="font-display font-semibold text-lg text-brand-text">{feature}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="bg-surface-ink rounded-2xl p-10 md:p-16 text-white border border-stone-800">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-display font-semibold mb-12 text-center text-white">Key <span className="text-brand-primary italic">Services</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {data.services.map((service: string, i: number) => (
                <div key={i} className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-5">
                    <Zap className="h-6 w-6 text-brand-primary" />
                  </div>
                  <p className="font-semibold uppercase tracking-widest text-xs text-stone-200">{service}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {slug === 'skills' && (
          <div className="mt-32">
            <h2 className="text-3xl font-display font-bold text-brand-text mb-12 text-center">Inside the <span className="text-brand-primary italic">Skills Centre</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                "https://fedpolyukana.edu.ng/wp-content/uploads/2026/03/IMG-20260223-WA0014-1.jpg",
                "https://fedpolyukana.edu.ng/wp-content/uploads/2026/03/IMG-20260223-WA00041-1.jpg",
                "https://fedpolyukana.edu.ng/wp-content/uploads/2026/03/IMG-20260223-WA0006.jpg",
                "https://fedpolyukana.edu.ng/wp-content/uploads/2026/03/IMG-20260223-WA0019.jpg",
                "https://fedpolyukana.edu.ng/wp-content/uploads/2026/03/IMG-20260223-WA0044-1.jpg",
                "https://fedpolyukana.edu.ng/wp-content/uploads/2026/03/IMG-20260223-WA0030-1.jpg"
              ].map((src, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-xl"
                >
                  <img 
                    src={src} 
                    alt={`Skills Centre Facility ${i + 1}`} 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" 
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
