"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, Play, Volume2 } from "lucide-react";
import { Header } from "@/components/Header";
import { DrinkCard } from "@/components/DrinkCard";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7 },
  viewport: { once: true, amount: 0.2 },
};

export default function HomePage() {
  return (
    <main>
      <section id="home" className="hero section-shell">
        <Header />
        <div className="hero-overlay" />
        <div className="hero-content">
          <motion.div {...reveal}>
            <p className="eyebrow">Music on. World off.</p>
            <h1>Coffee, cocktails<br />& good records</h1>
            <p className="hero-copy">A listening café & cocktail bar where every detail is curated for the night.</p>
            <div className="hero-actions">
              <a className="outline-button accent" href="#about">Explore our story <ArrowRight size={16} /></a>
              <button className="text-button"><span className="play-circle"><Play size={14} fill="currentColor" /></span> Play our mix</button>
            </div>
          </motion.div>
        </div>
        <div className="hero-dots"><span /><span /><span /><span /></div>
      </section>

      <section id="about" className="story-grid section-shell">
        <motion.div className="story-copy panel" {...reveal}>
          <p className="eyebrow">Our story</p>
          <h2>A space for<br />sound & soul</h2>
          <p>Montauk is where coffee meets cocktails and music sets the mood. Inspired by late nights, analog sounds, and the beauty of slowing down.</p>
          <a href="#vinyl" className="inline-link">More about us <ArrowRight size={16} /></a>
        </motion.div>
        <motion.div className="story-image panel image-space" {...reveal}>
          <span>Meet me in<br />Montauk</span>
        </motion.div>
        <motion.div id="drinks" className="drinks panel" {...reveal}>
          <p className="eyebrow">Signature drinks</p>
          <div className="drink-grid">
            <DrinkCard name="Mont Blend" description="coffee · hazelnut · cream · dark rum" price="120.000 VND" imageClass="drink-one" />
            <DrinkCard name="Red Mont" description="hibiscus · citrus · gin tonic" price="130.000 VND" imageClass="drink-two" />
            <DrinkCard name="Matcha Latte" description="matcha · milk · vanilla sea salt" price="110.000 VND" imageClass="drink-three" />
          </div>
        </motion.div>
      </section>

      <motion.section id="gallery" className="gallery section-shell panel" {...reveal}>
        <div className="gallery-label">
          <p className="eyebrow">Gallery</p>
          <a className="inline-link" href="#gallery">View all <ArrowRight size={15} /></a>
        </div>
        <div className="gallery-strip">
          {Array.from({ length: 7 }).map((_, i) => <div key={i} className={`gallery-item g${i + 1}`} />)}
        </div>
      </motion.section>

      <section id="vinyl" className="bottom-grid section-shell">
        <motion.div className="vinyl-copy panel" {...reveal}>
          <p className="eyebrow">Vinyl culture</p>
          <h2>Real music.<br />Real connection.</h2>
          <p>We celebrate the timeless ritual of listening together. Curated sounds, good people, and the warm crackle of vinyl.</p>
        </motion.div>
        <motion.div className="vinyl-image panel" {...reveal}>
          <div className="vinyl-sleeves" />
          <button className="text-button"><Volume2 size={16} /> Browse playlist <ArrowRight size={15} /></button>
        </motion.div>
        <motion.div id="location" className="location panel" {...reveal}>
          <div className="reservation-box">
            <p className="eyebrow">Reservations</p>
            <p>The best nights<br />start with a seat.</p>
            <a className="outline-button" href="tel:+84000000000">Reserve a table</a>
          </div>
          <div className="address-box">
            <p className="eyebrow">Find us</p>
            <p>174 Kim Mã, Ba Đình<br />Hà Nội, Vietnam</p>
            <p>4:00 PM – 12:00 AM<br />(Everyday)</p>
            <a className="inline-link" href="https://maps.google.com" target="_blank" rel="noreferrer">Get directions <ArrowRight size={16} /></a>
          </div>
          <div className="map-box"><MapPin size={36} fill="currentColor" /></div>
        </motion.div>
      </section>
    </main>
  );
}
