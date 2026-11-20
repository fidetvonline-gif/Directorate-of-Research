import { ResearchResult } from '@/types';
import { ResearchProvider } from './provider';

export class SemanticScholarProvider implements ResearchProvider {
  name = 'Semantic Scholar';

  async search(query: string): Promise<ResearchResult[]> {
    try {
      const response = await fetch(
        `/api/search/semantic-scholar?query=${encodeURIComponent(query)}`
      );

      if (!response.ok) return [];

      const data = await response.json();

      return (data.data || []).map((paper: any) => ({
        id: paper.paperId,
        title: paper.title,
        authors: paper.authors ? paper.authors.map((a: any) => a.name) : [],
        year: paper.year || 0,
        source: this.name,
        url: paper.url,
        abstract: paper.abstract,
      }));
    } catch (error) {
      console.error('Semantic Scholar search failed:', error);
      return [];
    }
  }
}
