import { ResearchResult } from '@/types';
import { ResearchProvider } from './research/provider';
import { OpenAlexProvider } from './research/openAlex';
import { GoogleBooksProvider } from './research/googleBooks';
import { SemanticScholarProvider } from './research/semanticScholar';
import { InternalResearchProvider } from './research/internal';
import { ResearchGateProvider } from './research/researchGate';

export class UnifiedSearchService {
  private providers: ResearchProvider[];

  constructor() {
    this.providers = [
      new OpenAlexProvider(),
      new GoogleBooksProvider(),
      new SemanticScholarProvider(),
      new InternalResearchProvider(),
      new ResearchGateProvider(),
    ];
  }

  async search(query: string): Promise<ResearchResult[]> {
    const results = await Promise.all(
      this.providers.map(provider => provider.search(query).catch(() => []))
    );
    return results.flat();
  }
}

export const unifiedSearchService = new UnifiedSearchService();
