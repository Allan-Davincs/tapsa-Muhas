import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RootLayout } from './components/layout/RootLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { ConstitutionPage } from './pages/ConstitutionPage';
import { ServicesPage } from './pages/ServicesPage';
import { LibraryPage } from './pages/LibraryPage';
import { ResourceDetailPage } from './pages/ResourceDetailPage';
import { GalleryPage } from './pages/GalleryPage';
import { AlbumDetailPage } from './pages/AlbumDetailPage';
import { NewsPage } from './pages/NewsPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { MembershipPage } from './pages/MembershipPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminNewsPage } from './pages/admin/AdminNewsPage';
import { AdminMediaPage } from './pages/admin/AdminMediaPage';
import { AdminMembersPage } from './pages/admin/AdminMembersPage';
import { AdminLeadershipFeedbackPage } from './pages/admin/AdminLeadershipFeedbackPage';
import './index.css';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Public Website Routes */}
        <Route element={<RootLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/leadership" element={<LeadershipPage />} />
          <Route path="/about/constitution" element={<ConstitutionPage />} />
          <Route path="/publication/library" element={<LibraryPage />} />
          <Route path="/publication/library/:id" element={<ResourceDetailPage />} />
          <Route path="/publication/gallery" element={<GalleryPage />} />
          <Route path="/publication/gallery/:slug" element={<AlbumDetailPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:slug" element={<ArticleDetailPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/membership" element={<MembershipPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>

        {/* Admin Login (Standalone) */}
        <Route path="/admin/login" element={<AdminLoginPage />} />

        {/* Admin Protected / Dashboard Routes */}
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/news" element={<AdminNewsPage />} />
          <Route path="/admin/media" element={<AdminMediaPage />} />
          <Route path="/admin/members" element={<AdminMembersPage />} />
          <Route path="/admin/leadership" element={<AdminLeadershipFeedbackPage />} />
        </Route>

        {/* 404 Not Found */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
