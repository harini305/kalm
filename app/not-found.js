import Link from 'next/link';
export const metadata = { title: 'Page not found | Kalm Lembongan' };
export default function NotFound() {
  return (
    <main className="nf">
      <img loading="lazy" decoding="async" src="/img/notfound-1200.webp" srcSet="/img/notfound-1200.webp 1200w, /img/notfound-2000.webp 2000w" sizes="100vw" alt="" />
      <div>
        <h1>This path leads nowhere</h1>
        <p>The page you were looking for has moved, but Kalm is right where we left it.</p>
        <Link className="btn btn-cream" href="/" prefetch={false}>Back to Kalm</Link>
      </div>
    </main>
  );
}
