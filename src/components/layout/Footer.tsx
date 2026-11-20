import { GraduationCap, Facebook, Twitter, Instagram, Mail, Phone, MapPin, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-surface-ink text-stone-400 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
          {/* Brand */}
          <div className="space-y-8">
            <div className="flex items-center space-x-3 text-white">
              <div className="bg-white p-1.5 rounded-xl">
                <img 
                  src="https://fedpolyukana.edu.ng/wp-content/uploads/2026/07/Logo-150x150-removebg-preview.png" 
                  alt="DRID Ukana Logo" 
                  className="h-8 w-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl tracking-tight uppercase leading-none">DRID Ukana</span>
                <span className="text-[8px] uppercase tracking-[0.3em] font-bold text-brand-primary mt-1">Research & Innovation</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400/80">
              The Directorate of Research and Innovation Development (DRID) coordinates intellectual discovery and technological advancement at Federal Polytechnic Ukana.
            </p>
            <div className="flex space-x-4">
              <a href="https://web.facebook.com/federalpolytechnicukana" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all"><Facebook className="h-5 w-5" /></a>
              <a href="https://web.facebook.com/share/g/18xKuj3ihj/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all" title="Facebook Group"><Users className="h-5 w-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all"><Instagram className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Directorate</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/about" className="hover:text-brand-accent transition-colors">About DRID</Link></li>
              <li><Link to="/research-policy" className="hover:text-brand-accent transition-colors">Research Policy</Link></li>
              <li><Link to="/research-portal" className="hover:text-brand-accent transition-colors">Research Portal</Link></li>
              <li><Link to="/grants" className="hover:text-brand-accent transition-colors">Grants & Funding</Link></li>
              <li><Link to="/publications" className="hover:text-brand-accent transition-colors">Publications</Link></li>
              <li><Link to="/innovation-hub" className="hover:text-brand-accent transition-colors">Innovation Hub</Link></li>
              <li><Link to="/contact" className="hover:text-brand-accent transition-colors">Help Desk</Link></li>
            </ul>
          </div>

          {/* Stakeholders */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Stakeholders</h3>
            <ul className="space-y-4 text-sm">
              <li><a href="https://www.tetfund.gov.ng/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition-colors">Tetfund</a></li>
              <li><a href="https://nbte.gov.ng/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition-colors">NBTE</a></li>
              <li><a href="https://education.gov.ng/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition-colors">Ministry of Education</a></li>
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Academics</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/academics/libraries" className="hover:text-brand-accent transition-colors">Libraries</Link></li>
              <li><Link to="/academics/research" className="hover:text-brand-accent transition-colors">Research</Link></li>
            </ul>
          </div>

          {/* Portals & Contact */}
          <div className="space-y-12">
            <div>
              <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Portals</h3>
              <ul className="space-y-4 text-sm">
                <li><Link to="/research-portal" className="hover:text-brand-accent transition-colors">DRID Research Portal</Link></li>
                <li><a href="https://teras.ng/login" target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition-colors">TERAS NG</a></li>
                <li><a href="https://www.tetfund.gov.ng/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition-colors">TETFund</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Contact Us</h3>
              <Link 
                to="/contact" 
                className="text-sm hover:text-brand-accent transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>

        </div>

        <div className="border-t border-white/5 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.3em] font-bold">
          <p>&copy; {new Date().getFullYear()} DRID Federal Polytechnic Ukana. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-8">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <a
              href="https://fidelissibe.fidetv.online/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-secondary hover:text-white transition-colors"
            >
              Powered by Fidetvmedia Studio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
