import { useState, type ReactNode } from 'react';
import { Link } from '../lib/router';
import GroupIcon from './GroupIcon';
import { GROUP_COLORS, STATUS_BY_CODE, UNCONFIRMED } from '../data/labels';
import { useWikiImage } from '../lib/wiki';
import { useFavourites } from '../lib/storage';
import { GROUP_BY_ID, findSubcategory } from '../data/classification';
import type { IucnStatus, Species } from '../data/types';

export function StatusBadge({ status, long = false }: { status: IucnStatus | null; long?: boolean }) {
  if (!status) {
    return <span title={UNCONFIRMED.description} className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${UNCONFIRMED.badge}`}>{long ? UNCONFIRMED.name : 'Unconfirmed'}</span>;
  }
  const s = STATUS_BY_CODE[status];
  return <span title={s.description} className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.badge}`}>{s.code}{long && <span className="font-medium">· {s.name}</span>}</span>;
}

export function Photo({ title, alt, className = '', width = 600, group }: { title: string; alt: string; className?: string; width?: number; group?: string }) {
  const { img } = useWikiImage(title, width);
  return (
    <div className={`relative overflow-hidden bg-sand-200 ${className}`}>
      {img ? (
        <img src={img.src} alt={alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
      ) : (
        <div aria-hidden style={group && GROUP_COLORS[group] ? { backgroundColor: GROUP_COLORS[group].bg, color: GROUP_COLORS[group].fg } : undefined} className={`flex h-full w-full items-center justify-center ${group && GROUP_COLORS[group] ? '' : 'bg-sand-200 text-forest-800/25'}`}>
          {group ? <GroupIcon group={group} className="h-1/2 w-auto max-h-32 min-h-12 opacity-90" /> : <svg viewBox="0 0 24 24" className="h-1/4 max-h-16 min-h-8" fill="currentColor"><circle cx="12" cy="12" r="4" /></svg>}
        </div>
      )}
    </div>
  );
}

export function FavButton({ id, className = '' }: { id: string; className?: string }) {
  const fav = useFavourites();
  const on = fav.has(id);
  return (
    <button type="button" aria-pressed={on} aria-label={on ? 'Remove from favourites' : 'Add to favourites'} title={on ? 'Remove from favourites' : 'Save to favourites'}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); fav.toggle(id); }}
      className={`grid h-9 w-9 place-items-center rounded-full bg-white/90 text-forest-900 shadow ring-1 ring-black/5 transition hover:scale-110 ${className}`}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill={on ? '#a3312a' : 'none'} stroke={on ? '#a3312a' : 'currentColor'} strokeWidth="1.8"><path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3 5.5 6.2 5.5c2 0 3.2 1.1 3.8 2.2.6-1.1 1.8-2.2 3.8-2.2 3.2 0 5 3.100 3.700 6.300C19.500 16.400 12 21 12 21z" /></svg>
    </button>
  );
}

export function classificationLabel(s: Species) {
  const g = GROUP_BY_ID[s.group];
  const sub = findSubcategory(s.group, s.subcategory);
  return `${g.name} · ${sub?.name ?? ''}`;
}

export function SpeciesCard({ s }: { s: Species }) {
  return (
    <Link to={`/species/${s.id}`} className="group relative block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-sand-300/70 transition duration-300 hover:-translate-y-1 hover:shadow-lg rise">
      <Photo title={s.wikipedia} alt={s.commonName} className="aspect-[4/3]" group={s.group} />
      <FavButton id={s.id} className="absolute right-3 top-3" />
      <div className="space-y-1 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold leading-tight text-forest-900">{s.commonName}</h3>
          <StatusBadge status={s.conservation.status} />
        </div>
        <p className="text-sm italic text-ink/70">{s.scientificName}</p>
        <p className="text-xs text-olive-500">{classificationLabel(s)}</p>
      </div>
    </Link>
  );
}

export function Section({ title, kicker, children, action }: { title: string; kicker?: string; children: ReactNode; action?: ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          {kicker && <p className="text-xs font-semibold uppercase tracking-widest text-olive-500">{kicker}</p>}
          <h2 className="font-display text-3xl font-semibold text-forest-900">{title}</h2>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function Breadcrumb({ items, light = false }: { items: { label: string; to?: string }[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-sm ${light ? 'text-white/80' : 'text-ink/70'}`}>
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <span aria-hidden>→</span>}
          {it.to ? <Link to={it.to} className={light ? 'hover:text-white hover:underline' : 'hover:text-forest-700 hover:underline'}>{it.label}</Link> : <span className={`font-medium ${light ? 'text-white' : 'text-forest-900'}`}>{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function SearchBox({ onSubmit, large = false, initial = '' }: { onSubmit: (q: string) => void; large?: boolean; initial?: string }) {
  const [q, setQ] = useState(initial);
  return (
    <form role="search" onSubmit={(e) => { e.preventDefault(); onSubmit(q.trim()); }} className={`flex w-full items-center gap-2 rounded-full bg-white/95 shadow ring-1 ring-black/10 ${large ? 'p-2 pl-5' : 'p-1 pl-4'}`}>
      <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search species" placeholder="Search by name, family, order…" className={`min-w-0 flex-1 bg-transparent outline-none placeholder:text-ink/40 ${large ? 'py-2 text-base' : 'py-1.5 text-sm'}`} />
      <button className={`rounded-full bg-[#e0301e] font-medium text-white transition hover:bg-[#c8281a] ${large ? 'px-6 py-2.5' : 'px-4 py-1.5 text-sm'}`}>Search</button>
    </form>
  );
}
