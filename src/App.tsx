import { useLocation, useScrollReset, Link } from './lib/router';
import Nav from './components/Nav';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Classifications from './pages/Classifications';
import Conservation from './pages/Conservation';
import Favourites from './pages/Favourites';
import AZIndex from './pages/AZIndex';
import SpeciesPage from './pages/SpeciesPage';

function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl font-semibold text-forest-900">Page not found</h1>
      <p className="mt-3 text-ink/70">That page does not exist in the index.</p>
      <Link to="/explore" className="mt-6 inline-block rounded-full bg-forest-800 px-6 py-2.5 text-white">Explore species</Link>
    </div>
  );
}

export default function App() {
  const loc = useLocation();
  useScrollReset(loc.path);
  const [first, ...rest] = loc.segments;
  let page;
  switch (first) {
    case undefined: page = <Home />; break;
    case 'explore': page = <Explore query={loc.query} />; break;
    case 'classifications': page = <Classifications groupId={rest[0]} />; break;
    case 'conservation': page = <Conservation query={loc.query} />; break;
    case 'favourites': page = <Favourites />; break;
    case 'a-z': page = <AZIndex letter={loc.query.get('letter') ?? ''} />; break;
    case 'species': page = rest[0] ? <SpeciesPage id={rest[0]} /> : <NotFound />; break;
    default: page = <NotFound />;
  }
  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <main className="flex-1">{page}</main>
      <footer className="border-t border-sand-300 bg-sand-100 py-8 text-center text-sm text-ink/70">
        <p className="font-display text-base font-semibold text-forest-900">Wildex</p>
        <p className="mx-auto mt-1 max-w-2xl px-4">A locally stored species reference. Records are not live-connected to any external database; reference links open searches on the source sites.</p>
      </footer>
    </div>
  );
}
