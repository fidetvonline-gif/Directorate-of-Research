import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Search, Award, FileText, ExternalLink, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';

export default function ResearchPortal() {
  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-brand-primary/10 text-brand-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <BookOpen className="w-4 h-4" />
            <span>DRID Research Repository</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display text-slate-900 mb-6">
            Institutional <span className="text-brand-primary">Research Portal</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Access peer-reviewed journals, conference papers, innovation grants, and scholarly works by faculty and researchers at Federal Polytechnic Ukana.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="border-slate-200 shadow-lg rounded-3xl bg-white p-6">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-6">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Publications & Journals</h3>
              <p className="text-slate-600 text-sm mb-6">Browse hundreds of open-access publications across engineering, technology, management, and sciences.</p>
              <Link to="/publications">
                <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl">View Publications</Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-lg rounded-3xl bg-white p-6">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-6">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Grants & Fellowships</h3>
              <p className="text-slate-600 text-sm mb-6">Discover internal and external research funding opportunities, TETFUND sponsorships, and fellowships.</p>
              <Link to="/grants">
                <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl">Explore Grants</Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-lg rounded-3xl bg-white p-6">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">FedPuka Journals</h3>
              <p className="text-slate-600 text-sm mb-6">Submit manuscripts and review editions published by the Directorate of Research, Innovation and Development.</p>
              <Link to="/fedpukajournals">
                <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl">Access Journals</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
