import { useEffect, type ReactNode } from 'react';
import { Link } from '../lib/router';
import { SPECIES, SPECIES_BY_ID } from '../data/species';
import { GROUP_BY_ID, findSubcategory, findSubgroup } from '../data/classification';
import { DIET_LABELS, HABITAT_LABELS, REGION_LABELS, STATUS_BY_CODE, TREND_LABELS, UNCONFIRMED } from '../data/labels';
import { Breadcrumb, FavButton, SpeciesCard, StatusBadge } from '../components/ui';
import { GROUP_COLORS } from '../data/labels';
import { pushRecent } from '../lib/storage';
import { referenceLinks } from '../lib/search';
import { discoverRandom } from '../components/Nav';
import { useWikiImage } from '../lib/wiki';

const NA = 'Information unavailable';
const Row = ({ k, v }: { k: string; v: ReactNode }) => (<div className="flex justify-between gap-4 py-2 text-sm"><dt className="text-ink/60">{k}</dt><dd className="text-right font-medium text-forest-900">{v}</dd></div>);
const Block = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (<section id={id} className="scroll-mt-24"><h2 className="font-display text-2xl font-semibold text-forest-900">{title}</h2><div className="mt-3 space-y-3 leading-relaxed text-ink/85">{children}</div></section>);
const P = ({ label, v }: { label?: string; v: string | null }) => <p>{label && <strong className="text-forest-900">{label} </strong>}{v ?? NA}</p>;

