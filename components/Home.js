'use client';
import { useRef } from 'react';
import Header from './Header';
import Hero from './Hero';
import Rhythm from './Rhythm';
import Stays from './Stays';
import KalmDays from './KalmDays';
import Beyond from './Beyond';
import Guests from './Guests';
import Reserve from './Reserve';
import Footer from './Footer';
import { FaqDialog, RetreatDialog } from './Dialogs';
import { Reveals, Scenes, WhatsAppFloat } from './Motion';

export default function Home() {
  const faq = useRef(null);
  const retreat = useRef(null);
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Rhythm />
        <Stays />
        <KalmDays />
        <Beyond onRetreat={() => retreat.current?.showModal()} />
        <Guests />
        <Reserve onFaq={() => faq.current?.showModal()} />
      </main>
      <Footer />
      <FaqDialog dialogRef={faq} />
      <RetreatDialog dialogRef={retreat} />
      <WhatsAppFloat />
      <Reveals />
      <Scenes />
    </>
  );
}
