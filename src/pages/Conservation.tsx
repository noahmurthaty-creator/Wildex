import { Link } from '../lib/router';
import { IUCN_CATEGORIES, UNCONFIRMED } from '../data/labels';
import { SPECIES } from '../data/species';
import { Breadcrumb, SpeciesCard, StatusBadge } from '../components/ui';

export default function Conservation({ query }: { query: URLSearchParams }) {
  const sel = query.get('status') ?? '';
  const count = (code: string) => SPECIES.filter((s) => (code === 'unconfirmed' ? s.conservation.status === null : s.conservation.status === code)).length;
  const list = sel ? SPECIES.filter((s) => (sel === 'unconfirmed' ? s.conservation.status === null : s.conservation.status === sel)).sort((a, b) => a.commonName.localeCompare(b.commonName)) : [];
  const cats = [...IUCN_CATEGORIES.map((c) => ({ code: c.code as string, name: c.name, description: c.description, color: c.color })), { code: 'unconfirmed', name: UNCONFIRMED.name, description: UNCONFIRMED.description, color: UNCONFIRMED.color }];
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Breadcrumb items={[{ label: 'Wildex', to: '/' }, { label: 'Endangered Species' }]} />
      <h1 className="mt-3 font-display text-4xl font-semibold text-forest-900">Conservation status</h1>
      <p className="mt-2 max-w-3xl text-ink/75">Species organised by IUCN Red List category. Rarity and conservation status are different things: a category appears here only when this index has recorded it. Records not yet confirmed are shown separately and are not assumed to be safe or threatened.</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cats.map((c) => (
          <Link key={c.code} to={`/conservation?status=${c.code}`} aria-current={sel === c.code} className={`rounded-xl border-l-8 bg-white p-4 ring-1 transition hover:shadow-md ${sel === c.code ? 'ring-forest-800' : 'ring-sand-300/70'}`} style={{ borderLeftColor: c.color }}>
            <div className="flex items-center justify-between"><h2 className="font-semibold text-forest-900">{c.name} {c.code !== 'unconfirmed' && <span className="text-ink/50">({c.code})</span>}</h2><span className="font-display text-2xl text-forest-800">{count(c.code)}</span></div>
            <p className="mt-1 text-sm text-ink/70">{c.description}</p>
          </Link>
        ))}
      </div>
      {sel ? (
        <div className="mt-10">
          <div className="flex items-center gap-3"><h2 className="font-display text-2xl font-semibold text-forest-900">{cats.find((c) => c.code === sel)?.name}</h2>{sel !== 'unconfirmed' && <StatusBadge status={sel as never} />}<Link to="/conservation" className="ml-auto text-sm underline">Clear</Link></div>
          {list.length ? <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map((s) => <SpeciesCard key={s.id} s={s} />)}</div> : <p className="mt-6 text-ink/70">No species in this category in the index yet.</p>}
        </div>
      ) : <p className="mt-10 text-center text-ink/60">Select a category to see its species.</p>}
    </div>
  );
}
