import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { supabaseService } from '@/services/supabaseService';
import { Publication } from '@/types';
import { 
  ArrowLeft, ExternalLink, Download, User, Building, 
  Calendar, BookOpen, Tag, Hash, Quote, Share2, 
  CheckCircle2, FileText, Bookmark, Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import CitationChart from '@/components/publications/CitationChart';

export default function PublicationDetail() {
  const { id } = useParams();
  const [copied, setCopied] = useState(false);
  const [pub, setPub] = useState<Publication | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      supabaseService.getPublicationById(id).then(p => {
        setPub(p);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) return <div>Loading...</div>;

  if (!pub) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-display font-bold text-brand-text mb-4">Publication not found</h2>
        <Link to="/publications">
          <Button variant="outline" className="rounded-xl">Back to Repository</Button>
        </Link>
      </div>
    );
  }

  const citations = {
    APA: `${pub.authors.join(', ')} (${pub.year}). ${pub.title}. ${pub.journal || pub.conference}${pub.volume ? `, ${pub.volume}` : ''}${pub.issue ? `(${pub.issue})` : ''}, ${pub.pages || ''}.`,
    MLA: `${pub.authors[0]}, et al. "${pub.title}." ${pub.journal || pub.conference}, vol. ${pub.volume || 'N/A'}, no. ${pub.issue || 'N/A'}, ${pub.year}, pp. ${pub.pages || 'N/A'}.`,
    IEEE: `${pub.authors.map(a => {
      const parts = a.split(', ');
      return parts.length > 1 ? `${parts[1].charAt(0)}. ${parts[0]}` : a;
    }).join(', ')}, "${pub.title}," ${pub.journal || pub.conference}, vol. ${pub.volume || 'N/A'}, no. ${pub.issue || 'N/A'}, pp. ${pub.pages || 'N/A'}, ${pub.year}.`
  };

  const copyCitation = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="pt-48 pb-12 lg:pt-56 lg:pb-24 border-b border-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
              <div className="lg:col-span-2">
                <Link to="/publications" className="inline-flex items-center space-x-2 text-brand-primary hover:text-brand-primary/80 transition-colors mb-12">
                  <ArrowLeft className="h-4 w-4" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Back to Repository</span>
                </Link>

                <div className="flex items-center space-x-3 mb-6">
                  <span className="px-4 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-[10px] font-bold uppercase tracking-widest">
                    {pub.type}
                  </span>
                  <div className="flex items-center space-x-2 text-green-600">
                    <CheckCircle2 className="h-4 w-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Verified Institutional Research</span>
                  </div>
                </div>

                <h1 className="text-4xl md:text-6xl font-display font-bold text-brand-text mb-8 leading-tight">
                  {pub.title}
                </h1>

                <div className="flex flex-wrap gap-8 items-center">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-brand-text/5 flex items-center justify-center">
                      <User className="h-5 w-5 text-brand-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-brand-text">{pub.authors.join(', ')}</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-brand-text/30">Primary Investigators</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 border-l border-gray-100 pl-8">
                    <div className="w-10 h-10 rounded-full bg-brand-text/5 flex items-center justify-center">
                      <Building className="h-5 w-5 text-brand-secondary" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-brand-text">{pub.department}</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-brand-text/30">Institutional Department</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="block">
                <div className="aspect-[3/4] lg:aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-gray-50 flex items-center justify-center group relative">
                  <img 
                    src={pub.coverImage} 
                    alt="Publication Cover"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=2073&auto=format&fit=crop';
                    }}
                  />
                  <div className="absolute inset-0 bg-brand-text/10 mix-blend-multiply" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">
            {/* Main Details */}
            <div className="lg:col-span-2 space-y-16">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.4em] text-brand-primary mb-8 flex items-center">
                  <FileText className="h-4 w-4 mr-3" /> Abstract
                </h3>
                <div className="prose prose-lg max-w-none">
                  <p className="text-xl text-brand-text/70 leading-relaxed font-light italic">
                    "{pub.abstract}"
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12 border-t border-gray-100">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.4em] text-brand-primary mb-6">Metadata</h3>
                  <dl className="space-y-4">
                    {[
                      { label: 'Journal/Conference', value: pub.journal || pub.conference },
                      { label: 'Publication Year', value: pub.year },
                      { label: 'Publisher', value: pub.publisher },
                      { label: 'Volume/Issue', value: pub.volume ? `${pub.volume} (${pub.issue || 'N/A'})` : 'N/A' },
                      { label: 'Pages', value: pub.pages || 'N/A' },
                      { label: 'DOI', value: pub.doi || 'Not Available', mono: true }
                    ].map((item, i) => (
                      <div key={i} className="flex justify-between items-center py-3 border-b border-gray-50">
                        <dt className="text-[10px] font-bold uppercase tracking-widest text-brand-text/30">{item.label}</dt>
                        <dd className={`text-sm font-bold text-brand-text ${item.mono && item.value !== 'Not Available' ? 'font-mono' : ''}`}>
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  {!pub.doi && (
                    <div className="mt-4 p-4 bg-amber-50 rounded-xl border border-amber-100 flex items-start space-x-3">
                      <Info className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
                      <p className="text-[10px] text-amber-800 leading-relaxed font-medium">
                        Digital Object Identifier (DOI) not found for this entry. You can access the full work via the direct publisher link provided in the sidebar.
                      </p>
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.4em] text-brand-primary mb-6">Keywords</h3>
                  <div className="flex flex-wrap gap-2">
                    {pub.keywords.map(kw => (
                      <span key={kw} className="px-4 py-2 rounded-xl bg-gray-50 text-[10px] font-bold text-brand-text/50 uppercase tracking-widest border border-gray-100">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Citations section */}
              <div className="pt-12 border-t border-gray-100">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xs font-bold uppercase tracking-[0.4em] text-brand-primary">Automated Citations</h3>
                  {copied && <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest">Citation Copied!</span>}
                </div>
                <div className="space-y-4">
                  {Object.entries(citations).map(([format, text]) => (
                    <div key={format} className="group relative bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:border-brand-primary/20 transition-all">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-text/30">{format} Style</span>
                        <button 
                          onClick={() => copyCitation(text)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold text-brand-primary uppercase tracking-widest flex items-center"
                        >
                          <Quote className="h-3 w-3 mr-1" /> Copy
                        </button>
                      </div>
                      <p className="text-sm font-mono text-brand-text/80 leading-relaxed">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions Sidebar */}
            <aside className="space-y-8">
              <div className="bg-brand-text text-white p-8 lg:p-12 rounded-[3rem] sticky top-32">
                <h4 className="text-xl font-display font-bold mb-8 italic">Access <span className="text-brand-primary">Research</span></h4>
                <div className="space-y-4">
                  <CitationChart pub={pub} />
                  {pub.url && (
                    <Button className="w-full h-16 bg-brand-primary hover:bg-brand-primary/90 text-white rounded-2xl font-bold uppercase tracking-widest" asChild>
                      <a href={pub.url} target="_blank" rel="noopener noreferrer">
                        Visit Publisher <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  )}
                  {pub.doi && (
                    <Button variant="outline" className="w-full h-16 border-white/20 hover:bg-white/5 text-white rounded-2xl font-bold uppercase tracking-widest" asChild>
                      <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer">
                        Access via DOI <Hash className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  )}
                  {!pub.doi && !pub.url && (
                    <div className="p-4 bg-white/5 rounded-2xl text-center">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Digital access pending</p>
                    </div>
                  )}
                  <Button variant="ghost" className="w-full h-16 text-white/60 hover:text-white hover:bg-white/5 rounded-2xl font-bold uppercase tracking-widest">
                    <Download className="ml-2 h-4 w-4" /> Request PDF
                  </Button>
                </div>
                <p className="mt-8 text-[10px] text-white/40 uppercase tracking-[0.2em] leading-relaxed">
                  Copyright notice: Full-text access is subject to publisher licensing. metadata provided by DRID Federal Polytechnic Ukana.
                </p>

                <div className="mt-12 pt-12 border-t border-white/10 space-y-6">
                  <div className="flex items-center space-x-3">
                    <Bookmark className="h-4 w-4 text-brand-primary" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Save to Library</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Share2 className="h-4 w-4 text-brand-primary" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Share Research</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Info className="h-4 w-4 text-brand-primary" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Report Error</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
