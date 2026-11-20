import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Calendar, 
  User, 
  Tag, 
  ArrowLeft, 
  Share2, 
  Clock,
  ChevronRight,
  Loader2,
  Copy,
  Check,
  Facebook,
  Twitter,
  Send
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { supabaseService } from '@/services/supabaseService';
import { NewsPost } from '@/types';
import { resolveAssetUrl, sanitizeArticleHtml, INSTITUTIONAL_MEDIA_FALLBACK } from '@/lib/utils';

export default function NewsDetail({ overridePost }: { overridePost?: NewsPost }) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<NewsPost | null>(overridePost ?? null);
  const [recentNews, setRecentNews] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(!overridePost);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadPost() {
      if (overridePost) {
        setPost(overridePost);
        try {
          const allNews = await supabaseService.getNewsPaginated(1, 10);
          if (active) {
            setRecentNews(allNews.filter(n => n.id !== overridePost.id).slice(0, 4));
          }
        } catch (error) {
          console.error("Failed to load recent news:", error);
        } finally {
          if (active) setLoading(false);
        }
        return;
      }
      if (!id) {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const [found, allNews] = await Promise.all([
          supabaseService.getNewsPost(id),
          supabaseService.getNewsPaginated(1, 10)
        ]);
        if (active) {
          setPost(found);
          setRecentNews(allNews.filter(n => n.id !== id).slice(0, 4));
        }
      } catch (error) {
        console.error("Failed to load news post:", error);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }
    loadPost();
    return () => {
      active = false;
    };
  }, [id, overridePost]);

  const handleShare = async (platform?: string) => {
    const url = window.location.href;
    const text = post?.title || 'Check out this news from Federal Polytechnic Ukana';

    if (platform === 'whatsapp') {
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
      return;
    }

    if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
      return;
    }

    if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
      return;
    }

    // Native share fallback
    if (navigator.share && !platform) {
      try {
        await navigator.share({
          title: post?.title,
          text: post?.category,
          url: url,
        });
        return;
      } catch (err) {
        // If aborted, we just ignore it or fall back to copy
        if ((err as Error).name !== 'AbortError') {
          console.error('Error sharing:', err);
        }
      }
    }

    // Default to copy link
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-brand-primary" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-3xl font-bold text-brand-text mb-4">Post Not Found</h2>
        <p className="text-brand-text/60 mb-8">The news article you are looking for does not exist or has been removed.</p>
        <Link to="/news">
          <Button className="bg-brand-primary text-white px-8 h-12 rounded-xl">
            Back to News
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-24 pt-32 lg:pt-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Header */}
        <div className="relative h-[50vh] min-h-[400px] overflow-hidden rounded-2xl border border-stone-200 mb-12">
          <img 
            src={resolveAssetUrl(post.image_url)} 
            alt={post.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            onError={(e) => {
              const img = e.target as HTMLImageElement;
              if (img.src !== INSTITUTIONAL_MEDIA_FALLBACK) {
                img.src = INSTITUTIONAL_MEDIA_FALLBACK;
              }
            }}
          />
          <div className="absolute inset-0 bg-stone-950/60" />
          
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Link to="/news" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors group">
                  <ArrowLeft className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform" /> Back to News
                </Link>
                <Badge className="bg-brand-secondary text-white border-none mb-6 px-4 py-1">
                  {post.category}
                </Badge>
                <h1 className="text-4xl md:text-6xl font-display text-white mb-8 leading-tight">
                  {post.title}
                </h1>
                
                <div className="flex flex-wrap items-center gap-6 text-white/80 text-sm">
                  <div className="flex items-center">
                    <Calendar className="mr-2 h-4 w-4" />
                    {new Date(post.created_at).toLocaleDateString(undefined, { dateStyle: 'long' })}
                  </div>
                  <div className="flex items-center">
                    <User className="mr-2 h-4 w-4" />
                    Admin
                  </div>
                  <div className="flex items-center">
                    <Clock className="mr-2 h-4 w-4" />
                    5 min read
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-4xl mx-auto relative z-10">
          <Card className="border border-stone-200 shadow-sm rounded-2xl overflow-hidden -mt-20 bg-white">
            <CardContent className="p-8 md:p-16">
              <div 
                className="prose prose-lg max-w-none text-brand-text/80 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(post.content) }}
              />
              
              <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col gap-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold text-brand-text/40 uppercase tracking-widest">Share:</span>
                    <div className="flex flex-wrap gap-2">
                      <Button 
                        onClick={() => handleShare('whatsapp')}
                        variant="outline" 
                        size="icon"
                        className="rounded-full hover:bg-green-500 hover:text-white transition-all"
                        title="Share on WhatsApp"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                      <Button 
                        onClick={() => handleShare('twitter')}
                        variant="outline" 
                        size="icon"
                        className="rounded-full hover:bg-black hover:text-white transition-all"
                        title="Share on X"
                      >
                        <Twitter className="h-4 w-4" />
                      </Button>
                      <Button 
                        onClick={() => handleShare('facebook')}
                        variant="outline" 
                        size="icon"
                        className="rounded-full hover:bg-blue-600 hover:text-white transition-all"
                        title="Share on Facebook"
                      >
                        <Facebook className="h-4 w-4" />
                      </Button>
                      <Button 
                        onClick={() => handleShare()}
                        variant="outline" 
                        className="rounded-full px-4 hover:bg-brand-primary hover:text-white transition-all group"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4 mr-2" /> Copied
                          </>
                        ) : (
                          <>
                            <Share2 className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" /> Copy Link
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Tag className="h-4 w-4 text-brand-primary" />
                    <span className="text-sm text-brand-text/60">{post.category}, Education, Ukana</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Related News Section */}
          <div className="mt-24">
            <div className="flex items-center justify-between mb-12">
              <h3 className="text-3xl font-display text-brand-text">Recommended Stories</h3>
              <Link to="/news" className="text-brand-primary font-medium hover:underline flex items-center">
                View all News <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {recentNews.length > 0 ? (
                recentNews.map((news) => (
                  <motion.div
                    key={news.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    <Link 
                      to={`/news/${news.id}`}
                      className="group block"
                    >
                      <Card className="h-full border border-stone-200 shadow-none hover:border-brand-primary/40 transition-colors rounded-2xl overflow-hidden bg-white">
                        <div className="aspect-video relative overflow-hidden">
                          <img 
                            src={news.image_url} 
                            alt={news.title}
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              const img = e.target as HTMLImageElement;
                              if (img.src !== INSTITUTIONAL_MEDIA_FALLBACK) {
                                img.src = INSTITUTIONAL_MEDIA_FALLBACK;
                              }
                            }}
                          />
                          <div className="absolute top-4 left-4">
                            <Badge className="bg-white text-brand-text border border-stone-200">
                              {news.category}
                            </Badge>
                          </div>
                        </div>
                        <CardContent className="p-6">
                          <h4 className="text-xl font-bold text-brand-text mb-3 line-clamp-2 group-hover:text-brand-primary transition-colors leading-snug">
                            {news.title}
                          </h4>
                          <div className="flex items-center justify-between text-sm text-brand-text/60">
                            <div className="flex items-center">
                              <Calendar className="mr-2 h-4 w-4" />
                              {new Date(news.created_at).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                            </div>
                            <span className="flex items-center text-brand-primary font-medium group-hover:translate-x-1 transition-transform">
                              Read More <ChevronRight className="ml-1 h-4 w-4" />
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                ))
              ) : (
                <p className="text-brand-text/40 italic col-span-full text-center py-12 bg-gray-50 rounded-3xl">No recommended stories found.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
