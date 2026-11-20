import { ResearchResult } from '@/types';
import { ResearchProvider } from './provider';

export class GoogleBooksProvider implements ResearchProvider {
  name = 'Google Books';

  async search(query: string): Promise<ResearchResult[]> {
    try {
      const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=5`);
      if (!response.ok) return [];
      const data = await response.json();
      return (data.items || []).map((item: any) => ({
        id: item.id,
        title: item.volumeInfo.title,
        authors: item.volumeInfo.authors || ['Unknown Author'],
        year: item.volumeInfo.publishedDate ? parseInt(item.volumeInfo.publishedDate.substring(0, 4)) : 2024,
        source: 'Google Books',
        url: item.volumeInfo.infoLink,
        abstract: item.volumeInfo.description,
        coverImage: item.volumeInfo.imageLinks?.thumbnail
      }));
    } catch {
      return [];
    }
  }
}
