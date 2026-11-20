import { ResearchResult } from '@/types';
import { ResearchProvider } from './provider';
import { PUBLICATIONS_DATA } from '@/data/publications';

export class InternalResearchProvider implements ResearchProvider {
  name = 'FEDPUKA Repository';

  async search(query: string): Promise<ResearchResult[]> {
    const q = query.toLowerCase();
    const filtered = PUBLICATIONS_DATA.filter(p => 
      p.title.toLowerCase().includes(q) || 
      p.abstract.toLowerCase().includes(q) ||
      p.department.toLowerCase().includes(q)
    );
    return filtered.map(p => ({
      id: p.id,
      title: p.title,
      authors: p.authors,
      year: p.year,
      source: 'FEDPUKA Repository',
      url: `/publications/${p.id}`,
      abstract: p.abstract,
      coverImage: p.coverImage
    }));
  }
}
