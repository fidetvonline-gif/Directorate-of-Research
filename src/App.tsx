/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Home from '@/pages/public/Home';
import About from '@/pages/public/About';
import Admissions from '@/pages/public/Admissions';
import News from '@/pages/public/News';
import NewsNotices from '@/pages/public/NewsNotices';
import Events from '@/pages/public/Events';
import InstitutionalData from '@/pages/public/InstitutionalData';
import PlaceholderPage from '@/components/layout/PlaceholderPage';

import ResearchPolicy from '@/pages/public/ResearchPolicy';
import Grants from '@/pages/public/Grants';
import InnovationHub from '@/pages/public/InnovationHub';
import Products from '@/pages/public/Products';
import IntellectualProperty from '@/pages/public/IntellectualProperty';
import Incubation from '@/pages/public/Incubation';
import ResearchPortal from '@/pages/public/ResearchPortal';
import Support from '@/pages/public/Support';
import Contact from '@/pages/public/Contact';
import Sitemap from '@/pages/public/Sitemap';
import Schools from '@/pages/public/Schools';
import Apply from '@/pages/public/Apply';
import AdmissionsRequirements from '@/pages/public/AdmissionsRequirements';
import FacultyPortal from '@/pages/public/FacultyPortal';
import Privacy from '@/pages/public/Privacy';
import Terms from '@/pages/public/Terms';
import NewsDetail from '@/pages/public/NewsDetail';
import Gallery from '@/pages/public/Gallery';
import Publications from '@/pages/public/Publications';
import PublicationDetail from '@/pages/public/PublicationDetail';
import FedPukaJournals from '@/pages/public/FedPukaJournals';
import Giving from '@/pages/public/Giving';
import Enterprises from '@/pages/public/Enterprises';
import DynamicPage from '@/pages/public/DynamicPage';
import DirectorProfile from '@/pages/public/DirectorProfile';
import React, { useEffect } from 'react';

// Academics Pages
import Libraries from '@/pages/public/academics/Libraries';
import Research from '@/pages/public/academics/Research';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
        <Route path="/director" element={<PublicLayout><DirectorProfile /></PublicLayout>} />
        <Route path="/about/director" element={<PublicLayout><DirectorProfile /></PublicLayout>} />
        <Route path="/admissions" element={<PublicLayout><Admissions /></PublicLayout>} />
        <Route path="/schools" element={<PublicLayout><Schools /></PublicLayout>} />
        
        {/* Academics Dropdown Routes (legacy or internal) */}
        <Route path="/academics/schools" element={<PublicLayout><Schools /></PublicLayout>} />
        <Route path="/academics/libraries" element={<PublicLayout><Libraries /></PublicLayout>} />
        <Route path="/academics/research" element={<PublicLayout><Research /></PublicLayout>} />
        <Route path="/news" element={<PublicLayout><News /></PublicLayout>} />
        <Route path="/notices" element={<PublicLayout><NewsNotices /></PublicLayout>} />
        <Route path="/events" element={<PublicLayout><Events /></PublicLayout>} />

        <Route path="/news/:id" element={<PublicLayout><NewsDetail /></PublicLayout>} />
        <Route path="/gallery" element={<PublicLayout><Gallery /></PublicLayout>} />
        <Route path="/publications" element={<PublicLayout><Publications /></PublicLayout>} />
        <Route path="/publications/:id" element={<PublicLayout><PublicationDetail /></PublicLayout>} />
        <Route path="/fedpukajournals" element={<PublicLayout><FedPukaJournals /></PublicLayout>} />
        <Route path="/research-policy" element={<PublicLayout><ResearchPolicy /></PublicLayout>} />
        <Route path="/grants" element={<PublicLayout><Grants /></PublicLayout>} />
        <Route path="/innovation-hub" element={<PublicLayout><InnovationHub /></PublicLayout>} />
        <Route path="/products" element={<PublicLayout><Products /></PublicLayout>} />
        <Route path="/ip" element={<PublicLayout><IntellectualProperty /></PublicLayout>} />
        <Route path="/incubation" element={<PublicLayout><Incubation /></PublicLayout>} />
        <Route path="/research-portal" element={<PublicLayout><ResearchPortal /></PublicLayout>} />
        <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
        <Route path="/support" element={<PublicLayout><Support /></PublicLayout>} />
        <Route path="/sitemap" element={<PublicLayout><Sitemap /></PublicLayout>} />
        <Route path="/academics/schools" element={<PublicLayout><Schools /></PublicLayout>} />
        <Route path="/admissions/requirements" element={<PublicLayout><AdmissionsRequirements /></PublicLayout>} />
        <Route path="/admissions/apply" element={<PublicLayout><Apply /></PublicLayout>} />
        <Route path="/portals" element={<PublicLayout><FacultyPortal /></PublicLayout>} />
        
        {/* New Navigation Routes */}
        <Route path="/giving/data" element={<PublicLayout><InstitutionalData /></PublicLayout>} />
        <Route path="/giving/:slug" element={<PublicLayout><Giving /></PublicLayout>} />
        <Route path="/enterprises/:slug" element={<PublicLayout><Enterprises /></PublicLayout>} />
        
        <Route path="/privacy" element={<PublicLayout><Privacy /></PublicLayout>} />
        <Route path="/terms" element={<PublicLayout><Terms /></PublicLayout>} />
        {/* Catch-all for slug routes and 404s */}
        <Route path="*" element={<PublicLayout><DynamicPage /></PublicLayout>} />
      </Routes>
      <Toaster position="top-right" />
    </Router>
  );
}



