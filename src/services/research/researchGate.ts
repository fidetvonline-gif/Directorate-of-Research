import { ResearchResult } from '@/types';
import { ResearchProvider } from './provider';

export class ResearchGateProvider implements ResearchProvider {
  name = 'ResearchGate';

  async search(query: string): Promise<ResearchResult[]> {
    // We cannot scrape ResearchGate, so we return a placeholder result that links to their site.
    return [{
      id: 'rg-placeholder',
      title: `Search ResearchGate for "${query}"`,
      authors: ['External Search'],
      year: new Date().getFullYear(),
      source: this.name,
      url: `https://www.researchgate.net/search/publication?q=${encodeURIComponent(query)}`,
      abstract: 'Click to view results on ResearchGate.',
    }];
  }
}
