'use client';

import { useEffect, useRef, useState } from 'react';
import { slides } from '@/data/mock';

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const total = slides.length;

  const goTo = (index: number) => {
    const i = Math.max(0, Math.min(index, total - 1));
    setCurrent(i);
  };

  const next = () => goTo((current + 1) % total);

  const start = () => {
    stop();
    timerRef.current = setInterval(next, 4500);
  };

  const stop = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    start();
    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(-${current * 100}%)`;
    }
  }, [current]);

  return (
    <section
      className="hero-slider"
      onMouseEnter={stop}
      onMouseLeave={start}
    >
      <div className="slider-track" ref={trackRef}>
        {slides.map((s) => (
          <div
            key={s.id}
            className="slide"
            style={{ backgroundImage: `url('${s.image}')` }}
          >
            <div className="slide-content">
              <div className="badge-agri">
                <i className={`fas ${s.badgeIcon}`} style={{ marginRight: 6 }}></i>
                {s.badge}
              </div>
              <h1>{s.title}</h1>
              <div className="subhead">{s.subtitle}</div>
              <p>{s.description}</p>
              <div className="btn-group">
                <a href={s.primaryBtn.href} className="btn btn-primary">
                  <i className={`fas ${s.primaryBtn.icon}`}></i> {s.primaryBtn.text}
                </a>
                <a href={s.secondaryBtn.href} className="btn btn-outline">
                  <i className={`fas ${s.secondaryBtn.icon}`}></i> {s.secondaryBtn.text}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="slider-controls">
        {slides.map((s, i) => (
          <span
            key={s.id}
            className={`dot${i === current ? ' active' : ''}`}
            onClick={() => { goTo(i); start(); }}
          />
        ))}
      </div>
    </section>
  );
}
