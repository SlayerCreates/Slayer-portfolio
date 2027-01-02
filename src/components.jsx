import { useEffect, useRef, useState } from 'react';
import { profile, nav, projects } from './data';

const label = (id) => (id === 'services' ? 'What I do' : id[0].toUpperCase() + id.slice(1));

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section').forEach((s) => io.observe(s));
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => { io.disconnect(); removeEventListener('keydown', esc); };
  }, []);
  return (
    <header className="nav">
      <a className="logo" href="#home" onClick={() => setOpen(false)}>{profile.name}</a>
      <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="menu" className={open ? 'open' : ''} aria-label="Main">
        {nav.map((id) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label(id)}</a>
        ))}
      </nav>
    </header>
  );
}

export function Section({ id, title, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { e.target.classList.add('seen'); io.disconnect(); }
    }, { threshold: 0.1 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <section id={id} ref={ref} className={`slide ${id}`} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{title}</h2>
      {children}
    </section>
  );
}

export function Projects() {
  return (
    <>
      <Img name="work" className="poster" alt="Black and green SLAYER poster" />
      <ul className="cards">
        {projects.map((p) => (
          <li key={p.title}>
            <Img name={p.image} className={`shot ${p.image}`} alt={`${p.title} cover`} />
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <div className="links">
              <a href={p.url} target="_blank" rel="noreferrer" aria-label={`${p.title} live site`}>Live site</a>
              <a href={p.repo} target="_blank" rel="noreferrer" aria-label={`${p.title} code on GitHub`}>GitHub</a>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

const art = import.meta.glob('./assets/*.webp', { eager: true, query: '?url', import: 'default' });

export function Img({ name, alt = '', eager, className = '' }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className={`img ${className}`}>
      {!failed && <img src={art[`./assets/${name}.webp`]} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />}
    </span>
  );
}

export function useParallax() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement.style;
    const move = (e) => {
      root.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3));
      root.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3));
    };
    const scroll = () => root.setProperty('--sy', Math.min(scrollY, 900));
    addEventListener('pointermove', move);
    addEventListener('scroll', scroll, { passive: true });
    return () => { removeEventListener('pointermove', move); removeEventListener('scroll', scroll); };
  }, []);
}

export const tilt = {
  onPointerMove: (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--rx', `${((r.top + r.height / 2 - e.clientY) / r.height) * 10}deg`);
    e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left - r.width / 2) / r.width) * 10}deg`);
  },
  onPointerLeave: (e) => e.currentTarget.removeAttribute('style'),
};
