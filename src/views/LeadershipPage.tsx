import { directPhoto } from '../lib/portal/photos';
import Image from 'next/image';
import type { PublicLeader } from '../lib/portal/public';

export function LeadershipPage({ leaders }: { leaders: PublicLeader[] }) {
  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
      <h1 className="font-display text-3xl font-extrabold tracking-tight text-forest-950 sm:text-4xl">TAPSA MUHAS Leadership</h1>
      <p className="mt-3 max-w-xl text-sm text-body-grey">Meet the committee behind the chapter’s work.</p>
      {leaders.length === 0 && <p className="mt-8 text-sm text-body-grey">Committee details will appear here when published.</p>}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {leaders.map(({id,name,role,image,term})=>(
          <article key={id} className="overflow-hidden rounded-2xl border border-outline bg-white shadow-sm">
            <div className="relative aspect-[4/5] bg-mint">
              <Image src={image} alt={name ? name+', '+role : role+' portrait'} fill unoptimized={directPhoto(image)}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover object-top" />
            </div>
            <div className="p-4 sm:p-5">
              <h2 className="font-display text-lg font-bold break-words text-forest-950">{name||role}</h2>
              {name&&<p className="mt-1 text-sm font-semibold text-emerald-800">{role}</p>}
              {term&&<p className="mt-1 text-sm text-body-grey">{term}</p>}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}