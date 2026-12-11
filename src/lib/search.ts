import { SPECIES } from '../data/species';
import { GROUP_BY_ID, findSubcategory, findSubgroup } from '../data/classification';
import type { Species } from '../data/types';
import { referencesFor } from './references';

export interface Filters {
  q: string;
  group: string;
  sub: string;
  subgroup: string;
  /** IUCN code, or "unconfirmed" for records without a confirmed category. */
  status: string;
  habitat: string;
  region: string;
  diet: string;
  sort: 'az' | 'za' | 'relevance';
}

export const EMPTY_FILTERS: Filters = { q: '', group: '', sub: '', subgroup: '', status: '', habitat: '', region: '', diet: '', sort: 'az' };

export function filtersFromQuery(p: URLSearchParams): Filters {
  const q = p.get('q') ?? '';
  const sortParam = p.get('sort');
  const sort: Filters['sort'] = sortParam === 'za' ? 'za' : sortParam === 'az' ? 'az' : sortParam === 'relevance' && q ? 'relevance' : q ? 'relevance' : 'az';
  return {
    q,
    group: p.get('group') ?? '',
    sub: p.get('sub') ?? '',
    subgroup: p.get('subgroup') ?? '',
    status: p.get('status') ?? '',
    habitat: p.get('habitat') ?? '',
    region: p.get('region') ?? '',
    diet: p.get('diet') ?? '',
    sort,
  };
}

export function hasActiveFilters(f: Filters) {
  return !!(f.q || f.group || f.sub || f.subgroup || f.status || f.habitat || f.region || f.diet);
}

const norm = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

interface Index {
  all: string;
  names: string;
}
const INDEX = new Map<string, Index>();
function indexOf(s: Species): Index {
  let i = INDEX.get(s.id);
  if (!i) {
    const t = s.taxonomy;
    const sub = findSubcategory(s.group, s.subcategory);
    const sg = s.subgroup ? findSubgroup(s.group, s.subcategory, s.subgroup) : undefined;
    const names = norm([s.commonName, ...s.altNames, s.scientificName].join(' | '));
    i = {
      names,
      all: norm([s.commonName, ...s.altNames, s.scientificName, t.family, t.genus, t.order, t.class, GROUP_BY_ID[s.group].name, sub?.name, sg?.name].filter(Boolean).join(' | ')),
    };
    INDEX.set(s.id, i);
  }
  return i;
}

export const statusOf = (s: Species) => s.conservation.status ?? 'unconfirmed';

function relevance(s: Species, q: string): number {
  const c = norm(s.commonName);
  if (c === q) return 100;
  if (c.startsWith(q)) return 80;
  if (c.includes(q)) return 60;
  if (norm(s.scientificName).includes(q)) return 50;
  if (indexOf(s).names.includes(q)) return 40;
  return 10;
}

/** applyFilters(filters) searches the whole index; applyFilters(pool, filters) searches a subset. */
export function applyFilters(a: Species[] | Filters, b?: Filters): Species[] {
  const pool = Array.isArray(a) ? a : SPECIES;
  const f = (Array.isArray(a) ? b : a) as Filters;
  const q = norm(f.q);
  const tokens = q.split(' ').filter(Boolean);
  const out = pool.filter((s) => {
    if (tokens.length) {
      const h = indexOf(s).all;
      if (!tokens.every((t) => h.includes(t))) return false;
    }
    if (f.group && s.group !== f.group) return false;
    if (f.sub && s.subcategory !== f.sub) return false;
    if (f.subgroup && s.subgroup !== f.subgroup) return false;
    if (f.status && statusOf(s) !== f.status) return false;
    if (f.habitat && !s.habitats.includes(f.habitat as never)) return false;
    if (f.region && !s.regions.includes(f.region as never)) return false;
    if (f.diet && !s.dietTypes.includes(f.diet as never)) return false;
    return true;
  });
  const byName = (x: Species, y: Species) => norm(x.commonName).localeCompare(norm(y.commonName));
  if (f.sort === 'relevance' && q) out.sort((x, y) => relevance(y, q) - relevance(x, q) || byName(x, y));
  else out.sort(byName);
  if (f.sort === 'za') out.reverse();
  return out;
}

/** Reference links for a species (search links into each source database). */
export function referenceLinks(s: Species) {
  return referencesFor(s).map((r) => ({ name: r.source, url: r.url, note: r.note }));
}

/** Related species: same genus, then family, order, subcategory. */
export function relatedTo(s: Species, limit = 6): Species[] {
  return SPECIES.filter((o) => o.id !== s.id)
    .map((o) => {
      let score = 0;
      if (o.taxonomy.genus === s.taxonomy.genus) score += 8;
      if (o.taxonomy.family === s.taxonomy.family) score += 4;
      if (o.taxonomy.order === s.taxonomy.order) score += 2;
      if (o.group === s.group && o.subcategory === s.subcategory) score += 1;
      return { o, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.o.commonName.localeCompare(b.o.commonName))
    .slice(0, limit)
    .map((x) => x.o);
}
