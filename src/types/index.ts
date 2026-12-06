import type { ResourceType, years } from '../lib/portal/resources';
export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  category: 'Announcements' | 'Opportunities' | 'Events' | 'General';
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  category: string;
  image: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  category: ResourceType;
  yearOfStudy: typeof years[number];
  fileSize: string;
  fileType: string;
  downloadsCount: number;
  description: string;
  uploadedAt: string;
  courseCode?: string;
  courseName?: string;
  academicYear?: string;
  semester?: string;
  access?: 'Public' | 'Members only';
  fileUrl?: string;
}

export interface PhotoItem {
  id: string;
  url: string;
  caption: string;
  width?: number;
  height?: number;
}

export interface AlbumItem {
  id: string;
  slug: string;
  title: string;
  date: string;
  photosCount: number;
  coverImage: string;
  photos: PhotoItem[];
}

export interface Leader {
  id: string;
  name: string;
  role: string;
  year: string;
  image: string;
  email?: string;
  phone?: string;
}

export interface Member {
  id: string;
  fullName: string;
  regNumber: string;
  email: string;
  phone: string;
  yearOfStudy: string;
  gender: string;
  paymentStatus: 'Verified' | 'Pending';
  joinedDate: string;
}

export interface FeedbackItem {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  status: 'Unread' | 'Reviewed';
}
