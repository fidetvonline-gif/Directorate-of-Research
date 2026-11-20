import React from 'react';
import { Link } from 'react-router-dom';
import { Map, ChevronRight } from 'lucide-react';

export default function Sitemap() {
  const sections = [
    {
      title: 'Main Navigation',
      links: [
        { label: 'Home', path: '/' },
        { label: 'About DRID', path: '/about' },
        { label: 'Admissions', path: '/admissions' },
        { label: 'Schools & Departments', path: '/schools' },
        { label: 'News & Notices', path: '/news' },
        { label: 'Events', path: '/events' },
        { label: 'Campus Gallery', path: '/gallery' },
      ]
    },
    {
      title: 'Research & Innovation',
      links: [
        { label: 'Research Portal', path: '/research-portal' },
        { label: 'Publications', path: '/publications' },
        { label: 'FedPuka Journals', path: '/fedpukajournals' },
        { label: 'Research Policy', path: '/research-policy' },
        { label: 'Grants & Funding', path: '/grants' },
        { label: 'Innovation Hub', path: '/innovation-hub' },
        { label: 'Intellectual Property', path: '/intellectual-property' },
        { label: 'Incubation Centre', path: '/incubation' },
      ]
    },
    {
      title: 'Portals & Services',
      links: [
        { label: 'Faculty Portal', path: '/faculty-portal' },
        { label: 'Student Support', path: '/support' },
        { label: 'Institutional Data', path: '/institutional-data' },
        { label: 'Campus Enterprises', path: '/enterprises' },
        { label: 'Giving / Donations', path: '/giving' },
        { label: 'Contact Us', path: '/contact' },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-brand-primary/10 text-brand-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            Site Index
          </span>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mt-4 mb-4">
            Website <span className="text-brand-primary">Sitemap</span>
          </h1>
          <p className="text-slate-600 text-lg">
            Quick directory to all pages, departments, portals, and resources across the Federal Polytechnic Ukana DRID platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sections.map((sec, i) => (
            <div key={i} className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-6 pb-3 border-b border-slate-100 flex items-center">
                <Map className="w-5 h-5 mr-2 text-brand-primary" />
                {sec.title}
              </h3>
              <ul className="space-y-3">
                {sec.links.map((lnk, j) => (
                  <li key={j}>
                    <Link to={lnk.path} className="text-slate-600 hover:text-brand-primary text-sm flex items-center group transition-colors">
                      <ChevronRight className="w-4 h-4 mr-2 text-slate-300 group-hover:text-brand-primary transition-colors" />
                      <span>{lnk.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