export default function SpeciesPage({ id }: { id: string }) {
  const s = SPECIES_BY_ID.get(id);
  useEffect(() => { if (s) { pushRecent(s.id); document.title = `${s.commonName} · Wildex`; } return () => { document.title = 'Wildex'; }; }, [s]);
  const hero = useWikiImage(s?.wikipedia ?? '', 1200);
  if (!s) return <div className="px-4 py-24 text-center"><h1 className="font-display text-3xl">Species not found</h1><Link to="/explore" className="mt-4 inline-block underline">Browse all species</Link></div>;

  const g = GROUP_BY_ID[s.group];
  const sub = findSubcategory(s.group, s.subcategory);
  const sg = s.subgroup ? findSubgroup(s.group, s.subcategory, s.subgroup) : undefined;
  const st = s.conservation.status ? STATUS_BY_CODE[s.conservation.status] : null;
  const related = [
    ...SPECIES.filter((x) => x.id !== s.id && x.taxonomy.family === s.taxonomy.family),
    ...SPECIES.filter((x) => x.id !== s.id && x.taxonomy.order === s.taxonomy.order && x.taxonomy.family !== s.taxonomy.family),
    ...SPECIES.filter((x) => x.id !== s.id && x.group === s.group && x.subcategory === s.subcategory && x.taxonomy.order !== s.taxonomy.order),
  ].filter((x, i, a) => a.findIndex((y) => y.id === x.id) === i).slice(0, 4);
  const sections = [['overview', 'Overview'], ['physical', 'Physical characteristics'], ['habitat', 'Habitat & distribution'], ['diet', 'Diet & feeding'], ['behaviour', 'Behaviour & adaptations'], ['reproduction', 'Reproduction & lifespan'], ['conservation', 'Threats & conservation'], ['facts', 'Interesting facts'], ['references', 'References']];
  const t = s.taxonomy;

  return (
    <article>
      <div className="relative isolate" style={{ backgroundColor: GROUP_COLORS[s.group]?.bg ?? '#12263b' }}>
        <div className="absolute inset-0 -z-10 bg-black/20" />
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-28 text-white sm:px-6 sm:pt-40">
          <div><Breadcrumb light items={[{ label: 'Wildex', to: '/' }, { label: g.name, to: `/classifications/${g.id}` }, { label: sub?.name ?? '', to: `/explore?group=${g.id}&sub=${s.subcategory}` }, ...(sg ? [{ label: sg.name, to: `/explore?group=${g.id}&sub=${s.subcategory}&subgroup=${sg.id}` }] : []), { label: s.commonName }]} /></div>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div><div className="flex flex-wrap items-center gap-x-4 gap-y-2"><h1 className="font-display text-4xl font-semibold sm:text-6xl">{s.commonName}</h1><a href={`https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(s.scientificName)}&title=Special:MediaSearch&type=image`} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold text-white ring-1 ring-white/40 transition hover:bg-white/25">View photos ↗</a></div><p className="mt-1 text-xl italic text-white/85">{s.scientificName}</p>{s.altNames.length > 0 && <p className="mt-1 text-sm text-white/70">Also known as {s.altNames.join(', ')}</p>}</div>
            <div className="flex items-center gap-3"><StatusBadge status={s.conservation.status} long /><FavButton id={s.id} /></div>
          </div>
          {hero.img && <p className="mt-4 text-xs text-white/60">Photo via <a className="underline" href={hero.img.page}>Wikipedia</a> — see the page for author and licence.</p>}
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-10">
          <nav className="flex flex-wrap gap-2" aria-label="On this page">{sections.map(([i, l]) => <a key={i} href={`#${i}`} onClick={(e) => { e.preventDefault(); document.getElementById(i)?.scrollIntoView({ behavior: 'smooth' }); }} className="rounded-full bg-sand-100 px-3 py-1 text-xs font-medium hover:bg-sand-200">{l}</a>)}</nav>
          <Block id="overview" title="Overview"><p className="text-lg">{s.overview}</p></Block>
          <Block id="physical" title="Physical characteristics"><P v={s.physical} /><dl className="divide-y divide-sand-200 rounded-xl bg-white px-4 ring-1 ring-sand-300/70"><Row k="Average size" v={s.size ?? NA} /><Row k="Average weight" v={s.weight ?? NA} /><Row k="Lifespan" v={s.lifespan ?? NA} /></dl></Block>
          <Block id="habitat" title="Habitat & geographical distribution"><P label="Habitat." v={s.habitat} /><P label="Distribution." v={s.distribution} /><p><strong className="text-forest-900">Native to </strong>{s.nativeTo.join(', ')}</p><div className="flex flex-wrap gap-2">{s.habitats.map((h) => <span key={h} className="rounded-full bg-olive-300/40 px-3 py-1 text-xs font-medium">{HABITAT_LABELS[h]}</span>)}{s.regions.map((r) => <span key={r} className="rounded-full bg-sand-200 px-3 py-1 text-xs font-medium">{REGION_LABELS[r]}</span>)}</div></Block>
          <Block id="diet" title="Diet & feeding habits"><P v={s.diet} /><P label="Feeding behaviour." v={s.feeding} /><div className="flex flex-wrap gap-2">{s.dietTypes.map((d) => <span key={d} className="rounded-full bg-olive-300/40 px-3 py-1 text-xs font-medium">{DIET_LABELS[d]}</span>)}</div></Block>
          <Block id="behaviour" title="Behaviour & adaptations"><P v={s.behaviour} /><ul className="list-disc space-y-1 pl-5">{s.adaptations.map((a) => <li key={a}>{a}</li>)}</ul><P label="Ecological role." v={s.ecologicalRole} /><P label="Natural predators." v={s.predators} /></Block>
          <Block id="reproduction" title="Reproduction & lifespan"><P v={s.reproduction} /><P label="Lifespan." v={s.lifespan} /></Block>
          <Block id="conservation" title="Threats & conservation">
            <div className="rounded-xl bg-white p-4 ring-1 ring-sand-300/70"><div className="flex flex-wrap items-center gap-3"><StatusBadge status={s.conservation.status} long /><span className="text-sm text-ink/60">IUCN Red List category</span></div><p className="mt-2 text-sm">{st ? st.description : UNCONFIRMED.description}</p>
              <dl className="mt-2 divide-y divide-sand-200"><Row k="Population trend" v={s.conservation.trend ? TREND_LABELS[s.conservation.trend] : NA} /><Row k="Assessment year" v={s.conservation.assessmentYear ?? NA} /></dl></div>
            <P label="Major threats." v={s.threats} /><P label="Conservation efforts." v={s.conservation.efforts} />
          </Block>
          <Block id="facts" title="Interesting facts"><ul className="list-disc space-y-1 pl-5">{s.facts.map((f) => <li key={f}>{f}</li>)}</ul></Block>
          <Block id="references" title="Scientific references & sources">
            <p className="text-sm">This record is stored locally in the index and is not live-connected to any external database. Links below open searches or pages on the source sites so you can verify the name, classification and current IUCN category. Always check the Red List entry for the latest assessment.</p>
            <ul className="grid gap-2 sm:grid-cols-2">{referenceLinks(s).map((r) => <li key={r.name}><a href={r.url} target="_blank" rel="noopener noreferrer" className="block rounded-lg bg-white px-4 py-2.5 ring-1 ring-sand-300/70 transition hover:bg-sand-100"><span className="font-medium text-forest-800">{r.name} ↗</span> <span className="text-xs text-ink/60">{r.note}</span></a></li>)}</ul>
          </Block>
        </div>
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl bg-sand-100 p-5 ring-1 ring-sand-300/70"><h2 className="font-display text-lg font-semibold text-forest-900">Scientific classification</h2>
            <dl className="mt-2 divide-y divide-sand-300/60">{([['Kingdom', t.kingdom], ['Phylum', t.phylum], ['Class', t.class], ['Order', t.order], ['Family', t.family], ['Genus', t.genus], ['Species', t.species]] as const).map(([k, v]) => <Row key={k} k={k} v={<i>{v}</i>} />)}</dl>
            <p className="mt-3 text-xs text-ink/60">Browsing group: {g.name} → {sub?.name}{sg ? ` → ${sg.name}` : ''}. {g.name} is a navigation group, not a taxonomic rank.</p></div>
          <button onClick={discoverRandom} className="w-full rounded-full bg-[#e0301e] px-5 py-3 font-semibold text-white hover:bg-[#c8281a]">Discover Something New</button>
        </aside>
      </div>

      {related.length > 0 && <div className="border-t border-sand-300 bg-sand-100"><div className="mx-auto max-w-7xl px-4 py-12 sm:px-6"><h2 className="font-display text-3xl font-semibold text-forest-900">Related species</h2><p className="mt-1 text-sm text-ink/70">From the same family, order or classification.</p><div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{related.map((r) => <SpeciesCard key={r.id} s={r} />)}</div></div></div>}
    </article>
  );
}
