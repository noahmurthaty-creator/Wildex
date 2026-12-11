import { Link, navigate } from '../lib/router';
import { SPECIES } from '../data/species';
import { Breadcrumb, StatusBadge } from '../components/ui';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const first = (s: string) => s.normalize('NFD').replace(/[^A-Za-z]/g, '').charAt(0).toUpperCase();

export default function AZIndex({ letter }: { letter: string }) {
  const sorted = [...SPECIES].sort((a, b) => a.commonName.localeCompare(b.commonName, 'en', { sensitivity: 'base' }));
  const by = (l: string) => sorted.filter((s) => first(s.commonName) === l);
  const L = letter.toUpperCase();
  const shown = L && LETTERS.includes(L) ? [L] : LETTERS;
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Breadcrumb items={[{ label: 'Wildex', to: '/' }, { label: 'A–Z index' }]} />
      <h1 className="mt-3 font-display text-4xl font-semibold text-forest-900">A–Z species index</h1>
      <p className="mt-2 text-ink/75">Alphabetical by common name; scientific names are shown alongside and are searchable from Explore.</p>
      <div className="sticky top-[57px] z-10 -mx-2 mt-5 flex flex-wrap gap-1 bg-paper/95 px-2 py-3 backdrop-blur">
        <button onClick={() => navigate('/a-z')} className={`rounded-full px-3 py-1 text-sm font-medium ${!L ? 'bg-forest-800 text-white' : 'bg-sand-100'}`}>All</button>
        {LETTERS.map((l) => {
          const n = by(l).length;
          return <button key={l} disabled={!n} onClick={() => navigate(`/a-z?letter=${l}`)} className={`h-8 w-8 rounded-full text-sm font-medium ${L === l ? 'bg-forest-800 text-white' : n ? 'bg-sand-100 hover:bg-sand-200' : 'cursor-not-allowed text-ink/25'}`}>{l}</button>;
        })}
      </div>
      {shown.map((l) => by(l).length > 0 && (
        <section key={l} className="mt-6">
          <h2 className="border-b border-sand-300 pb-1 font-display text-3xl text-olive-500">{l}</h2>
          <ul className="mt-2 divide-y divide-sand-200">
            {by(l).map((s) => (
              <li key={s.id}><Link to={`/species/${s.id}`} className="flex items-center justify-between gap-3 py-2.5 hover:bg-sand-100"><span><span className="font-medium text-forest-900">{s.commonName}</span> <span className="text-sm italic text-ink/60">{s.scientificName}</span></span><StatusBadge status={s.conservation.status} /></Link></li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
