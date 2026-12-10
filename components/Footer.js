import Link from 'next/link';
import { Social } from './Icon';
import { EMAIL, WA_DISPLAY, wa } from '@/data/site';

export default function Footer({ home = true }) {
  return (
    <footer className="footer">
      <div className="footer-row">
        <a className="footer-logo" href={home ? '#top' : '/'} aria-label="Kalm Lembongan, back to top">
          <img src="/img/logo-600.png" alt="Kalm Lembongan" width="600" height="258" loading="lazy" />
        </a>
        <div className="footer-contact">
          <span>Jungutbatu, Nusa Lembongan</span>
          <a href={`mailto:${EMAIL}?subject=Website%20Enquiry`}>{EMAIL}</a>
          <a href={wa('Hi Kalm Lembongan')} target="_blank" rel="noopener noreferrer">{WA_DISPLAY}</a>
        </div>
        <div className="socials">
          <a href="https://instagram.com/kalmlembongan" target="_blank" rel="noopener noreferrer" aria-label="Kalm Lembongan on Instagram"><Social name="instagram" /></a>
          <a href="https://facebook.com/kalmlembongan/" target="_blank" rel="noopener noreferrer" aria-label="Kalm Lembongan on Facebook"><Social name="facebook" /></a>
          <a href="https://www.youtube.com/@KalmLembongan" target="_blank" rel="noopener noreferrer" aria-label="Kalm Lembongan on YouTube"><Social name="youtube" /></a>
        </div>
      </div>
      <div className="footer-base">
        <span>© 2026 Kalm Lembongan. All rights reserved.</span>
        <nav aria-label="Legal">
          <Link href="/privacy" prefetch={false}>Privacy Policy</Link>
          <Link href="/terms" prefetch={false}>Terms &amp; Conditions</Link>
        </nav>
      </div>
    </footer>
  );
}
