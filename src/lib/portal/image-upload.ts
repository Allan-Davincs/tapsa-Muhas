import 'server-only';

export function imageExtension(header: Buffer, type: string) {
  if (type === 'image/jpeg' && header.subarray(0, 3).equals(Buffer.from([255, 216, 255]))) return 'jpg';
  if (type === 'image/png' && header.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return 'png';
  if (type === 'image/webp' && header.toString('ascii', 0, 4) === 'RIFF' && header.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  return null;
}
