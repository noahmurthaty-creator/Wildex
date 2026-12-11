import { Link } from '../lib/router';
import { useFavourites } from '../lib/storage';
import { SPECIES_BY_ID } from '../data/species';
import { Breadcrumb, SpeciesCard } from '../components/ui';

export default function Favourites() {
  const fav = useFavourites();
  const list = fav.ids.map((id) => SPECIES_BY_ID.get(id)).filter((s) => !!s);
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Breadcrumb items={[{ label: 'Wildex', to: '/' }, { label: 'Favourites' }]} />
      <div className="mt-3 flex items-end justify-between"><h1 className="font-display text-4xl font-semibold text-forest-900">Your favourites</h1>{list.length > 0 && <button onClick={fav.clear} className="text-sm underline">Remove all</button>}</div>
      {list.length ? <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map((s) => <SpeciesCard key={s!.id} s={s!} />)}</div> : (
        <div className="mt-16 text-center text-ink/70"><p>You have not saved any species yet. Use the heart on any species card.</p><Link to="/explore" className="mt-5 inline-block rounded-full bg-forest-800 px-6 py-2.5 text-white">Explore species</Link></div>
      )}
      <p className="mt-10 text-xs text-ink/50">Favourites are stored in this browser only.</p>
    </div>
  );
}
