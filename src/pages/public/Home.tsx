import LatestPublications from '@/components/publications/LatestPublications';
import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { resolveAssetUrl, INSTITUTIONAL_MEDIA_FALLBACK } from '@/lib/utils';
import {
  ArrowRight,
  Users,
  Award,
  Microscope,
  Globe,
  Calendar,
  Loader2,
  Quote,
  Target,
  Eye,
  Heart,
  ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { supabaseService } from '@/services/supabaseService';
import { NewsPost } from '@/types';

export default function Home() {
  const [latestNews, setLatestNews] = useState<NewsPost[]>([]);
  const [loadingNews, setLoadingNews] = useState(true);

  useEffect(() => {
    let active = true;
    async function fetchLatestNews() {
      try {
        const data = await supabaseService.getNews();
        if (active) {
          const sorted = [...data].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
          setLatestNews(sorted.slice(0, 3));
        }
      } catch (error) {
        console.error("Failed to fetch news posts:", error);
      } finally {
        if (active) {
          setLoadingNews(false);
        }
      }
    }
    fetchLatestNews();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-surface-canvas">
      {/* Hero Section - Clean Split Institutional Layout */}
      <section className="relative min-h-[88vh] flex flex-col lg:flex-row items-stretch bg-white border-b border-stone-200">
        {/* Left Side - Content */}
        <div className="flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-16 pt-36 lg:pt-44 pb-16 relative z-10 bg-white">
          <div className="max-w-xl w-full mx-auto lg:mx-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <p className="ds-kicker mb-5">Federal Polytechnic Ukana · Research &amp; Innovation</p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-brand-text mb-6 leading-[1.08] tracking-tight">
                Innovation, Research <span className="text-brand-primary">&amp; Institutional</span> Development
              </h1>

              <p className="text-base sm:text-lg text-stone-600 mb-10 leading-relaxed max-w-lg">
                The hub of intellectual property, scientific breakthroughs, and industrial innovation at Federal Polytechnic Ukana.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/publications">
                  <Button size="lg" className="bg-brand-primary hover:bg-brand-primary-dark text-white px-7 h-12 text-sm font-semibold rounded-lg transition-colors">
                    Explore Research <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button size="lg" variant="outline" className="bg-white border-stone-300 text-brand-text hover:bg-stone-100 h-12 px-7 text-sm font-semibold rounded-lg transition-colors">
                    Our Mission
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
          <div className="absolute inset-0 bg-grid-pattern -z-10 pointer-events-none" />
        </div>

        {/* Right Side - Visual */}
        <div className="flex-1 relative min-h-[380px] lg:min-h-full flex items-center justify-center p-8 lg:p-16 bg-white">
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative z-10 w-full max-w-md aspect-square flex flex-col items-center justify-center"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              poster="/setting-research-poster.png"
              className="w-full h-full max-h-[440px] object-contain mix-blend-multiply"
              style={{ mixBlendMode: 'multiply' }}
            >
              <source src="/setting-research.mp4" type="video/mp4" />
              <img
                src="/setting-research-poster.png"
                alt="Setting Research Animation"
                className="w-full h-full max-h-[440px] object-contain mix-blend-multiply"
                style={{ mixBlendMode: 'multiply' }}
              />
            </video>
          </motion.div>
        </div>
      </section>

      {/* Upcoming Event Banner - Two-Day Research Workshop */}
      <section className="py-16 bg-surface-subtle border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-surface-ink text-white rounded-2xl p-8 md:p-12 border border-stone-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-secondary mb-3">
                Upcoming Event · Registration Open
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-semibold text-white mb-3 leading-tight">
                Two-Day Research Workshop
              </h2>
              <p className="text-stone-300 text-base leading-relaxed">
                Complete the official DRID Two-Day Research Workshop Registration Form to reserve your seat and participate in the upcoming research capacity-building sessions.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0 w-full lg:w-auto">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLScokFHUhP3RemELhgB9Irz4IgYHYQnb0UBOvYADnaWreKXwmw/viewform?usp=preview"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button size="lg" className="w-full sm:w-auto bg-brand-primary hover:bg-brand-primary-dark text-white px-7 h-12 text-sm font-semibold rounded-lg transition-colors">
                  Register for Workshop <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </a>
              <Link to="/events" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent border-white/25 text-white hover:bg-white/10 hover:text-white px-7 h-12 text-sm font-semibold rounded-lg">
                  View Events <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Directorate Stats Section */}
      <section className="py-24 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="ds-kicker mb-3">Institutional Output</p>
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-brand-text">
              Directorate <span className="text-brand-primary italic">Metrics</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Ongoing Research Projects', value: '45+', icon: Microscope, accent: 'text-brand-primary bg-brand-primary-tint' },
              { label: 'Active Research Grants', value: '12+', icon: Award, accent: 'text-brand-secondary bg-orange-50' },
              { label: 'Internal Collaborations', value: '30+', icon: Users, accent: 'text-brand-primary bg-brand-primary-tint' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-surface-canvas p-8 rounded-2xl border border-stone-200 flex flex-col items-center text-center"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${stat.accent}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <span className="text-4xl md:text-5xl font-mono font-semibold text-brand-text mb-2 tabular-nums tracking-tight">
                  {stat.value}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-500">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-surface-subtle border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 bg-white p-10 md:p-12 rounded-2xl border border-stone-200">
              <div className="bg-brand-primary-tint w-14 h-14 rounded-xl flex items-center justify-center mb-8">
                <Target className="h-7 w-7 text-brand-primary" />
              </div>
              <p className="ds-kicker mb-2">Mandate</p>
              <h3 className="text-3xl font-display font-semibold mb-4 text-brand-text">Our Mission</h3>
              <p className="text-stone-600 text-lg leading-relaxed max-w-lg">
                To empower the Polytechnic community through strategic research, fostering innovation, and facilitating the transition of creative ideas into impactful technological solutions.
              </p>
            </div>

            <div className="md:col-span-5 bg-surface-ink p-10 md:p-12 rounded-2xl border border-stone-800 text-white">
              <div className="bg-white/10 w-14 h-14 rounded-xl flex items-center justify-center mb-8">
                <Eye className="h-7 w-7 text-brand-secondary" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-secondary mb-2">Direction</p>
              <h3 className="text-3xl font-display font-semibold mb-4 text-white">Our Vision</h3>
              <p className="text-stone-300 text-lg leading-relaxed">
                To be the driving force for scientific discovery, academic excellence, and sustainable technological advancement at Federal Polytechnic Ukana and beyond.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Director's Mission Statement */}
      <section className="py-24 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full max-w-md mx-auto lg:mx-0 shrink-0"
            >
              <Link to="/director" className="block group rounded-2xl overflow-hidden border border-stone-200 bg-white hover:border-brand-primary/50 transition-colors">
                <div className="aspect-[4/5] overflow-hidden bg-stone-100">
                  <img
                    src="https://fedpolyukana.edu.ng/wp-content/uploads/2024/08/DR-ALOYSIUS.jpg"
                    alt="Dr. Daniel Aniekan Aloysius"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6 border-t border-stone-200 bg-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-primary mb-1">
                    Ag. Director · CLN, FIIKM
                  </p>
                  <h3 className="text-xl font-display font-semibold text-brand-text group-hover:text-brand-primary transition-colors">
                    Dr. Daniel Aniekan Aloysius
                  </h3>
                </div>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <Quote className="h-12 w-12 text-brand-primary/20 mb-6" />
              <p className="ds-kicker mb-3">Leadership Statement</p>
              <h2 className="text-3xl md:text-5xl font-display font-semibold text-brand-text mb-8 leading-tight">
                Driving <span className="text-brand-primary">Innovation</span> &amp; Excellence
              </h2>
              <div className="space-y-6 text-lg text-stone-600 leading-relaxed max-w-xl">
                <p>
                  “The Directorate of Research and Innovation Development (DRID) is committed to transforming Federal Polytechnic Ukana into a hub of scientific discovery and technical advancement.”
                </p>
                <p>
                  Our goal is to foster a culture of research that addresses national challenges and provides self-reliant solutions through innovation-powered frameworks.
                </p>
              </div>
              <div className="mt-10 pt-8 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex flex-col">
                  <span className="font-display text-2xl font-semibold text-brand-text italic">Dr. D. A. Aloysius</span>
                  <span className="text-xs font-medium text-stone-500 mt-1">
                    Ag. Director of Research, Innovation and Development
                  </span>
                </div>
                <Link to="/director">
                  <Button className="bg-brand-primary hover:bg-brand-primary-dark text-white px-6 h-12 rounded-lg font-semibold transition-colors">
                    View Director Profile <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Strategic Pillars */}
      <section className="py-24 bg-surface-canvas border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                tag: '01 · Our Vision',
                icon: Globe,
                title: 'Research Excellence',
                desc: 'To be a premier directorate providing high-impact research solutions for national and global development.'
              },
              {
                tag: '02 · Our Mission',
                icon: Target,
                title: 'Driving Innovation',
                desc: 'To facilitate multidisciplinary research, innovation, and technological transfer within the polytechnic ecosystem.'
              },
              {
                tag: '03 · Our Core',
                icon: Heart,
                title: 'Scientific Integrity',
                desc: 'Upholding the highest standards of scientific ethics while pushing the boundaries of what is possible.'
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex flex-col border-t border-stone-300 pt-8"
              >
                <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-brand-primary mb-5">
                  {item.tag}
                </p>
                <item.icon className="h-7 w-7 text-brand-text mb-4" />
                <h3 className="text-2xl font-display font-semibold text-brand-text mb-3">{item.title}</h3>
                <p className="text-stone-600 leading-relaxed text-base">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Portal CTA */}
      <section className="py-20 bg-surface-ink text-white border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-secondary mb-3">Repository</p>
          <h2 className="text-3xl md:text-5xl font-display font-semibold text-white mb-5">Access Our Research Portal</h2>
          <p className="text-base md:text-lg text-stone-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Search, discover, and analyze peer-reviewed research publications, journals, and academic books from our institutional archive.
          </p>
          <Link to="/research-portal">
            <Button size="lg" className="bg-brand-primary hover:bg-brand-primary-dark text-white h-12 px-8 text-sm font-semibold rounded-lg">
              Go to Research Portal <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      <LatestPublications />

      {/* Collaborate CTA Section */}
      <section className="py-24 bg-surface-subtle border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-surface-ink rounded-2xl p-10 md:p-20 text-center text-white border border-stone-800">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-secondary mb-4">Partnerships</p>
            <h2 className="text-4xl md:text-6xl font-display font-semibold text-white mb-6 leading-tight">
              Collaborate <span className="text-brand-secondary italic">With</span> DRID
            </h2>
            <p className="text-base md:text-lg text-stone-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Join our network of researchers, innovators, and industry partners. Together, we are building the future of technical research.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact">
                <Button size="lg" className="bg-brand-primary hover:bg-brand-primary-dark text-white px-8 h-12 text-sm rounded-lg font-semibold">
                  Partner With Us
                </Button>
              </Link>
              <Link to="/publications">
                <Button size="lg" variant="outline" className="bg-transparent border-white/25 text-white hover:bg-white/10 hover:text-white px-8 h-12 text-sm rounded-lg font-semibold">
                  Research Archive
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Accreditation Partners */}
      <section className="py-16 bg-white border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-stone-400">
            {['NBTE Accredited', 'TETFund Partner', 'JAMB Approved', 'ITF Affiliated', 'FME Regulated'].map((partner) => (
              <div key={partner} className="text-center">
                <span className="font-display font-semibold text-lg tracking-tight text-stone-500 uppercase">{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section className="py-24 bg-surface-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <p className="ds-kicker mb-3">Stay Updated</p>
              <h2 className="text-4xl md:text-5xl font-display font-semibold text-brand-text mb-3">
                Latest <span className="text-brand-primary">News</span>
              </h2>
              <p className="text-base md:text-lg text-stone-600">
                Keep up with the latest announcements, academic updates, and campus life.
              </p>
            </div>
            <Link to="/news">
              <Button variant="outline" className="rounded-lg px-6 h-11 border-stone-300 text-brand-text hover:bg-stone-100 font-semibold text-sm">
                View All News <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {loadingNews ? (
            <div className="flex justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-brand-primary" />
            </div>
          ) : latestNews.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-stone-300">
              <p className="text-stone-500">No news items available at the moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestNews.map((news, i) => (
                <motion.div
                  key={news.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link to={`/news/${news.id}`} className="block h-full">
                    <Card className="group border border-stone-200 shadow-none hover:border-brand-primary/40 transition-colors overflow-hidden rounded-2xl h-full bg-white">
                      <div className="relative h-48 overflow-hidden bg-stone-100">
                        <img
                          src={resolveAssetUrl(news.image_url)}
                          alt={news.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            const img = e.target as HTMLImageElement;
                            if (img.src !== INSTITUTIONAL_MEDIA_FALLBACK) {
                              img.src = INSTITUTIONAL_MEDIA_FALLBACK;
                            }
                          }}
                        />
                      </div>
                      <CardHeader className="p-6 pb-2">
                        <div className="flex items-center text-xs font-mono text-stone-500 mb-2">
                          <Calendar className="h-3.5 w-3.5 mr-2 text-brand-primary" />
                          {new Date(news.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                        </div>
                        <h3 className="text-lg font-bold group-hover:text-brand-primary transition-colors leading-snug text-brand-text line-clamp-2">
                          {news.title}
                        </h3>
                      </CardHeader>
                      <CardContent className="p-6 pt-2">
                        <p className="text-sm text-stone-600 line-clamp-2">
                          {news.excerpt}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
