import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, BookOpen, Download, ExternalLink, Calendar, User, Building, Tag, Hash, FileText, ChevronDown, Quote, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PUBLICATIONS_DATA, Publication } from '@/data/publications';
import { Link } from 'react-router-dom';

const CitationsModal = ({ pub, onClose }: { pub: Publication; onClose: () => void }) => {
  const [copiedFormat, setCopiedFormat] = useState<string | null>(null);

  const citations = {
    APA: `${pub.authors.join(', ')} (${pub.year}). ${pub.title}. ${pub.journal || pub.conference}${pub.volume ? `, ${pub.volume}` : ''}${pub.issue ? `(${pub.issue})` : ''}, ${pub.pages || ''}.`,
    MLA: `${pub.authors[0]}, et al. "${pub.title}." ${pub.journal || pub.conference}, vol. ${pub.volume || 'N/A'}, no. ${pub.issue || 'N/A'}, ${pub.year}, pp. ${pub.pages || 'N/A'}.`,
    IEEE: `${pub.authors.map(a => {
      const parts = a.split(', ');
      return parts.length > 1 ? `${parts[1].charAt(0)}. ${parts[0]}` : a;
    }).join(', ')}, "${pub.title}," ${pub.journal || pub.conference}, vol. ${pub.volume || 'N/A'}, no. ${pub.issue || 'N/A'}, pp. ${pub.pages || 'N/A'}, ${pub.year}.`
  };

  const copyToClipboard = (text: string, format: string) => {
    navigator.clipboard.writeText(text);
    setCopiedFormat(format);
    setTimeout(() => setCopiedFormat(null), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-3xl p-8 max-w-2xl w-full shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-display font-bold text-brand-text">Cite Publication</h3>
          <Button variant="ghost" size="sm" onClick={onClose} className="rounded-full">✕</Button>
        </div>
        
        <div className="space-y-6">
          {Object.entries(citations).map(([format, text]) => (
            <div key={format} className="relative group">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">{format} Style</span>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => copyToClipboard(text, format)}
                  className="h-8 text-[10px] font-bold"
                >
                  {copiedFormat === format ? 'Copied!' : 'Copy Citation'}
                </Button>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-sm text-brand-text/80 font-mono leading-relaxed">
                {text}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function Publications() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [showCitationFor, setShowCitationFor] = useState<Publication | null>(null);

  const departments = useMemo(() => ['All', ...Array.from(new Set(PUBLICATIONS_DATA.map(p => p.department)))], []);
  const years = useMemo(() => ['All', ...Array.from(new Set(PUBLICATIONS_DATA.map(p => p.year.toString()))).sort((a, b) => b.localeCompare(a))], []);
  const types = useMemo(() => ['All', ...Array.from(new Set(PUBLICATIONS_DATA.map(p => p.type)))], []);

  const filteredPublications = useMemo(() => {
    return PUBLICATIONS_DATA.filter(pub => {
      const matchesSearch = 
        pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pub.authors.some(a => a.toLowerCase().includes(searchQuery.toLowerCase())) ||
        pub.abstract.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pub.keywords.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesDept = selectedDept === 'All' || pub.department === selectedDept;
      const matchesYear = selectedYear === 'All' || pub.year.toString() === selectedYear;
      const matchesType = selectedType === 'All' || pub.type === selectedType;

      return matchesSearch && matchesDept && matchesYear && matchesType;
    }).sort((a, b) => {
      if (sortBy === 'newest') return b.year - a.year;
      if (sortBy === 'oldest') return a.year - b.year;
      if (sortBy === 'alphabetical') return a.title.localeCompare(b.title);
      return 0;
    });
  }, [searchQuery, selectedDept, selectedYear, selectedType, sortBy]);

  const stats = {
    total: PUBLICATIONS_DATA.length,
    authors: new Set(PUBLICATIONS_DATA.flatMap(p => p.authors)).size,
    depts: new Set(PUBLICATIONS_DATA.map(p => p.department)).size,
    recent: PUBLICATIONS_DATA.filter(p => p.year >= 2022).length
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Editorial Header */}
      <section className="pt-48 pb-24 lg:pt-56 lg:pb-32 bg-white text-brand-text relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <div className="flex items-center space-x-3 mb-8">
              <Link to="/academics/research" className="flex items-center space-x-2 text-brand-primary hover:text-brand-primary/80 transition-colors">
                <ArrowLeft className="h-4 w-4" />
                <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Back to Research</span>
              </Link>
            </div>
            <h1 className="text-display text-6xl md:text-8xl lg:text-9xl mb-8 leading-[0.85]">
              Publications <br /> <span className="text-brand-primary italic">Repository</span>
            </h1>
            <p className="text-2xl text-brand-text/60 leading-relaxed font-light mb-12">
              Browse through verified scholarly works and technical innovations authored by the faculty and researchers of Federal Polytechnic Ukana.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: 'Total Works', value: stats.total, icon: BookOpen },
                { label: 'Verified Authors', value: stats.authors, icon: User },
                { label: 'Departments', value: stats.depts, icon: Building },
                { label: 'New in 2024', value: stats.recent, icon: Calendar }
              ].map((stat, i) => (
                <div key={i} className="group">
                  <div className="flex items-center space-x-3 mb-2">
                    <stat.icon className="h-4 w-4 text-brand-primary" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-text/40 group-hover:text-brand-primary transition-colors">{stat.label}</span>
                  </div>
                  <p className="text-4xl font-display font-bold text-brand-text">{stat.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Repository Main Area */}
      <section className="py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Sidebar Filters */}
            <aside className="w-full lg:w-80 space-y-12">
              <div className="sticky top-32">
                <div className="mb-12">
                  <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-brand-text mb-6">Search</h3>
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-text/30" />
                    <Input
                      placeholder="Title, author, keyword..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-12 h-14 rounded-2xl bg-gray-50 border-transparent focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-brand-text mb-4">Department</h3>
                    <div className="flex flex-wrap gap-2">
                      {departments.map(dept => (
                        <button
                          key={dept}
                          onClick={() => setSelectedDept(dept)}
                          className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all ${
                            selectedDept === dept 
                              ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20' 
                              : 'bg-gray-50 text-brand-text/40 hover:bg-gray-100'
                          }`}
                        >
                          {dept}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-brand-text mb-4">Year</h3>
                    <div className="flex flex-wrap gap-2">
                      {years.map(year => (
                        <button
                          key={year}
                          onClick={() => setSelectedYear(year)}
                          className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all ${
                            selectedYear === year 
                              ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20' 
                              : 'bg-gray-50 text-brand-text/40 hover:bg-gray-100'
                          }`}
                        >
                          {year}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-brand-text mb-4">Sort By</h3>
                    <select 
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full h-12 bg-gray-50 rounded-xl px-4 text-xs font-bold text-brand-text/60 focus:outline-none border-none"
                    >
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                      <option value="alphabetical">Alphabetical (A-Z)</option>
                    </select>
                  </div>
                </div>
              </div>
            </aside>

            {/* Publication List */}
            <div className="flex-1 space-y-8">
              <div className="flex justify-between items-center mb-12">
                <p className="text-sm text-brand-text/40 italic">Showing {filteredPublications.length} verified publications</p>
              </div>

              <AnimatePresence mode="popLayout">
                {filteredPublications.length > 0 ? (
                  <div className="grid grid-cols-1 gap-12">
                    {filteredPublications.map((pub, i) => (
                      <motion.div
                        key={pub.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ delay: i * 0.05 }}
                        className="group bg-white rounded-[3rem] border border-gray-100 hover:border-brand-primary/20 transition-all hover:shadow-2xl hover:shadow-brand-primary/5 overflow-hidden"
                      >
                        <div className="flex flex-col lg:flex-row">
                          {/* Cover Photo */}
                          <div className="lg:w-72 h-64 lg:h-auto relative overflow-hidden shrink-0 bg-gray-50">
                            <img 
                              src={pub.coverImage} 
                              alt={pub.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=2073&auto=format&fit=crop';
                              }}
                            />
                            <div className="absolute inset-0 bg-brand-text/20 group-hover:bg-brand-text/10 transition-colors" />
                            <div className="absolute top-6 left-6">
                              <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-brand-text text-[10px] font-bold uppercase tracking-widest shadow-sm">
                                {pub.type}
                              </span>
                            </div>
                          </div>

                          <div className="flex-1 p-8 lg:p-12">
                            <div className="flex flex-col lg:flex-row justify-between gap-8 mb-8">
                              <div className="flex-1">
                                <div className="flex items-center space-x-3 mb-4">
                                  <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest">
                                    {pub.researchArea}
                                  </span>
                                  <span className="text-brand-text/20">•</span>
                                  <span className="text-[10px] font-bold text-brand-text/30 uppercase tracking-widest">
                                    {pub.journal || pub.conference || 'Verified Repository'}
                                  </span>
                                </div>
                                <Link to={`/publications/${pub.id}`}>
                                  <h3 className="text-2xl lg:text-3xl font-display font-bold text-brand-text mb-4 group-hover:text-brand-primary transition-colors leading-tight">
                                    {pub.title}
                                  </h3>
                                </Link>
                                <div className="flex flex-wrap gap-4 text-sm text-brand-text/60">
                                  <div className="flex items-center space-x-2">
                                    <User className="h-4 w-4 text-brand-primary" />
                                    <span className="font-medium">{pub.authors.join(', ')}</span>
                                  </div>
                                  <div className="flex items-center space-x-2 border-l border-gray-200 pl-4">
                                    <Building className="h-4 w-4 text-brand-secondary" />
                                    <span>{pub.department}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex lg:flex-col items-center lg:items-end justify-between lg:justify-start gap-4">
                                <div className="text-right">
                                  <p className="text-2xl font-display font-bold text-brand-text">{pub.year}</p>
                                  <p className="text-[10px] font-bold uppercase tracking-widest text-brand-text/30">Pub Year</p>
                                </div>
                              </div>
                            </div>

                            <div className="mb-10">
                              <p className="text-brand-text/60 text-sm leading-relaxed line-clamp-2">
                                {pub.abstract}
                              </p>
                            </div>

                            <div className="pt-8 border-t border-gray-100 flex flex-wrap items-center justify-between gap-6">
                              <div className="flex flex-wrap gap-4">
                                <Button variant="outline" className="rounded-xl border-gray-200 h-12 px-6 text-xs font-bold" asChild>
                                  <Link to={`/publications/${pub.id}`}>
                                    Read Analysis
                                  </Link>
                                </Button>
                                <Button variant="outline" className="rounded-xl border-gray-200 h-12 px-6 text-xs font-bold" onClick={() => setShowCitationFor(pub)}>
                                  <Quote className="mr-2 h-4 w-4" /> Cite
                                </Button>
                                <Button variant="outline" className="rounded-xl border-gray-200 h-12 px-6 text-xs font-bold" asChild>
                                  <a href={pub.url} target="_blank" rel="noopener noreferrer">
                                    <ExternalLink className="mr-2 h-4 w-4" /> Publisher
                                  </a>
                                </Button>
                              </div>
                              
                              {pub.doi && (
                                <div className="flex items-center space-x-2 text-[10px] font-mono text-brand-text/40">
                                  <Hash className="h-3 w-3" />
                                  <span>DOI: {pub.doi}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-32 text-center"
                  >
                    <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-8">
                      <Search className="h-10 w-10 text-brand-text/10" />
                    </div>
                    <h4 className="text-2xl font-display font-bold text-brand-text mb-4">No verified publications found</h4>
                    <p className="text-brand-text/40 max-w-sm">We couldn't find any publications matching your current search or filter criteria.</p>
                    <Button 
                      variant="link" 
                      className="mt-6 text-brand-primary font-bold"
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedDept('All');
                        setSelectedYear('All');
                        setSelectedType('All');
                      }}
                    >
                      Clear all filters
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showCitationFor && (
          <CitationsModal 
            pub={showCitationFor} 
            onClose={() => setShowCitationFor(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
