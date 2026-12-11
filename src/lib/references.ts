import type { Species } from '../data/types';

export interface Reference {
  source: string;
  label: string;
  url: string;
  note: string;
}

export function referencesFor(s: Species): Reference[] {
  const q = encodeURIComponent(s.scientificName);
  return [
    {
      source: 'IUCN Red List',
      label: `Search the IUCN Red List for ${s.scientificName}`,
      url: `https://www.iucnredlist.org/search?query=${q}&searchType=species`,
      note: 'Authoritative source for conservation status, population trend and assessment date.',
    },
    {
      source: 'GBIF',
      label: `GBIF species search: ${s.scientificName}`,
      url: `https://www.gbif.org/species/search?q=${q}`,
      note: 'Accepted name, synonyms and occurrence records.',
    },
    {
      source: 'Catalogue of Life',
      label: `Catalogue of Life: ${s.scientificName}`,
      url: `https://www.catalogueoflife.org/data/search?q=${q}`,
      note: 'Checklist of accepted scientific names and classification.',
    },
    {
      source: 'Encyclopedia of Life',
      label: `Encyclopedia of Life: ${s.scientificName}`,
      url: `https://eol.org/search?q=${q}`,
      note: 'Aggregated species pages, media and traits.',
    },
    {
      source: 'Wikipedia',
      label: `Wikipedia: ${s.wikipedia}`,
      url: `https://en.wikipedia.org/wiki/${encodeURIComponent(s.wikipedia.replace(/ /g, '_'))}`,
      note: 'General overview, with images in the article.',
    },
  ];
}
