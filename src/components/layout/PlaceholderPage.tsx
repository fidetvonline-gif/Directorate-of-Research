import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function PlaceholderPage() {
  return (
    <div className="min-h-screen py-32 px-4 flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-display font-bold text-slate-900 mb-4">Page Under Development</h1>
      <p className="text-slate-600 max-w-md mb-8">This page is currently being updated with live institutional data and resources from Federal Polytechnic Ukana.</p>
      <Link to="/">
        <Button className="bg-brand-primary text-white rounded-2xl px-8 h-12 font-bold">Return Home</Button>
      </Link>
    </div>
  );
}
