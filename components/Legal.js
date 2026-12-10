import Header from './Header';
import Footer from './Footer';
import legal from '@/data/legal.json';

export default function Legal({ which, title }) {
  return (
    <>
      <Header home={false} />
      <main id="main">
        <section className="legal-band"><h1>{title}</h1></section>
        <article className="legal">
          {legal[which].map(([t, text], i) => (t === 'h' ? <h2 key={i}>{text}</h2> : <p key={i}>{text}</p>))}
        </article>
      </main>
      <Footer home={false} />
    </>
  );
}
