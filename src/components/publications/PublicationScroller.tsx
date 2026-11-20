import React, { useEffect, useState, useRef } from 'react';
import { supabaseService } from '@/services/supabaseService';
import { Publication } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function PublicationScroller() {
  const [publications, setPublications] = useState<Publication[]>([]);
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    supabaseService.getPublications().then(setPublications);
  }, []);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer || isPaused) return;

    const scroll = () => {
      const firstCard = scrollContainer.querySelector('.flex-shrink-0') as HTMLElement;
      const cardWidth = firstCard?.clientWidth || 300;
      const gap = 32; // gap-8 = 32px
      const scrollStep = cardWidth + gap;

      if (scrollContainer.scrollLeft + scrollContainer.clientWidth >= scrollContainer.scrollWidth - 10) {
        scrollContainer.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        scrollContainer.scrollBy({ left: scrollStep, behavior: 'smooth' });
      }
    };

    const intervalId = setInterval(scroll, 7000);
    return () => clearInterval(intervalId);
  }, [publications, isPaused]);

  return (
    <section className="py-32 bg-gray-50/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <h2 className="text-5xl md:text-7xl font-display text-brand-text mb-8 leading-[0.9]">
          Latest <br />
          <span className="text-brand-secondary italic">Publications</span>
        </h2>
        <p className="text-xl text-brand-text/60 leading-relaxed max-w-2xl">
          Discover ground-breaking research, books, and articles authored by our esteemed faculty members.
        </p>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto gap-8 px-4 sm:px-6 lg:px-8 pb-12 snap-x snap-proximity scrollbar-thin scrollbar-thumb-brand-primary scrollbar-track-gray-200"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {publications.map((pub) => (
          <motion.div 
            key={pub.id}
            whileHover={{ scale: 1.02 }}
            className="flex-shrink-0 min-w-[300px] md:w-[calc(33.33%-2rem)] lg:w-[calc(25%-2rem)] snap-start"
          >
            <Card className="h-full rounded-[2rem] overflow-hidden border-none shadow-xl shadow-gray-200/50">
              <img 
                src={pub.coverImage} 
                alt={pub.title} 
                className="w-full h-56 object-cover"
                referrerPolicy="no-referrer"
              />
              <CardContent className="p-6">
                <h3 className="font-bold text-lg leading-tight mb-2 line-clamp-2">{pub.title}</h3>
                <p className="text-sm text-brand-primary font-medium mb-4">{pub.authors.join(', ')}</p>
                <Link to={`/publications/${pub.id}`} className="text-brand-secondary font-bold text-sm flex items-center hover:underline">
                  View Publication <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
