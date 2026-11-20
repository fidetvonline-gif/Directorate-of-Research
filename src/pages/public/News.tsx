import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Calendar, Search, ArrowRight, Loader2, Tag, Newspaper } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { supabaseService } from '@/services/supabaseService';
import { NewsPost } from '@/types';
import { resolveAssetUrl, INSTITUTIONAL_MEDIA_FALLBACK } from '@/lib/utils';

export default function News() {
  const [news, setNews] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    let active = true;
    async function loadNews() {
      try {
        setLoading(true);
        const data = await supabaseService.getNews();
        if (active) {
          setNews(data);
        }
      } catch (err) {
        console.error('Failed to load news posts:', err);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    loadNews();
    return () => {
      active = false;
    };
  }, []);

  const categories = ['All', ...Array.from(new Set(news.map(p => p.category || 'General')))];

  const filteredNews = news.filter(item => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-28 lg:pt-36 pb-24 bg-white">
      {/* Header */}
      <section className="py-16 md:py-20 bg-slate-50/70 border-b border-gray-100 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-brand-primary font-bold uppercase tracking-[0.3em] text-xs mb-3">Bulletin &amp; Media</div>
            <h1 className="text-4xl md:text-6xl font-display font-black text-slate-900 mb-4">
              Latest News &amp; <span className="text-brand-primary italic">Announcements</span>
            </h1>
            <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Stay informed with official press releases, academic calendars, event highlights, and campus developments at Federal Polytechnic, Ukana.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-5 text-xs font-semibold ${
                  selectedCategory === cat
                    ? 'bg-brand-primary text-white hover:bg-green-800'
                    : 'border-gray-200 text-slate-600 hover:bg-gray-50'
                }`}
              >
                {cat}
              </Button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search news & notices..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-11 h-11 rounded-full border-gray-200 bg-gray-50/50 focus:bg-white text-sm"
            />
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <Loader2 className="h-10 w-10 animate-spin text-brand-primary mb-4" />
            <p className="text-slate-500 text-sm">Loading announcements...</p>
          </div>
        ) : filteredNews.length === 0 ? (
          <div className="text-center py-24 bg-gray-50 rounded-[2.5rem] border border-dashed border-gray-200 max-w-2xl mx-auto">
            <Newspaper className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-700 mb-2">No Articles Found</h3>
            <p className="text-slate-500 text-sm">
              No news announcements matched your query. Try clearing the filter or search term.
            </p>
            {selectedCategory !== 'All' || searchQuery ? (
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-6 rounded-full"
              >
                Reset Filters
              </Button>
            ) : null}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link to={`/news/${item.id}`} className="group block h-full">
                  <Card className="h-full flex flex-col border border-gray-100 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-white">
                    <div className="relative h-52 overflow-hidden bg-slate-100">
                      <img
                        src={resolveAssetUrl(item.image_url)}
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
                      {item.category && (
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-brand-primary/90 hover:bg-brand-primary text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
                            {item.category}
                          </Badge>
                        </div>
                      )}
                    </div>

                    <CardHeader className="p-6 pb-2">
                      <div className="flex items-center text-xs text-slate-400 mb-3">
                        <Calendar className="h-3.5 w-3.5 mr-1.5 text-brand-primary" />
                        {new Date(item.created_at).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </div>
                      <h3 className="text-xl font-bold font-display text-slate-900 group-hover:text-brand-primary transition-colors line-clamp-2 leading-snug">
                        {item.title}
                      </h3>
                    </CardHeader>

                    <CardContent className="p-6 pt-0 flex-1 flex flex-col justify-between">
                      <p className="text-sm text-slate-600 line-clamp-3 mb-6 leading-relaxed">
                        {item.excerpt}
                      </p>
                      <div className="flex items-center text-brand-primary font-bold text-sm group-hover:translate-x-1 transition-transform">
                        Read Full Story <ArrowRight className="ml-2 h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
