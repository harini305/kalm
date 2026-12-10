import localFont from 'next/font/local';
import './globals.css';

const display = localFont({
  src: './fonts/montserrat-latin-500-normal.woff2',
  weight: '500',
  variable: '--font-display',
  display: 'swap',
});

const body = localFont({
  src: [
    { path: './fonts/dm-sans-latin-400-normal.woff2', weight: '400' },
    { path: './fonts/dm-sans-latin-500-normal.woff2', weight: '500' },
  ],
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  title: 'Kalm Lembongan | Boutique Resort Nusa Lembongan',
  description:
    'Stay, dine and unwind at Kalm Lembongan, a boutique island resort with wellness spaces, coworking, dining and private charters in Nusa Lembongan.',
  icons: { icon: '/favicon.png' },
};

export const viewport = { themeColor: '#182C3E' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
