// SAMPLE data for TAPSA MUHAS portal (Sample data as per content rules)

import { NewsArticle, EventItem, ResourceItem, AlbumItem, Leader, Member, FeedbackItem } from '../types';

export const sampleLeaders: Leader[] = [
  {
    id: '1',
    name: 'FESTO ZAKAYO',
    role: 'Chairperson',
    year: 'Year 4',
    image: '/images/chairperson.jpg',
  },
  {
    id: '2',
    name: 'PAULO RAPHAEL',
    role: 'Vice Chairperson',
    year: 'Year 4',
    image: '/images/vice-chairperson.jpg',
  },
  {
    id: '3',
    name: 'DEVOTHA FELIX',
    role: 'General Secretary',
    year: 'Year 3',
    image: '/images/general-secretary.jpg',
  },
  {
    id: '4',
    name: 'INNOCENT MMASI',
    role: 'Treasurer',
    year: 'Year 3',
    image: '/images/treasurer.jpg',
  },
  {
    id: '5',
    name: 'EZRA REWARD',
    role: 'Publication Secretary',
    year: 'Year 3',
    image: '/images/publication.jpg',
  },
];

export const sampleNews: NewsArticle[] = [
  {
    id: '1',
    slug: 'annual-pharmacy-week-2026-launch',
    title: 'Annual Pharmacy Week 2026 Launch & Community Outreach in Dar es Salaam',
    category: 'Events',
    excerpt: 'Join us as we kick off the prestigious Pharmacy Week with health screening camps and professional seminars at MUHAS.',
    content: 'The Tanzania Pharmaceutical Students Association (TAPSA) MUHAS Chapter proudly announces the official launch of Pharmacy Week 2026. The week features community outreach programs, blood pressure screening at Buguruni, and clinical pharmacy symposiums featuring distinguished guest speakers from the Ministry of Health and Pharmacy Council of Tanzania.',
    author: 'EZRA REWARD',
    date: 'June 18, 2026',
    readTime: '4 min read',
    image: '/images/pharmacy-week.jpg',
  },
  {
    id: '2',
    slug: 'bpharm-inter-year-sports-derby',
    title: 'BPharm Inter-Year Sports Derby and Leadership Mentorship Session',
    category: 'Announcements',
    excerpt: 'Get ready for an action-packed weekend of football, netball, and academic mentorship connecting Year 1 and Year 4 students.',
    content: 'Sports build teamwork and resilience among future healthcare leaders. The upcoming BPharm Inter-Year Derby will take place at the MUHAS grounds, followed by an evening mentorship circle led by senior pharmacists and alumni.',
    author: 'PAULO RAPHAEL',
    date: 'June 10, 2026',
    readTime: '3 min read',
    image: '/images/event-bpharm-derby.jpg',
  },
  {
    id: '3',
    slug: 'international-pharmaceutical-internship-opportunities',
    title: 'Clinical Internship and Research Fellowships for Pharmacy Students',
    category: 'Opportunities',
    excerpt: 'Applications are now open for summer clinical placements at national referral hospitals and pharmaceutical manufacturing firms.',
    content: 'TAPSA MUHAS has partnered with leading pharmaceutical stakeholders to offer structured vacation employment and research fellowships. Eligible students from Year 2 to Year 4 are encouraged to submit their academic transcripts via the portal.',
    author: 'DEVOTHA FELIX',
    date: 'May 28, 2026',
    readTime: '5 min read',
    image: '/images/outreach.jpg',
  },
];

export const sampleEvents: EventItem[] = [
  {
    id: '1',
    title: 'Pharmacy Week Grand Exhibition',
    date: 'June 25, 2026',
    time: '09:00 AM - 04:00 PM',
    location: 'MUHAS Main Auditorium',
    description: 'Showcasing pharmaceutical innovations, compounding displays, and student research posters.',
    category: 'Exhibition',
    image: '/images/pharmacy-week.jpg',
  },
  {
    id: '2',
    title: 'Freshers Welcome Gala Night',
    date: 'July 05, 2026',
    time: '06:00 PM - 10:00 PM',
    location: 'New Africa Hotel, Dar es Salaam',
    description: 'Welcoming first-year pharmacy students into the vibrant TAPSA family with dinner and networking.',
    category: 'Social',
    image: '/images/fresher-party.jpg',
  },
  {
    id: '3',
    title: 'Clinical Pharmacy Masterclass',
    date: 'July 15, 2026',
    time: '02:00 PM - 05:00 PM',
    location: 'Lecture Theatre 3',
    description: 'Interactive case studies on pharmacotherapy and adverse drug reaction reporting.',
    category: 'Academic',
    image: '/images/mentorship.jpg',
  },
];

