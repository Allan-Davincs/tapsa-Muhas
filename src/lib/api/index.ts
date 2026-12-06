import type { ResourceItem } from '../../types';

export async function getResources(): Promise<ResourceItem[]> {
  const response = await fetch('/api/portal/resources', { cache: 'no-store' });
  if (!response.ok) throw new Error('Library data unavailable.');
  return response.json();
}