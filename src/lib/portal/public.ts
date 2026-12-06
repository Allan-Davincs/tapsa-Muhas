import 'server-only';

import { galleryAlbums } from '../../data/tapsaDayAlbum';
import type { AlbumItem, ResourceItem } from '../../types';
import { portalDb, published } from './server';

export type PublicAlbum = AlbumItem & { occasion: string; year?: number };
export const suppliedPortraits = [
  { id:'chairperson', name:'', role:'Chairperson', image:'/images/leadership/chairperson.jpeg', term:'' },
  { id:'vice-chairperson', name:'', role:'Vice Chairperson', image:'/images/leadership/vicechairperson.jpeg', term:'' },
  { id:'general-secretary', name:'', role:'General Secretary', image:'/images/leadership/generalsecretary.jpeg', term:'' },
  { id:'treasurer', name:'', role:'Treasurer', image:'/images/leadership/treasurer.jpeg', term:'' },
];
export type PublicLeader = typeof suppliedPortraits[number];
export type PublicNews = { slug:string;title:string;category:string;body:string;date:string };
export type PublicEvent = { id:string;title:string;body:string;date:string;time:string;location:string;poster?:string };

const constitution: ResourceItem = {
  id:'4', title:'TAPSA Constitution 2021 (Revised 2025)', category:'Constitution & Guides', yearOfStudy:'All Years',
  fileSize:'441 KB', fileType:'PDF', downloadsCount:0, description:'The supplied national TAPSA Constitution, revised in 2025.', uploadedAt:'Revised 2025',
  access:'Public', fileUrl:'/files/constitution.pdf',
};

async function managed(kind: 'resource' | 'album' | 'leader', slug?: string) {
  try {
    let records = portalDb().from('portal_content').select('id', { count: 'exact', head: true }).eq('kind', kind);
    if (slug) records = records.eq('slug', slug);

    const { count, error } = await records;
    return !error && Boolean(count);
  } catch {
    return false;
  }
}

export async function publicResources() {
  const records=(await published('resource')).flatMap((item):ResourceItem[]=>{
    if(item.kind!=='resource'||!item.data.fileUrl)return [];
    return [{
      id:item.slug === 'tapsa-constitution' ? constitution.id : item.id,title:item.title,description:item.body,uploadedAt:item.updated_at,downloadsCount:0,fileSize:'',access:'Public',
      category:item.data.category,yearOfStudy:item.data.yearOfStudy,courseCode:item.data.courseCode,semester:item.data.semester,
      courseName:item.data.courseName,academicYear:item.data.academicYear,fileType:item.data.fileType,fileUrl:item.data.fileUrl,
    }];
  });
  if (records.some(record => record.id === constitution.id) || await managed('resource', 'tapsa-constitution')) return records;
  return [...records,constitution];
}

export async function publicAlbums(): Promise<PublicAlbum[]> {
  const records=(await published('album')).flatMap((item):PublicAlbum[]=>{
    if(item.kind!=='album'||!item.data.photos?.length)return [];
    const d=item.data.date;
    return [{
      id:item.id,slug:item.slug,title:item.title,date:d||'Date not provided',year:/^\d{4}/.test(d)?Number(d.slice(0,4)):undefined,
      occasion:item.data.occasion||'Chapter activities',photosCount:item.data.photos.length,coverImage:item.data.photos[0].url,
      photos:item.data.photos.map((photo,index)=>({...photo,id:item.id+'-'+(index+1)})),
    }];
  });
  if (records.some(record => record.slug === 'tapsa-day') || await managed('album', 'tapsa-day')) return records;
  return [...records,...galleryAlbums];
}

const leadershipOrder = new Map([
  ['chairperson', 0], ['vice chairperson', 1], ['general secretary', 2], ['treasurer', 3],
]);
const rolePosition = (role: string) => leadershipOrder.get(role.toLowerCase().replaceAll('-', ' ')) ?? leadershipOrder.size;

export async function publicLeadership():Promise<PublicLeader[]> {
  const items=(await published('leader')).flatMap(item=>item.kind==='leader'?[{id:item.id,name:item.title === item.data.role ? '' : item.title,...item.data}]:[]);
  items.sort((a, b) => rolePosition(a.role) - rolePosition(b.role));
  return items.length || await managed('leader') ? items : suppliedPortraits;
}

export async function publicNews():Promise<PublicNews[]> {
  return (await published('news')).flatMap(item=>item.kind==='news'?[{slug:item.slug,title:item.title,body:item.body,category:item.data.category,date:item.updated_at}]:[]);
}

export async function publicEvents():Promise<PublicEvent[]> {
  return (await published('event')).flatMap(item=>item.kind==='event'?[{id:item.id,title:item.title,body:item.body,...item.data}]:[])
    .sort((a,b)=>a.date.localeCompare(b.date));
}