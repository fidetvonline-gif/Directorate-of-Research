import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { supabaseService } from '@/services/supabaseService';
import NewsDetail from './NewsDetail';
import { NewsPost } from '@/types';

export default function DynamicPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [post, setPost] = useState<NewsPost | null>(null);

  useEffect(() => {
    async function resolveRoute() {
      const path = location.pathname;
      const parts = path.split('/').filter(Boolean);
      const possibleSlug = parts[parts.length - 1];
      
      const searchParams = new URLSearchParams(location.search);
      const previewId = searchParams.get('p');
      
      try {
        const posts = await supabaseService.getNewsPaginated(1, 100);
        
        let foundPost = null;
        
        if (previewId) {
          foundPost = posts.find(p => p.id === previewId);
        }
        
        if (!foundPost && possibleSlug) {
          foundPost = posts.find(p => p.slug === possibleSlug || p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') === possibleSlug.toLowerCase());
        }
        
        if (foundPost) {
          setPost(foundPost);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    
    resolveRoute();
  }, [location, navigate]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-primary"></div>
      </div>
    );
  }

  if (post) {
    return <NewsDetail overridePost={post} />;
  }

  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-4xl font-bold text-brand-text mb-4">Page Not Found</h1>
      <p className="text-brand-text/60 mb-8">The page you are looking for does not exist or may have been moved.</p>
      <button onClick={() => navigate('/')} className="px-6 py-3 bg-brand-primary text-white rounded-full font-medium hover:bg-brand-primary/90 transition-colors">
        Return to Homepage
      </button>
    </div>
  );
}
