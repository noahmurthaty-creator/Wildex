import { RAW_BY_GROUP, slugify } from '../src/data/species/index';
import { GROUP_BY_ID } from '../src/data/classification';
import type { GroupId, SpeciesRecord } from '../src/data/types';

const IUCN = ['EX', 'EW', 'CR', 'EN', 'VU', 'NT', 'LC', 'DD', 'NE'];
const TRENDS = ['increasing', 'stable', 'decreasing', 'unknown'];
const DIETS = ['carnivore','piscivore','insectivore','herbivore','frugivore','nectarivore','omnivore','scavenger','filter-feeder','detritivore','parasite'];
const HABITATS = ['tropical-forest','temperate-forest','grassland','savanna','desert','scrubland','mountain','tundra','polar','wetland','freshwater','coastal','marine','deep-sea','cave','urban'];
const REGIONS = ['africa','madagascar','europe','asia','north-america','central-america','south-america','oceania','antarctica','oceans'];
const EXPECTED_CLASS: Partial<Record<GroupId, string[]>> = {
  reptiles: ['Reptilia'],
  amphibians: ['Amphibia'],
  mammals: ['Mammalia'],
  birds: ['Aves'],
  fish: ['Actinopterygii', 'Chondrichthyes', 'Sarcopterygii', 'Myxini', 'Hyperoartia', 'Petromyzonti', 'Cephalaspidomorphi', 'Holocephali', 'Elasmobranchii'],
};
const EXPECTED_PHYLUM: Record<GroupId, string> = {
  reptiles: 'Chordata', amphibians: 'Chordata', mammals: 'Chordata', birds: 'Chordata', fish: 'Chordata',
  arthropods: 'Arthropoda', crustaceans: 'Arthropoda',
};

const only = process.argv[2] as GroupId | undefined;
const groups = (only ? [only] : Object.keys(RAW_BY_GROUP)) as GroupId[];
const errors: string[] = [];
const warnings: string[] = [];
const seenSci = new Map<string, string>();
const seenCommon = new Map<string, string>();
const seenWiki = new Map<string, string>();

// Always check duplicates across ALL groups.
for (const g of Object.keys(RAW_BY_GROUP) as GroupId[]) {
  for (const r of RAW_BY_GROUP[g]) {
    const id = slugify(r.scientificName);
    if (seenSci.has(id)) errors.push(`DUPLICATE scientific name ${r.scientificName} (${g} and ${seenSci.get(id)})`);
    seenSci.set(id, g);
    const c = r.commonName.toLowerCase();
    if (seenCommon.has(c)) errors.push(`DUPLICATE common name "${r.commonName}" (${g} and ${seenCommon.get(c)})`);
    seenCommon.set(c, g);
    const w = r.wikipedia?.toLowerCase();
    if (w && seenWiki.has(w)) warnings.push(`Shared Wikipedia title "${r.wikipedia}" (${r.scientificName} / ${seenWiki.get(w)})`);
    if (w) seenWiki.set(w, r.scientificName);
  }
}

const nonEmpty = (v: unknown) => typeof v === 'string' && v.trim().length > 0;

