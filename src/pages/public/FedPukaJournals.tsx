import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, ExternalLink, Globe, FileText, Award, ArrowRight, ShieldCheck, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { INSTITUTIONAL_MEDIA_FALLBACK } from '@/lib/utils';

export default function FedPukaJournals() {
  const fedpukaJournalsList = [
    {
      title: 'FEDPUKA Journal of Science, Technology and Contemporary Studies',
      category: 'Science & Technology',
      description: 'Peer-reviewed research focusing on technological integration, AI in education, renewable energy, and contemporary engineering practices.',
      year: '2026',
      issn: '2814-5921',
      url: 'http://fedpukajournals.com/',
      cover: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1200&auto=format&fit=crop'
    },
    {
      title: 'Federal Polytechnic Ukana Academic Research Monograph',
      category: 'Books & Monographs',
      description: 'Comprehensive institutional publications covering technical vocational education, agricultural automation, and sustainable energy development.',
      year: '2025',
      issn: '2754-1109',
      url: 'http://fedpukajournals.com/',
      cover: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop'
    },
    {
      title: 'Journal of Applied Engineering and Innovation',
      category: 'Engineering',
      description: 'Dedicated to advanced mechatronics, IoT smart energy meters, and infrastructural innovations originating from polytechnic research labs.',
      year: '2026',
      issn: '2982-4412',
      url: 'http://fedpukajournals.com/',
      cover: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop'
    },
    {
      title: 'FEDPUKA Business & Entrepreneurial Studies Book',
      category: 'Business & Management',
      description: 'Explores economic opportunities, small-scale farming entrepreneurship, and financial management frameworks across Nigerian tertiary institutions.',
      year: '2025',
      issn: '2754-1125',
      url: 'http://fedpukajournals.com/',
      cover: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop'
    },
    {
      title: 'Journal of Computer Science & Digital Security',
      category: 'Information Technology',
      description: 'Focuses on cybersecurity awareness, student digital safety practices, cloud networking, and software engineering methodologies.',
      year: '2026',
      issn: '2982-5530',
      url: 'http://fedpukajournals.com/',
      cover: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop'
    },
    {
      title: 'Technical Vocational Education and Training (TVET) Compendium',
      category: 'Books & Education',
      description: 'An authoritative book compiling best practices in vocational skill acquisition, curriculum redesign, and practical laboratory training.',
      year: '2024',
      issn: '2814-6010',
      url: 'http://fedpukajournals.com/',
      cover: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop'
    }
  ];

  return (
    <div className="bg-white min-h-screen pt-32 lg:pt-40 pb-24">
      {/* Hero Header */}
      <section className="bg-slate-900 text-white py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden mb-16">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="flex items-center space-x-3 mb-6">
              <span className="px-4 py-1 rounded-full bg-brand-primary/20 text-brand-primary text-[10px] font-bold uppercase tracking-widest border border-brand-primary/30">
                Official Repository
              </span>
              <span className="text-white/60 text-xs font-bold uppercase tracking-widest">Federal Polytechnic Ukana</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 leading-tight">
              FEDPUKA <span className="text-brand-primary">Journals & Books</span>
            </h1>
            <p className="text-xl text-white/70 mb-8 leading-relaxed">
              Explore peer-reviewed academic journals, conference proceedings, and faculty books published directly via the official FEDPUKA Journals portal.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                asChild
                className="bg-brand-primary hover:bg-brand-primary/90 text-white h-14 px-8 rounded-2xl font-bold uppercase tracking-widest shadow-lg"
              >
                <a href="http://fedpukajournals.com/" target="_blank" rel="noopener noreferrer">
                  Visit Official Portal <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button 
                asChild
                className="bg-brand-secondary hover:bg-brand-secondary/90 text-white h-14 px-8 rounded-2xl font-bold uppercase tracking-widest shadow-lg"
              >
                <a href="http://fedpukajournals.com/submit-article" target="_blank" rel="noopener noreferrer">
                  Submit Article <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content & Journals Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-2">Featured Journals & Uploaded Books</h2>
            <p className="text-slate-500">Complete archive of published volumes, books and monographs from fedpukajournals.com</p>
          </div>
          <a 
            href="http://fedpukajournals.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-brand-primary font-bold text-sm flex items-center hover:underline"
          >
            View All on External Portal <ExternalLink className="ml-1.5 h-4 w-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {fedpukaJournalsList.map((item, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              key={item.title}
            >
              <Card className="h-full flex flex-col rounded-[2rem] border-gray-100 shadow-sm hover:shadow-xl transition-all overflow-hidden group">
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  <img 
                    src={item.cover} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const img = e.target as HTMLImageElement;
                      if (img.src !== INSTITUTIONAL_MEDIA_FALLBACK) {
                        img.src = INSTITUTIONAL_MEDIA_FALLBACK;
                      }
                    }}
                  />
                  <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">
                    {item.category}
                  </div>
                </div>
                <CardHeader className="p-6 pb-2">
                  <div className="flex justify-between items-center text-xs font-bold text-brand-primary mb-2">
                    <span>Year: {item.year}</span>
                    <span>ISSN: {item.issn}</span>
                  </div>
                  <CardTitle className="text-xl font-display font-bold text-slate-900 group-hover:text-brand-primary transition-colors leading-snug">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0 flex-1 flex flex-col justify-between">
                  <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <a 
                      href={item.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs font-bold uppercase tracking-widest text-brand-secondary flex items-center hover:underline"
                    >
                      Access Journal & Books <ExternalLink className="ml-1 h-3 w-3" />
                    </a>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">FEDPUKA Press</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* External Embed / Portal Frame Showcase */}
        <div className="bg-slate-50 border border-gray-100 rounded-[3rem] p-8 lg:p-12 text-center relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-6">
            <Globe className="h-12 w-12 text-brand-primary mx-auto animate-pulse" />
            <h3 className="text-3xl font-display font-bold text-slate-900">Direct Access to fedpukajournals.com</h3>
            <p className="text-slate-600 leading-relaxed">
              Browse full archives, submit your manuscripts, and review author guidelines directly on the official Federal Polytechnic Ukana Journals platform.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Button 
                asChild
                className="bg-brand-secondary hover:bg-brand-secondary/90 text-white h-14 px-8 rounded-2xl font-bold uppercase tracking-widest"
              >
                <a href="http://fedpukajournals.com/" target="_blank" rel="noopener noreferrer">
                  Open fedpukajournals.com <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

