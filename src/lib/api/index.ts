import { sampleNews, sampleEvents, sampleResources, sampleAlbums, sampleLeaders, sampleMembers, sampleFeedback } from '../../data/mockData';
import { NewsArticle, EventItem, ResourceItem, AlbumItem, Leader, Member, FeedbackItem } from '../../types';

export async function getNews(): Promise<NewsArticle[]> {
  return sampleNews;
}

export async function getNewsBySlug(slug: string): Promise<NewsArticle | undefined> {
  return sampleNews.find((n) => n.slug === slug);
}

export async function getEvents(): Promise<EventItem[]> {
  return sampleEvents;
}

export async function getResources(): Promise<ResourceItem[]> {
  return sampleResources;
}

export async function getResourceById(id: string): Promise<ResourceItem | undefined> {
  return sampleResources.find((r) => r.id === id);
}

export async function getAlbums(): Promise<AlbumItem[]> {
  return sampleAlbums;
}

export async function getAlbumBySlug(slug: string): Promise<AlbumItem | undefined> {
  return sampleAlbums.find((a) => a.slug === slug);
}

export async function getLeaders(): Promise<Leader[]> {
  return sampleLeaders;
}

export async function getMembers(): Promise<Member[]> {
  return sampleMembers;
}

export async function getFeedback(): Promise<FeedbackItem[]> {
  return sampleFeedback;
}
