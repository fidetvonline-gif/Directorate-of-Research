import { ResearchResult } from '@/types';
import { ResearchProvider } from './provider';

export class OpenAlexProvider implements ResearchProvider {
  name = 'OpenAlex';

  async search(query: string): Promise<ResearchResult[]> {
    try {
      const response = await fetch(`https://api.openalex.org/works?search=${encodeURIComponent(query)}&per-page=5`);
      if (!response.ok) return [];
      const data = await response.json();
      return (data.results || []).map((work: any) => ({
        id: work.id,
        title: work.title,
        authors: (work.authorships || []).map((a: any) => a.author.name),
        year: work.publication_year || 2024,
        source: 'OpenAlex',
        url: work.doi ? `https://doi.org/${work.doi}` : work.id,
        abstract: work.abstract_inverted_index ? 'Abstract available via OpenAlex' : undefined,
        type: work.type
      }));
    } catch {
      return [];
    }
  }
}
