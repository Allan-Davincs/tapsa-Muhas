import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { sampleAlbums } from '../data/mockData';
import { ArrowLeft, ChevronLeft, ChevronRight, X, Image as ImageIcon } from 'lucide-react';
import { PhotoItem } from '../types';

export const AlbumDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const album = sampleAlbums.find((a) => a.slug === slug);

  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const photos: PhotoItem[] = album?.photos || [];

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (activePhotoIndex === null) return;
      if (e.key === 'Escape') setActivePhotoIndex(null);
      if (e.key === 'ArrowRight') {
        setActivePhotoIndex((prev) => (prev !== null && prev < photos.length - 1 ? prev + 1 : 0));
      }
      if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : photos.length - 1));
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex, photos.length]);

  if (!album) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-28 text-center flex flex-col items-center gap-4">
        <h1 className="text-2xl font-bold text-dark-green font-display">Album Not Found</h1>
        <p className="text-body-grey">The requested photo album could not be found.</p>
        <Link to="/publication/gallery" className="px-5 py-2.5 bg-primary text-on-primary rounded-lg text-sm font-bold">
          Back to Gallery
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      {/* Header */}
      <section className="bg-dark-green text-on-dark-green py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4 items-start">
          <Link
            to="/publication/gallery"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-on-dark-green-muted hover:text-white mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Gallery</span>
          </Link>
          <span className="text-xs font-bold uppercase tracking-wider text-on-dark-green-muted px-3 py-1 bg-primary/30 rounded-full border border-outline/30">
            {album.date}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
            {album.title}
          </h1>
          <p className="text-sm text-on-dark-green-muted font-body">
            Showing {photos.length} photos in this album. Click any photo to open full-screen lightbox.
          </p>
        </div>
      </section>

      {/* Photos Grid */}
      <section className="py-16 max-w-7xl mx-auto px-6 w-full flex-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {photos.map((photo, idx) => (
            <div
              key={photo.id}
              onClick={() => setActivePhotoIndex(idx)}
              className="group relative h-64 rounded-xl overflow-hidden bg-mint/40 border border-outline cursor-pointer shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={photo.url}
                alt={photo.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-green/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <p className="text-xs font-medium text-white">{photo.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhotoIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={() => setActivePhotoIndex(null)}
            className="absolute top-6 right-6 p-2 text-white hover:bg-white/10 rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Close Lightbox"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={() => setActivePhotoIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : photos.length - 1))}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-white hover:bg-white/10 rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Previous Photo"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <button
            onClick={() => setActivePhotoIndex((prev) => (prev !== null && prev < photos.length - 1 ? prev + 1 : 0))}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-white hover:bg-white/10 rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Next Photo"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          <div className="max-w-4xl max-h-[85vh] flex flex-col items-center gap-4">
            <img
              src={photos[activePhotoIndex].url}
              alt={photos[activePhotoIndex].caption}
              className="max-h-[75vh] max-w-full object-contain rounded-lg shadow-2xl"
            />
            <p className="text-sm font-medium text-white text-center">
              {photos[activePhotoIndex].caption} ({activePhotoIndex + 1} of {photos.length})
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
