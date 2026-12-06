import Link from 'next/link';
import { ArticleDetailPage } from '../../../../src/views/ArticleDetailPage';
import { publicNews } from '../../../../src/lib/portal/public';

export const dynamic = 'force-dynamic';
export default async function Page({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const article=(await publicNews()).find(item=>item.slug===slug);
  if(!article) return <ArticleDetailPage />;
  return <article className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8">
    <Link href="/news" className="font-semibold text-emerald-800 underline">Back to news</Link>
    <p className="mt-6 text-sm font-semibold text-emerald-800">{article.category}</p>
    <h1 className="mt-2 font-display text-3xl font-extrabold text-forest-950 sm:text-4xl">{article.title}</h1>
    <p className="mt-6 whitespace-pre-wrap break-words leading-7 text-body-grey">{article.body}</p>
  </article>;
}