for (const g of groups) {
  const group = GROUP_BY_ID[g];
  const list = RAW_BY_GROUP[g];
  const counts: Record<string, number> = {};
  for (const r of list as SpeciesRecord[]) {
    const tag = `[${g}] ${r.scientificName || r.commonName}`;
    const e = (m: string) => errors.push(`${tag}: ${m}`);
    for (const k of ['commonName','scientificName','overview','physical','diet','feeding','behaviour','reproduction','habitat','distribution','ecologicalRole','wikipedia'] as const) {
      if (!nonEmpty(r[k])) e(`missing ${k}`);
    }
    for (const k of ['size','weight','lifespan','predators','threats'] as const) {
      if (!(r[k] === null || nonEmpty(r[k]))) e(`${k} must be a non-empty string or null`);
    }
    if (!Array.isArray(r.altNames)) e('altNames must be an array');
    if (!Array.isArray(r.adaptations) || r.adaptations.length < 2) e('needs >= 2 adaptations');
    if (!Array.isArray(r.facts) || r.facts.length < 2) e('needs >= 2 facts');
    if (!Array.isArray(r.nativeTo) || (r.nativeTo.length < 1 && !r.regions?.includes('oceans'))) e('needs >= 1 nativeTo (empty allowed only for open-ocean species)');
    const sub = group.subcategories.find((s) => s.id === r.subcategory);
    if (!sub) e(`unknown subcategory "${r.subcategory}"`);
    else if (sub.subgroups) {
      if (!r.subgroup || !sub.subgroups.find((x) => x.id === r.subgroup)) e(`subcategory ${sub.id} requires a valid subgroup (got "${r.subgroup}")`);
    } else if (r.subgroup) e(`subcategory ${sub.id} has no subgroups (got "${r.subgroup}")`);
    counts[r.subcategory + (r.subgroup ? '/' + r.subgroup : '')] = (counts[r.subcategory + (r.subgroup ? '/' + r.subgroup : '')] || 0) + 1;

    const t = r.taxonomy;
    if (!t) { e('missing taxonomy'); continue; }
    if (t.kingdom !== 'Animalia') e('kingdom must be Animalia');
    if (t.phylum !== EXPECTED_PHYLUM[g]) e(`phylum ${t.phylum} unexpected for ${g}`);
    const ec = EXPECTED_CLASS[g];
    if (ec && !ec.includes(t.class)) e(`class ${t.class} unexpected for ${g}`);
    for (const k of ['class','order','family','genus','species'] as const) if (!nonEmpty(t[k])) e(`taxonomy.${k} missing`);
    const parts = r.scientificName.split(' ');
    if (parts.length < 2) e('scientificName must be binomial');
    if (parts[0] !== t.genus) e(`genus "${t.genus}" does not match scientific name`);
    if (parts.slice(1).join(' ') !== t.species) e(`species epithet "${t.species}" does not match scientific name`);
    if (!/^[A-Z][a-z]+ [a-z-]+( [a-z-]+)?$/.test(r.scientificName)) e('scientificName format looks wrong');
    if (t.family && !/idae$/.test(t.family)) warnings.push(`${tag}: family "${t.family}" does not end in -idae`);

    for (const d of r.dietTypes ?? []) if (!DIETS.includes(d)) e(`bad dietType ${d}`);
    if (!r.dietTypes?.length) e('needs >= 1 dietType');
    for (const h of r.habitats ?? []) if (!HABITATS.includes(h)) e(`bad habitat ${h}`);
    if (!r.habitats?.length) e('needs >= 1 habitat');
    for (const x of r.regions ?? []) if (!REGIONS.includes(x)) e(`bad region ${x}`);
    if (!r.regions?.length) e('needs >= 1 region');

    const c = r.conservation;
    if (!c) { e('missing conservation'); continue; }
    if (c.status !== null && !IUCN.includes(c.status)) e(`bad status ${c.status}`);
    if (c.trend !== null && !TRENDS.includes(c.trend)) e(`bad trend ${c.trend}`);
    if (c.assessmentYear !== null && (typeof c.assessmentYear !== 'number' || c.assessmentYear < 1990 || c.assessmentYear > 2026)) e('bad assessmentYear');
    if (!(c.efforts === null || nonEmpty(c.efforts))) e('efforts must be string or null');
  }
  console.log(`${g}: ${list.length} species`);
  for (const [k, v] of Object.entries(counts).sort()) console.log(`   ${k.padEnd(32)} ${v}`);
}

if (warnings.length) { console.log(`\n${warnings.length} warning(s):`); warnings.forEach((w) => console.log('  ! ' + w)); }
if (errors.length) { console.log(`\n${errors.length} error(s):`); errors.forEach((w) => console.log('  ✗ ' + w)); process.exit(1); }
console.log('\nOK — no errors.');
