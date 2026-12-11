import { useMemo } from 'react';
import { Link, navigate, buildQuery } from '../lib/router';
import { SPECIES } from '../data/species';
import { GROUPS } from '../data/classification';
import { THREATENED, STATUS_BY_CODE } from '../data/labels';
import { Photo, Section, SearchBox, SpeciesCard, StatusBadge } from '../components/ui';
import { useWikiImage } from '../lib/wiki';
import { discoverRandom } from '../components/Nav';
import { useRecent } from '../lib/storage';
import { SPECIES_BY_ID } from '../data/species';

function seeded(seed: number) {
  let s = seed;
  return () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
}
function shuffle<T>(arr: T[], rnd: () => number) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export default function Home() {
  const stats = useMemo(() => ({
    total: SPECIES.length,
    classes: GROUPS.reduce((n, g) => n + g.subcategories.length, 0),
    threatened: SPECIES.filter((s) => s.conservation.status && THREATENED.includes(s.conservation.status)).length,
    assessed: SPECIES.filter((s) => s.conservation.status !== null).length,
  }), []);

  // Rotates every 6 hours; one species from each group where possible.
  const featured = useMemo(() => {
    const rnd = seeded(Math.floor(Date.now() / (6 * 3600 * 1000)));
    return GROUPS.flatMap((g) => shuffle(SPECIES.filter((s) => s.group === g.id && s.conservation.status !== 'LC'), rnd).slice(0, 1));
  }, []);
  const spotlight = useMemo(() => {
    const rnd = seeded(Math.floor(Date.now() / (24 * 3600 * 1000)));
    return shuffle(SPECIES.filter((s) => s.conservation.status === 'CR' || s.conservation.status === 'EN'), rnd).slice(0, 4);
  }, []);
  const recent = useRecent().ids.map((id) => SPECIES_BY_ID.get(id)).filter(Boolean).slice(0, 6);
  const hero = useWikiImage('Aye-aye', 1600);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#c4f0f7] text-forest-950">
        {hero.img && <img src={hero.img.src} alt="An aye-aye, a lemur of Madagascar" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-50" />}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#c4f0f7] via-[#c4f0f7]/40 to-transparent" />
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-24 sm:px-6 sm:pt-32">
          <h1 className="text-5xl leading-tight tracking-tight text-forest-900 sm:text-7xl" style={{ fontFamily: "'Nunito', system-ui, sans-serif", fontWeight: 900 }}>Wildex</h1>
          <p className="mt-5 max-w-2xl text-lg text-forest-900/80">Explore the world's animal species, understand their ecosystems and discover the biodiversity that makes our planet unique.</p>
          <div className="mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex-1"><SearchBox large onSubmit={(q) => navigate('/explore' + buildQuery({ q }))} /></div>
            <Link to="/explore" className="rounded-full bg-sand-100 px-6 py-3.5 text-center font-semibold text-forest-900 transition hover:bg-white">Explore Species</Link>
          </div>
          {hero.img && <p className="mt-8 text-xs text-forest-900/60">Aye-aye photo via <a className="underline" href={hero.img.page}>Wikipedia</a></p>}
        </div>
      </section>

      <div className="border-b border-sand-300 bg-sand-100">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4">
          {[
            ['Indexed species', stats.total],
            ['Classifications', stats.classes],
            ['Threatened (CR, EN, VU)', stats.threatened],
            ['With confirmed IUCN category', stats.assessed],
          ].map(([l, v]) => (
            <div key={l as string}><dd className="font-display text-4xl font-semibold text-forest-800">{v}</dd><dt className="text-sm text-ink/70">{l}</dt></div>
          ))}
        </dl>
      </div>

      <Section title="Explore classifications" kicker="Seven ways in">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((g) => {
            const n = SPECIES.filter((s) => s.group === g.id).length;
            return (
              <Link key={g.id} to={`/classifications/${g.id}`} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-sand-300/70 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <Photo title={g.coverArticle} alt={g.name} className="aspect-[16/10]" width={700} group={g.id} />
                <div className="p-5">
                  <div className="flex items-baseline justify-between"><h3 className="font-display text-2xl font-semibold text-forest-900">{g.name}</h3><span className="text-sm text-olive-500">{n} species</span></div>
                  <p className="mt-2 text-sm text-ink/75">{g.tagline}. {g.description.split(':')[0]}.</p>
                  <span className="mt-3 inline-block text-sm font-semibold text-forest-700">Explore {g.name.toLowerCase()} →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      <Section title="Species Worth Discovering" kicker="Rotates every few hours" action={<button onClick={discoverRandom} className="rounded-full bg-[#e0301e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#c8281a]">Discover Something New</button>}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{featured.map((s) => <SpeciesCard key={s.id} s={s} />)}</div>
      </Section>

      {spotlight.length > 0 && (
        <div className="bg-forest-900 text-white">
          <Section title="Conservation spotlight" kicker="Critically Endangered & Endangered" action={<Link to="/conservation" className="text-sm font-semibold text-sand-200 underline">All conservation categories →</Link>}>
            <div className="grid gap-5 md:grid-cols-2">
              {spotlight.map((s) => (
                <Link key={s.id} to={`/species/${s.id}`} className="group flex overflow-hidden rounded-2xl bg-forest-800 ring-1 ring-white/10 transition hover:bg-forest-700">
                  <Photo title={s.wikipedia} alt={s.commonName} className="w-2/5 shrink-0" width={500} group={s.group} />
                  <div className="p-4">
                    <div className="flex flex-wrap items-center gap-2"><h3 className="font-display text-xl font-semibold">{s.commonName}</h3><StatusBadge status={s.conservation.status} long /></div>
                    <p className="text-sm italic text-white/70">{s.scientificName}</p>
                    <p className="mt-2 line-clamp-4 text-sm text-white/85">{s.threats ?? STATUS_BY_CODE[s.conservation.status!].description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </Section>
        </div>
      )}

      {recent.length > 0 && (
        <Section title="Recently viewed"><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{recent.map((s) => <SpeciesCard key={s!.id} s={s!} />)}</div></Section>
      )}
    </>
  );
}
