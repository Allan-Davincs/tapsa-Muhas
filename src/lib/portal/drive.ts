import 'server-only';

import { JWT } from 'google-auth-library';

const scope = 'https://www.googleapis.com/auth/drive.readonly';
const idPattern = /^[A-Za-z0-9_-]{10,160}$/;
export type DriveItem = { id: string; name: string; mimeType: string; webViewLink?: string };

function config() {
  const folder=process.env.GOOGLE_DRIVE_FOLDER_ID?.trim();
  const email=process.env.GOOGLE_DRIVE_CLIENT_EMAIL?.trim();
  const key=process.env.GOOGLE_DRIVE_PRIVATE_KEY?.replace(/\\n/g,'\n').trim();
  return folder&&idPattern.test(folder)&&email&&key ? {folder,email,key} : null;
}

export function isDriveConfigured() {
  return Boolean(config());
}

async function driveRequest(url: URL) {
  const settings=config();
  if (!settings) throw new Error('Drive setup required.');
  const client=new JWT({email:settings.email,key:settings.key,scopes:[scope]});
  const {token}=await client.getAccessToken();
  if (!token) throw new Error('Drive authorization failed.');
  const result=await fetch(url,{headers:{Authorization:'Bearer '+token},cache:'no-store',signal:AbortSignal.timeout(12000)});
  if (!result.ok) throw new Error('Could not read the configured Drive folder.');
  return result.json();
}

export async function driveFiles(pageToken?: string) {
  const folder=config()?.folder;
  if (!folder) throw new Error('Drive setup required.');
  const url=new URL('https://www.googleapis.com/drive/v3/files');
  url.searchParams.set('q', "'" + folder + "' in parents and trashed = false and mimeType != 'application/vnd.google-apps.folder' and mimeType != 'application/vnd.google-apps.shortcut'");
  url.searchParams.set('fields','nextPageToken,files(id,name,mimeType,webViewLink)');
  url.searchParams.set('pageSize','50');
  url.searchParams.set('supportsAllDrives','true');
  url.searchParams.set('includeItemsFromAllDrives','true');
  if(pageToken) url.searchParams.set('pageToken',pageToken);
  const response=await driveRequest(url);
  return {files:(response.files ?? []) as DriveItem[], nextPageToken:response.nextPageToken as string|undefined};
}

export async function driveLink(id:string) {
  const folder=config()?.folder;
  if (!folder||!idPattern.test(id)) throw new Error('Invalid Drive selection.');
  const url=new URL('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(id));
  url.searchParams.set('fields','id,parents,trashed,mimeType,webViewLink');
  url.searchParams.set('supportsAllDrives','true');
  const file=await driveRequest(url);
  if(file.trashed||!file.parents?.includes(folder)||['application/vnd.google-apps.shortcut','application/vnd.google-apps.folder'].includes(file.mimeType)) {
    throw new Error('Drive file is outside the configured folder.');
  }
  const link=new URL(file.webViewLink ?? 'https://drive.google.com/open?id='+id);
  if(link.protocol!=='https:'||!['drive.google.com','docs.google.com'].includes(link.hostname))throw new Error('Drive link is invalid.');
  return link.href;
}