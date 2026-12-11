import type { GroupId, Species, SpeciesRecord } from '../types';
import reptiles from './reptiles';
import amphibians from './amphibians';
import mammals from './mammals';
import birds from './birds';
import fish from './fish';
import arthropods from './arthropods';
import crustaceans from './crustaceans';

export const RAW_BY_GROUP: Record<GroupId, SpeciesRecord[]> = {
  reptiles,
  amphibians,
  mammals,
  birds,
  fish,
  arthropods,
  crustaceans,
};

export function slugify(scientificName: string): string {
  return scientificName
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Every species in the index, with derived id and group. */
export const SPECIES: Species[] = (Object.keys(RAW_BY_GROUP) as GroupId[]).flatMap((group) =>
  RAW_BY_GROUP[group].map((r) => ({ ...r, id: slugify(r.scientificName), group })),
);

export const SPECIES_BY_ID: Map<string, Species> = new Map(SPECIES.map((s) => [s.id, s]));
