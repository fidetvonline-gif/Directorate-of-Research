import { ResearchResult } from '@/types';

export interface ResearchProvider {
  name: string;
  search(query: string): Promise<ResearchResult[]>;
}
