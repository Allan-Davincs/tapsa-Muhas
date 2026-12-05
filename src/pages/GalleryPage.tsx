import React from 'react';
import { Link } from 'react-router-dom';
import { sampleAlbums } from '../data/mockData';
import { Image, Calendar, ArrowRight } from 'lucide-react';

export const GalleryPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      {/* Header */}
      <section className="bg-dark-green text-on-dark-green py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4 items-center text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-on-dark-green-muted px-3 py-1 bg-primary/30 rounded-full border border-outline/30">
            Photo Archives
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
            TAPSA MUHAS Photo Gallery
          </h1>
          <p className="text-base text-on-dark-green-muted max-w-2xl font-body">
            Relive memorable moments from Pharmacy Week, community health camps, freshers galas, and sports derbies.
          </p>
        </div>
      </section>

      {/* Albums Grid */}
      <section className="py-16 max-w-7xl mx-auto px-6 w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sampleAlbums.map((album) => (
            <Link
              key={album.id}
              to={`/publication/gallery/${album.slug}`}
              className="bg-mint/40 border border-outline rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-group flex-col group"
            >
              <div className="h-56 overflow-hidden bg-outline/20 relative">
                <img
                  src={album.coverImage}
                  alt={album.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-dark-green/80 backdrop-blur-xs text-white text-xs font-bold rounded-md flex items-center gap-1.5">
                  <Image className="w-3.5 h-3.5" />
                  <span>{album.photosCount} photos</span>
                </div>
              </div>
              <div className="p-6 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-xs text-body-grey">
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                  <span>{album.date}</span>
                </div>
                <h3 className="text-lg font-bold text-dark-green font-display group-hover:text-primary transition-colors">
                  {album.title}
                </h3>
                <span className="mt-2 text-xs font-bold text-link-blue flex items-center gap-1">
                  <span>View album photos</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
