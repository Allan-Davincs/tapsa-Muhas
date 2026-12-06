import Image from 'next/image';
import { directPhoto } from '../../lib/portal/photos';

export function EventPoster({ poster, title, sizes }: { poster: string; title: string; sizes: string }) {
  return (
    <a href={poster} target="_blank" rel="noreferrer" aria-label={'Open full-size poster for ' + title}
      className="relative block aspect-[4/3] rounded-t-xl bg-slate-950 focus-visible:inset-ring-2 focus-visible:inset-ring-lime-accent">
      <Image src={poster} alt="" fill sizes={sizes} unoptimized={directPhoto(poster)} className="rounded-t-xl object-contain" />
    </a>
  );
}
