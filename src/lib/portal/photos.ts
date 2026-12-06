export const photoBucket = 'portal-photos';
export const photoLimit = 4 * 1024 * 1024;
export const photoAccept = 'image/jpeg,image/png,image/webp';
export const photoPath = '/api/portal/photos/';
export const photoKeyPattern = /^[a-f0-9-]{36}\.(jpg|png|webp)$/;
export const photoPathPattern = /^\/api\/portal\/photos\/[a-f0-9-]{36}\.(jpg|png|webp)$/;

export function photoPreview(url: string) {
  if (!photoPathPattern.test(url)) return url;
  return '/console-x/api/workspace/photo?key=' + url.slice(photoPath.length);
}

export function directPhoto(url: string) {
  return url.startsWith('https:') || photoPathPattern.test(url);
}
