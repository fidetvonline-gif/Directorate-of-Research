import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { INSTITUTIONAL_MEDIA_FALLBACK } from '@/lib/utils';

export default function LatestPublications() {
  const fedpukaBooksAndJournals = [
    {
      id: 'fedpuka-01',
      title: 'FEDPUKA Journal of Science, Technology and Contemporary Studies',
      publisher: 'FEDPUKA Press',
      year: 2026,
      abstract: 'Peer-reviewed research focusing on technological integration, AI in learning institutions, and renewable energy technologies for sustainable development.',
      coverImage: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1200&auto=format&fit=crop',
      url: 'http://fedpukajournals.com/'
    },
    {
      id: 'fedpuka-02',
      title: 'Federal Polytechnic Ukana Academic Research Monograph & Books',
      publisher: 'FEDPUKA Repository',
      year: 2026,
      abstract: 'Official compiled monographs and books uploaded from fedpukajournals.com covering TVET, technical skills, and applied sciences.',
      coverImage: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1200&auto=format&fit=crop',
      url: 'http://fedpukajournals.com/'
    },
    {
      id: 'fedpuka-03',
      title: 'Journal of Applied Engineering and Innovation',
      publisher: 'FEDPUKA Journals',
      year: 2026,
      abstract: 'Advanced studies in IoT energy meters, agricultural automation, and mechatronics innovations across polytechnic laboratories.',
      coverImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop',
      url: 'http://fedpukajournals.com/'
    },
    {
      id: 'fedpuka-04',
      title: 'FEDPUKA Business & Entrepreneurial Studies Book',
      publisher: 'FEDPUKA Press',
      year: 2025,
      abstract: 'Explores economic opportunities, small-scale farming entrepreneurship, and financial management frameworks across Nigerian tertiary institutions.',
      coverImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop',
      url: 'http://fedpukajournals.com/'
    },
    {
      id: 'fedpuka-05',
      title: 'Journal of Computer Science & Digital Security',
      publisher: 'FEDPUKA Journals',
      year: 2026,
      abstract: 'Focuses on cybersecurity awareness, student digital safety practices, cloud networking, and software engineering methodologies.',
      coverImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop',
      url: 'http://fedpukajournals.com/'
    },
    {
      id: 'fedpuka-06',
      title: 'Technical Vocational Education and Training (TVET) Compendium',
      publisher: 'FEDPUKA Repository',
      year: 2024,
      abstract: 'An authoritative book compiling best practices in vocational skill acquisition, curriculum redesign, and practical laboratory training.',
      coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
      url: 'http://fedpukajournals.com/'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-4">
          <div>
            <p className="ds-kicker mb-3">fedpukajournals.com</p>
            <h2 className="text-4xl font-display font-semibold text-brand-text mb-3">Latest Journals &amp; Books</h2>
            <p className="text-stone-600">Discover ground-breaking research, books, and articles authored by our esteemed faculty members.</p>
          </div>
          <div className="flex gap-4">
            <Link to="/fedpukajournals">
              <Button className="bg-brand-secondary hover:bg-brand-secondary/90 text-white rounded-lg h-11 px-6 text-sm font-semibold">
                View All FEDPUKA Journals <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {fedpukaBooksAndJournals.map((pub) => (
            <Card key={pub.id} className="group border border-stone-200 shadow-none hover:border-brand-primary/40 transition-colors rounded-2xl overflow-hidden flex flex-col bg-white">
              <div className="relative h-48 overflow-hidden bg-stone-100">
                <img 
                  src={pub.coverImage} 
                  alt={pub.title} 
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
                <CardTitle className="text-lg leading-snug line-clamp-2 text-brand-text">{pub.title}</CardTitle>
                <p className="text-xs text-brand-primary font-semibold uppercase tracking-wider mt-1">{pub.year} • {pub.publisher}</p>
              </CardHeader>
              <CardContent className="p-6 pt-2 flex-1 flex flex-col justify-between">
                <p className="text-sm text-stone-600 line-clamp-3 mb-6 leading-relaxed">{pub.abstract}</p>
                <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                  <a 
                    href={pub.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-brand-secondary font-semibold text-xs uppercase tracking-wider flex items-center hover:underline"
                  >
                    Open on fedpukajournals.com <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