export const sampleResources: ResourceItem[] = [
  {
    id: '1',
    title: 'Comprehensive Pharmacology & Therapeutics Lecture Notes (2026)',
    category: 'Lecture Notes',
    yearOfStudy: 'Year 3',
    fileSize: '14.2 MB',
    fileType: 'PDF',
    downloadsCount: 428,
    description: 'Detailed faculty notes covering autonomic nervous system, cardiovascular pharmacology, and chemotherapy agents.',
    uploadedAt: 'May 2026',
  },
  {
    id: '2',
    title: 'Pharmaceutical Calculations & Compounding Practical Guide',
    category: 'Textbooks',
    yearOfStudy: 'Year 1',
    fileSize: '8.5 MB',
    fileType: 'PDF',
    downloadsCount: 612,
    description: 'Essential formulas, allegation methods, isotonicity calculations, and prescription compounding guidelines.',
    uploadedAt: 'April 2026',
  },
  {
    id: '3',
    title: 'Medicinal Chemistry Past Examination Papers (2022 - 2025)',
    category: 'Past Papers',
    yearOfStudy: 'Year 2',
    fileSize: '6.1 MB',
    fileType: 'ZIP',
    downloadsCount: 890,
    description: 'Compiled university semester examinations with model answers and examiner notes.',
    uploadedAt: 'March 2026',
  },
  {
    id: '4',
    title: 'TAPSA Constitution 2021 (Revised 2025)',
    category: 'Constitution & Guides',
    yearOfStudy: 'All Years',
    fileSize: '441 KB',
    fileType: 'PDF',
    downloadsCount: 340,
    description: 'The supplied national TAPSA Constitution, revised in 2025. The PDF is available to preview and download.',
    uploadedAt: 'Revised 2025',
    access: 'Public',
    fileUrl: '/files/constitution.pdf',
  },
];

export const sampleAlbums: AlbumItem[] = [
  {
    id: '1',
    slug: 'pharmacy-week-2026',
    title: 'Pharmacy Week 2026 Highlights',
    date: 'June 2026',
    photosCount: 12,
    coverImage: '/images/pharmacy-week.jpg',
    photos: [
      { id: 'p1', url: '/images/pharmacy-week.jpg', caption: 'Opening ceremony at MUHAS grounds' },
      { id: 'p2', url: '/images/picture-outside-pharmacy-tapsa.jpg', caption: 'Students outside the faculty' },
      { id: 'p3', url: '/images/outreach.jpg', caption: 'Community health screening' },
    ],
  },
  {
    id: '2',
    slug: 'fresher-party-2026',
    title: 'Freshers Welcome Gala',
    date: 'May 2026',
    photosCount: 8,
    coverImage: '/images/fresher-party.jpg',
    photos: [
      { id: 'p4', url: '/images/fresher-party.jpg', caption: 'Freshers dinner evening' },
      { id: 'p5', url: '/images/tapsa-girls.jpg', caption: 'TAPSA members group photo' },
    ],
  },
  {
    id: '3',
    slug: 'bpharm-sports-derby',
    title: 'BPharm Inter-Year Sports Derby',
    date: 'April 2026',
    photosCount: 10,
    coverImage: '/images/event-bpharm-derby.jpg',
    photos: [
      { id: 'p6', url: '/images/event-bpharm-derby.jpg', caption: 'Football match action' },
      { id: 'p7', url: '/images/game.jpg', caption: 'Indoor games and chess tournament' },
    ],
  },
];

export const sampleMembers: Member[] = [
  {
    id: '1',
    fullName: 'Baraka John',
    regNumber: 'T2024-03-12345',
    email: 'baraka.john@example.com',
    phone: '+255 712 345 678',
    yearOfStudy: 'Year 3',
    gender: 'Male',
    paymentStatus: 'Verified',
    joinedDate: '2026-05-12',
  },
  {
    id: '2',
    fullName: 'Amina Kassim',
    regNumber: 'T2025-02-54321',
    email: 'amina.kassim@example.com',
    phone: '+255 783 987 654',
    yearOfStudy: 'Year 2',
    gender: 'Female',
    paymentStatus: 'Pending',
    joinedDate: '2026-06-01',
  },
];

export const sampleFeedback: FeedbackItem[] = [
  {
    id: '1',
    name: 'Juma Ally',
    email: 'juma.ally@example.com',
    subject: 'Inquiry on Library Resource Uploads',
    message: 'Are past papers for Clinical Pharmacy 2 available in print format as well?',
    date: '2026-06-04',
    status: 'Unread',
  },
];
