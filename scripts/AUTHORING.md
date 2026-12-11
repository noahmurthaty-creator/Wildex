# Species authoring guide

Records follow `SpeciesRecord` in `src/data/types.ts`. Valid subcategory/subgroup ids are in `src/data/classification.ts`.

## File layout

One file per subcategory (or subgroup) inside `src/data/species/<group>/`, e.g. `snakes.ts`:

```ts
import type { SpeciesRecord } from '../../types';

const snakes: SpeciesRecord[] = [
  { ...record },
];

export default snakes;
```

Then `src/data/species/<group>/index.ts` imports every file and exports one combined array as default.
Keep each file under ~20 records (split e.g. `snakes-1.ts`, `snakes-2.ts` if needed).

## Accuracy rules (non-negotiable)

- Only write facts you are confident are correct and widely documented. If unsure of a value, use `null`
  (renders "Information unavailable"). Never invent numbers.
- `scientificName` must be the currently accepted binomial; taxonomy must match it exactly
  (`genus` = first word, `species` = epithet only). Use the current accepted family/order.
- `conservation.status`: the IUCN Red List category you are confident is current. If you are not confident,
  use `null` (renders "Not yet confirmed"). Use `'NE'` only when you are confident the species has never been
  assessed. Use `'DD'` only when it is actually listed as Data Deficient. Rarity is not a status.
- `conservation.assessmentYear` and `conservation.trend`: only when confident; otherwise `null`.
- No population counts or statistics. No references or URLs (reference links are generated automatically
  from the scientific name).
- `wikipedia`: the exact English Wikipedia article title for the species (usually the common name, e.g. "Gharial",
  "Gaboon viper"; sometimes the scientific name). It is used to fetch the photo live.
- Prose fields: 1–3 concise sentences each, factual, encyclopedic register. `adaptations`: 2–4 short items.
  `facts`: 2–3 short, genuinely interesting, accurate items.
- `size`/`weight`/`lifespan`: short ranges with units, e.g. "3.5–4.5 m (adult males)", "Up to 160 kg", "Around 40–60 years".

## Example

```ts
{
  commonName: 'Gharial',
  scientificName: 'Gavialis gangeticus',
  altNames: ['Gavial', 'Fish-eating crocodile'],
  subcategory: 'crocodilians',
  taxonomy: { kingdom: 'Animalia', phylum: 'Chordata', class: 'Reptilia', order: 'Crocodilia', family: 'Gavialidae', genus: 'Gavialis', species: 'gangeticus' },
  overview: 'A large, fish-eating crocodilian of the Indian subcontinent, recognisable by its extremely long, slender snout. It is one of the most aquatic crocodilians and rarely leaves the water except to bask and nest.',
  physical: 'Olive-grey to tan body with a pale belly and a narrow snout lined with over 100 interlocking teeth. Mature males develop a bulbous growth, the "ghara", on the snout tip.',
  size: 'Males typically 3–5 m; females 2.6–4.5 m',
  weight: null,
  lifespan: null,
  diet: 'Mainly fish; juveniles also take insects, crustaceans and frogs.',
  dietTypes: ['piscivore'],
  feeding: 'Sweeps its thin snout sideways through the water to snap at passing fish, a technique suited to fast, low-drag strikes.',
  behaviour: 'Highly aquatic and poorly adapted to walking on land. Basks on sandbanks during the day.',
  reproduction: 'Females dig nests in sandbanks during the dry season and lay large clutches; the female guards the nest and hatchlings.',
  adaptations: ['Long, slender snout with low water resistance', 'Interlocking needle-like teeth for gripping fish', 'Male ghara used in acoustic and visual displays'],
  habitat: 'Deep, fast-flowing rivers with sandbanks used for basking and nesting.',
  habitats: ['freshwater'],
  distribution: 'Now restricted to a few river systems in northern India and Nepal.',
  regions: ['asia'],
  nativeTo: ['India', 'Nepal'],
  ecologicalRole: 'A top predator of river fish communities and an indicator of healthy river systems.',
  predators: 'Adults have few natural predators; eggs and hatchlings are taken by jackals, birds and fish.',
  threats: 'Habitat loss from dams, barrages and sand mining, entanglement in fishing nets, and reduced river flow.',
  conservation: { status: 'CR', trend: null, assessmentYear: null, efforts: 'Captive breeding and release programmes in India and Nepal, and protected river sanctuaries such as the National Chambal Sanctuary.' },
  facts: ['The name comes from "ghara", a Hindi word for a pot, after the male\'s snout knob.', 'It is the only surviving member of the family Gavialidae.'],
  wikipedia: 'Gharial',
}
```

## Validate

Run `node scripts/gen-index.mjs && tsx scripts/validate.ts <group>` — fix every error. Warnings about families not ending in -idae are fine
only if the family name is genuinely correct.
