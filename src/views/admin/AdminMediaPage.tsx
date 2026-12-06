"use client";

import React, { useState } from 'react';
import { sampleResources, sampleAlbums } from '../../data/mockData';
import { Plus, Trash2, FolderOpen, Image as ImageIcon } from 'lucide-react';
import { ResourceItem, AlbumItem } from '../../types';

export const AdminMediaPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'library' | 'gallery'>('library');
  const [resources, setResources] = useState<ResourceItem[]>(sampleResources);
  const [albums, setAlbums] = useState<AlbumItem[]>(sampleAlbums);

  const handleDeleteResource = (id: string) => {
    setResources(resources.filter((r) => r.id !== id));
  };

  const handleDeleteAlbum = (id: string) => {
    setAlbums(albums.filter((a) => a.id !== id));
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-dark-green font-display">Manage Media & Library</h1>
          <p className="text-sm text-body-grey">Upload and organize lecture notes, textbooks, and photo gallery albums.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 bg-mint/50 p-1.5 rounded-xl border border-outline w-max">
        <button
          onClick={() => setActiveTab('library')}
          className={`px-5 py-2 text-xs font-bold rounded-lg transition-colors min-h-[38px] ${
            activeTab === 'library' ? 'bg-primary text-on-primary shadow-xs' : 'text-body-grey hover:text-dark-green'
          }`}
        >
          Library Documents ({resources.length})
        </button>
        <button
          onClick={() => setActiveTab('gallery')}
          className={`px-5 py-2 text-xs font-bold rounded-lg transition-colors min-h-[38px] ${
            activeTab === 'gallery' ? 'bg-primary text-on-primary shadow-xs' : 'text-body-grey hover:text-dark-green'
          }`}
        >
          Photo Albums ({albums.length})
        </button>
      </div>

      {activeTab === 'library' ? (
        <div className="bg-surface border border-outline rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-mint/60 border-b border-outline text-xs font-bold text-dark-green uppercase">
                  <th className="p-4">Title</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Year</th>
                  <th className="p-4">Size</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline text-sm font-body">
                {resources.map((res) => (
                  <tr key={res.id} className="hover:bg-mint/20 transition-colors">
                    <td className="p-4 font-bold text-dark-green max-w-xs truncate">{res.title}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 bg-mint text-primary text-xs font-semibold rounded-md">
                        {res.category}
                      </span>
                    </td>
                    <td className="p-4 text-body-grey">{res.yearOfStudy}</td>
                    <td className="p-4 text-body-grey">{res.fileSize} ({res.fileType})</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDeleteResource(res.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete Resource"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-surface border border-outline rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-mint/60 border-b border-outline text-xs font-bold text-dark-green uppercase">
                  <th className="p-4">Album Title</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Photos Count</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline text-sm font-body">
                {albums.map((album) => (
                  <tr key={album.id} className="hover:bg-mint/20 transition-colors">
                    <td className="p-4 font-bold text-dark-green">{album.title}</td>
                    <td className="p-4 text-body-grey">{album.date}</td>
                    <td className="p-4 text-body-grey">{album.photosCount} photos</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDeleteAlbum(album.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete Album"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
