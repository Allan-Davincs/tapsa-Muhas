export const resourceTypes = [
  'Lecture Notes',
  'Textbooks',
  'Past Papers',
  'Revision Guides',
  'Practice Questions',
  'Lab & Practical Guides',
  'Research & References',
  'Constitution & Guides',
  'Other Materials',
] as const;

export type ResourceType = typeof resourceTypes[number];

export const years = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'All Years'] as const;
