"use client";

import React, { useState } from 'react';
import { sampleNews } from '../../data/mockData';
import { Plus, Trash2, Edit, Newspaper } from 'lucide-react';
import { NewsArticle } from '../../types';

export const AdminNewsPage: React.FC = () => {
  const [newsList, setNewsList] = useState<NewsArticle[]>(sampleNews);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'Announcements' | 'Opportunities' | 'Events' | 'General'>('Announcements');
  const [newExcerpt, setNewExcerpt] = useState('');

  const handleAddNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;
    const item: NewsArticle = {
      id: Date.now().toString(),
      slug: newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: newTitle,
      category: newCategory,
      excerpt: newExcerpt || 'New chapter announcement...',
      content: 'Full article content published via admin portal.',
      author: 'Admin',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      readTime: '3 min read',
      image: '/images/pharmacy-week.jpg',
    };
    setNewsList([item, ...newsList]);
    setNewTitle('');
    setNewExcerpt('');
    setShowAddModal(false);
  };

  const handleDelete = (id: string) => {
    setNewsList(newsList.filter((n) => n.id !== id));
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-dark-green font-display">Manage News & Events</h1>
          <p className="text-sm text-body-grey">Publish, edit, or remove chapter announcements and events.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 bg-primary text-on-primary rounded-lg text-xs font-bold hover:bg-primary-hover transition-colors shadow-sm flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Article</span>
        </button>
      </div>

      {showAddModal && (
        <div className="bg-surface border border-outline rounded-2xl p-6 shadow-sm flex flex-col gap-4">
          <h3 className="text-base font-bold text-dark-green font-display">Create Article</h3>
          <form onSubmit={handleAddNews} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-dark-green">Article Title</label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Enter title..."
                className="px-4 py-2 bg-mint/30 border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-dark-green">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="px-4 py-2 bg-mint/30 border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="Announcements">Announcements</option>
                  <option value="Opportunities">Opportunities</option>
                  <option value="Events">Events</option>
                  <option value="General">General</option>
                </select>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-dark-green">Excerpt / Summary</label>
              <textarea
                rows={3}
                value={newExcerpt}
                onChange={(e) => setNewExcerpt(e.target.value)}
                placeholder="Brief summary..."
                className="px-4 py-2 bg-mint/30 border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 bg-mint text-dark-green rounded-lg text-xs font-bold hover:bg-mint/80"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-primary text-on-primary rounded-lg text-xs font-bold hover:bg-primary-hover shadow-sm"
              >
                Publish Article
              </button>
            </div>
          </form>
        </div>
      )}

      {/* News List Table */}
      <div className="bg-surface border border-outline rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-mint/60 border-b border-outline text-xs font-bold text-dark-green uppercase">
                <th className="p-4">Title</th>
                <th className="p-4">Category</th>
                <th className="p-4">Date</th>
                <th className="p-4">Author</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline text-sm font-body">
              {newsList.map((item) => (
                <tr key={item.id} className="hover:bg-mint/20 transition-colors">
                  <td className="p-4 font-bold text-dark-green max-w-xs truncate">{item.title}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 bg-mint text-primary text-xs font-semibold rounded-md">
                      {item.category}
                    </span>
                  </td>
                  <td className="p-4 text-body-grey">{item.date}</td>
                  <td className="p-4 text-body-grey">{item.author}</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete Article"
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
    </div>
  );
};
