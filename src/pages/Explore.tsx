import { useMemo } from 'react';
import { navigate, buildQuery } from '../lib/router';
import { GROUPS, GROUP_BY_ID, findSubcategory, findSubgroup } from '../data/classification';
import { DIET_LABELS, HABITAT_LABELS, IUCN_CATEGORIES, REGION_LABELS } from '../data/labels';
import { applyFilters, EMPTY_FILTERS, filtersFromQuery, hasActiveFilters, type Filters } from '../lib/search';
import { Breadcrumb, SpeciesCard } from '../components/ui';
import type { GroupId } from '../data/types';

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return (
    <label className="block text-xs font-semibold uppercase tracking-wide text-olive-500">
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 block w-full rounded-lg border border-sand-300 bg-white px-3 py-2 text-sm font-normal normal-case tracking-normal text-ink">
        <option value="">All</option>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
}

export default function Explore({ query }: { query: URLSearchParams }) {
  const f = filtersFromQuery(query);
  const set = (patch: Partial<Filters>) => {
    const next = { ...f, ...patch };
    if (patch.group !== undefined && patch.group !== f.group) { next.sub = ''; next.subgroup = ''; }
    if (patch.sub !== undefined && patch.sub !== f.sub) next.subgroup = '';
    navigate('/explore' + buildQuery({
      q: next.q, group: next.group, sub: next.sub, subgroup: next.subgroup, status: next.status, habitat: next.habitat, region: next.region, diet: next.diet,
      sort: next.sort === (next.q ? 'relevance' : 'az') ? '' : next.sort,
    }), { replace: true });
  };
  const results = useMemo(() => applyFilters(f), [query.toString()]); // eslint-disable-line react-hooks/exhaustive-deps
  const group = f.group ? GROUP_BY_ID[f.group as GroupId] : undefined;
  const sub = group && f.sub ? findSubcategory(group.id, f.sub) : undefined;
  const sg = group && sub && f.subgroup ? findSubgroup(group.id, sub.id, f.subgroup) : undefined;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Breadcrumb items={[{ label: 'Wildex', to: '/' }, { label: 'Explore Species', to: group ? '/explore' : undefined }, ...(group ? [{ label: group.name, to: sub ? `/explore?group=${group.id}` : undefined }] : []), ...(sub ? [{ label: sub.name, to: sg ? `/explore?group=${group!.id}&sub=${sub.id}` : undefined }] : []), ...(sg ? [{ label: sg.name }] : [])]} />
      <h1 className="mt-3 font-display text-4xl font-semibold text-forest-900">{sg?.name ?? sub?.name ?? group?.name ?? 'Explore Species'}</h1>
      {(sub?.description ?? group?.description) && <p className="mt-2 max-w-3xl text-ink/75">{sub?.description ?? group?.description}</p>}

      <div className="mt-6 rounded-2xl bg-sand-100 p-4 ring-1 ring-sand-300/70">
        <input type="search" value={f.q} onChange={(e) => set({ q: e.target.value, sort: e.target.value && f.sort === 'az' && !query.get('sort') ? 'relevance' : f.sort })} placeholder="Search common name, scientific name, family, genus, order, classification…" aria-label="Search species" className="w-full rounded-full border border-sand-300 bg-white px-5 py-3 outline-none focus:border-olive-500" />
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Select label="Classification" value={f.group} onChange={(v) => set({ group: v })} options={GROUPS.map((g) => [g.id, g.name])} />
          <Select label="Subcategory" value={f.sub} onChange={(v) => set({ sub: v })} options={(group?.subcategories ?? []).map((s) => [s.id, s.name])} />
          {sub?.subgroups ? <Select label="Group" value={f.subgroup} onChange={(v) => set({ subgroup: v })} options={sub.subgroups.map((s) => [s.id, s.name])} /> : <div className="hidden lg:block" />}
          <Select label="Conservation status" value={f.status} onChange={(v) => set({ status: v })} options={[...IUCN_CATEGORIES.map((c) => [c.code, `${c.name} (${c.code})`] as [string, string]), ['unconfirmed', 'Not yet confirmed']]} />
          <Select label="Habitat" value={f.habitat} onChange={(v) => set({ habitat: v })} options={Object.entries(HABITAT_LABELS)} />
          <Select label="Region" value={f.region} onChange={(v) => set({ region: v })} options={Object.entries(REGION_LABELS)} />
          <Select label="Diet" value={f.diet} onChange={(v) => set({ diet: v })} options={Object.entries(DIET_LABELS)} />
          <label className="block text-xs font-semibold uppercase tracking-wide text-olive-500">Sort
            <select value={f.sort} onChange={(e) => set({ sort: e.target.value as Filters['sort'] })} className="mt-1 block w-full rounded-lg border border-sand-300 bg-white px-3 py-2 text-sm font-normal normal-case tracking-normal text-ink">
              {f.q && <option value="relevance">Relevance</option>}
              <option value="az">Name A → Z</option>
              <option value="za">Name Z → A</option>
            </select>
          </label>
        </div>
        <div className="mt-4 flex items-center justify-between text-sm">
          <p aria-live="polite" className="text-ink/70"><strong className="text-forest-900">{results.length}</strong> species</p>
          {hasActiveFilters(f) && <button onClick={() => navigate('/explore' + buildQuery({ sort: EMPTY_FILTERS.sort === 'az' ? '' : '' }), { replace: true })} className="rounded-full px-4 py-1.5 font-semibold text-forest-700 ring-1 ring-forest-700/30 hover:bg-forest-800 hover:text-white">Clear filters</button>}
        </div>
      </div>

      {results.length ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{results.map((s) => <SpeciesCard key={s.id} s={s} />)}</div>
      ) : (
        <p className="mt-16 text-center text-ink/70">No species match these filters. Try clearing some of them.</p>
      )}
    </div>
  );
}
