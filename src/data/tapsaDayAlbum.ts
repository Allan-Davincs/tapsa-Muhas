import type { AlbumItem } from '../types';

const photos = [
  { filename: 'picture-outside.webp', width: 2400, height: 1600 },
  { filename: '2T7A1432.webp', width: 2400, height: 1600 },
  { filename: '2T7A1453.webp', width: 2400, height: 1600 },
  { filename: '2T7A1492.webp', width: 2400, height: 1600 },
  { filename: '2T7A1573.webp', width: 2400, height: 1600 },
  { filename: 'picture-outide-pharmacy-tapsa.webp', width: 2400, height: 1600 },
  { filename: 'tapsa-inside-image.webp', width: 2400, height: 1600 },
  { filename: 'tapsa-pharamcy-image-3.webp', width: 2400, height: 1600 },
  { filename: 'tapsa-pharmacy-in-a-room.webp', width: 2400, height: 1600 },
  { filename: 'tapsa-girls.webp', width: 1600, height: 2400 },
];

export const tapsaDayAlbum: AlbumItem & { occasion: string; year?: number } = {
  id: 'tapsa-day-archive',
  slug: 'tapsa-day',
  title: 'TAPSA Day photo archive',
  date: 'Date not provided',
  occasion: 'TAPSA Day',
  photosCount: photos.length,
  coverImage: `/images/tapsa-day/${photos[0].filename}`,
  photos: photos.map(({ filename, width, height }, index) => ({
    id: `tapsa-day-${index + 1}`,
    url: `/images/tapsa-day/${filename}`,
    caption: `TAPSA Day archive photo ${index + 1}`,
    width,
    height,
  })),
};

export const galleryAlbums = [tapsaDayAlbum];
