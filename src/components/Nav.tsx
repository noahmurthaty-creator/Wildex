import { useState } from 'react';
import { Link, navigate, buildQuery, useLocation } from '../lib/router';
import { useFavourites } from '../lib/storage';
import { SPECIES } from '../data/species';
import { pickRandomId } from '../lib/storage';
import { SearchBox } from './ui';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore Species' },
  { to: '/classifications', label: 'Classifications' },
  { to: '/conservation', label: 'Endangered Species' },
  { to: '/a-z', label: 'A–Z' },
];

export function discoverRandom() {
  navigate(`/species/${pickRandomId(SPECIES.map((s) => s.id))}`);
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const fav = useFavourites();
  const { path } = useLocation();
  const active = (to: string) => (to === '/' ? path === '/' : path.startsWith(to));
  return (
    <header className="sticky top-0 z-50 border-b border-sand-300/70 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2 text-xl text-forest-900" style={{ fontFamily: "'Nunito', system-ui, sans-serif", fontWeight: 900 }} onClick={() => setOpen(false)}>
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#e0301e] text-sand-100" aria-hidden>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" stroke="none"><ellipse cx="6.2" cy="10.3" rx="1.9" ry="2.5" transform="rotate(-18 6.2 10.3)" /><ellipse cx="10" cy="6.2" rx="1.9" ry="2.6" transform="rotate(-6 10 6.2)" /><ellipse cx="14" cy="6.2" rx="1.9" ry="2.6" transform="rotate(6 14 6.2)" /><ellipse cx="17.8" cy="10.3" rx="1.9" ry="2.5" transform="rotate(18 17.8 10.3)" /><path d="M12 11.2c-2.9 0-5.6 3.3-5.6 5.6 0 1.7 1.3 2.6 2.8 2.6 1 0 1.9-.5 2.8-.5s1.8.5 2.8.5c1.5 0 2.8-.9 2.8-2.6 0-2.3-2.7-5.6-5.6-5.6z" /></svg>
          </span>
          Wildex
        </Link>
        <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className={`rounded-full px-3 py-1.5 text-sm font-medium transition hover:bg-sand-200 ${active(l.to) ? 'bg-sand-200 text-forest-900' : 'text-ink/80'}`}>{l.label}</Link>
          ))}
        </nav>
        <div className="ml-auto hidden w-72 md:block">
          <SearchBox onSubmit={(q) => navigate('/explore' + buildQuery({ q }))} />
        </div>
        <button type="button" onClick={discoverRandom} title="Discover Something New" className="hidden rounded-full px-3 py-1.5 text-sm font-medium text-forest-800 ring-1 ring-forest-800/30 transition hover:bg-forest-800 hover:text-white xl:block">Discover</button>
        <Link to="/favourites" aria-label={`Favourites (${fav.ids.length})`} title="Favourites" className="relative ml-auto grid h-10 w-10 place-items-center rounded-full text-forest-900 hover:bg-sand-200 md:ml-0">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill={fav.ids.length ? '#a3312a' : 'none'} stroke={fav.ids.length ? '#a3312a' : 'currentColor'} strokeWidth="1.8"><path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.600 3 5.500 6.200 5.500c2 0 3.200 1.100 3.800 2.200.6-1.100 1.800-2.200 3.800-2.200 3.200 0 5 3.100 3.700 6.300C19.500 16.400 12 21 12 21z" /></svg>
          {fav.ids.length > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-[#e0301e] px-1 text-[11px] font-semibold text-white">{fav.ids.length}</span>}
        </Link>
        <button type="button" className="grid h-10 w-10 place-items-center rounded-full hover:bg-sand-200 lg:hidden" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
        </button>
      </div>
      {open && (
        <div className="space-y-3 border-t border-sand-300/70 bg-paper px-4 pb-4 pt-3 lg:hidden">
          <SearchBox onSubmit={(q) => { setOpen(false); navigate('/explore' + buildQuery({ q })); }} />
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-medium hover:bg-sand-200">{l.label}</Link>
          ))}
          <button type="button" onClick={() => { setOpen(false); discoverRandom(); }} className="block w-full rounded-lg px-3 py-2 text-left font-medium hover:bg-sand-200">Discover Something New</button>
        </div>
      )}
    </header>
  );
}
