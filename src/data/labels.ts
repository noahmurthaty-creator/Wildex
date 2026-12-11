import type { DietType, Habitat, IucnStatus, PopulationTrend, Region } from './types';

export const HABITAT_LABELS: Record<Habitat, string> = {
  'tropical-forest': 'Tropical forest',
  'temperate-forest': 'Temperate forest',
  grassland: 'Grassland',
  savanna: 'Savanna',
  desert: 'Desert',
  scrubland: 'Scrubland',
  mountain: 'Mountain',
  tundra: 'Tundra',
  polar: 'Polar',
  wetland: 'Wetland',
  freshwater: 'Freshwater',
  coastal: 'Coastal',
  marine: 'Marine',
  'deep-sea': 'Deep sea',
  cave: 'Cave',
  urban: 'Urban',
};

export const REGION_LABELS: Record<Region, string> = {
  africa: 'Africa',
  madagascar: 'Madagascar',
  europe: 'Europe',
  asia: 'Asia',
  'north-america': 'North America',
  'central-america': 'Central America & Caribbean',
  'south-america': 'South America',
  oceania: 'Oceania',
  antarctica: 'Antarctica',
  oceans: 'Open ocean',
};

export const DIET_LABELS: Record<DietType, string> = {
  carnivore: 'Carnivore',
  piscivore: 'Piscivore (fish)',
  insectivore: 'Insectivore',
  herbivore: 'Herbivore',
  frugivore: 'Frugivore (fruit)',
  nectarivore: 'Nectarivore',
  omnivore: 'Omnivore',
  scavenger: 'Scavenger',
  'filter-feeder': 'Filter feeder',
  detritivore: 'Detritivore',
  parasite: 'Parasite',
};

export const TREND_LABELS: Record<PopulationTrend, string> = {
  increasing: 'Increasing',
  stable: 'Stable',
  decreasing: 'Decreasing',
  unknown: 'Unknown',
};

export interface StatusInfo {
  code: IucnStatus;
  name: string;
  description: string;
  /** Tailwind classes for the badge. */
  badge: string;
  /** Solid colour used for dots and bars. */
  color: string;
  threatened: boolean;
}

/** IUCN Red List categories in official order. */
export const IUCN_CATEGORIES: StatusInfo[] = [
  { code: 'EX', name: 'Extinct', description: 'There is no reasonable doubt that the last individual has died.', badge: 'bg-[#1c1c1a] text-white', color: '#1c1c1a', threatened: false },
  { code: 'EW', name: 'Extinct in the Wild', description: 'Known only to survive in cultivation, in captivity or as naturalised populations well outside its past range.', badge: 'bg-[#3d4a57] text-white', color: '#3d4a57', threatened: false },
  { code: 'CR', name: 'Critically Endangered', description: 'Facing an extremely high risk of extinction in the wild.', badge: 'bg-[#a3312a] text-white', color: '#a3312a', threatened: true },
  { code: 'EN', name: 'Endangered', description: 'Facing a very high risk of extinction in the wild.', badge: 'bg-[#c4652b] text-white', color: '#c4652b', threatened: true },
  { code: 'VU', name: 'Vulnerable', description: 'Facing a high risk of extinction in the wild.', badge: 'bg-[#d1a33a] text-[#2a2410]', color: '#d1a33a', threatened: true },
  { code: 'NT', name: 'Near Threatened', description: 'Close to qualifying for, or likely to qualify for, a threatened category in the near future.', badge: 'bg-[#9aa45a] text-[#1f2410]', color: '#9aa45a', threatened: false },
  { code: 'LC', name: 'Least Concern', description: 'Evaluated and does not qualify for a threatened or Near Threatened category; widespread and abundant taxa are included here.', badge: 'bg-[#4f7a52] text-white', color: '#4f7a52', threatened: false },
  { code: 'DD', name: 'Data Deficient', description: 'Assessed, but there is inadequate information to make a direct or indirect assessment of its risk of extinction.', badge: 'bg-[#8a8a82] text-white', color: '#8a8a82', threatened: false },
  { code: 'NE', name: 'Not Evaluated', description: 'Has not yet been evaluated against the IUCN Red List criteria.', badge: 'bg-transparent text-[#5a5a52] ring-1 ring-inset ring-[#b8b4a6]', color: '#b8b4a6', threatened: false },
];

export const STATUS_BY_CODE: Record<IucnStatus, StatusInfo> = Object.fromEntries(
  IUCN_CATEGORIES.map((c) => [c.code, c]),
) as Record<IucnStatus, StatusInfo>;

export const UNCONFIRMED = {
  name: 'Not yet confirmed',
  description:
    'This index has not yet recorded a confirmed IUCN category for this species. This is not the same as Not Evaluated (never assessed) or Data Deficient (assessed, insufficient data).',
  badge: 'bg-[#efe9da] text-[#6b6656] ring-1 ring-inset ring-dashed ring-[#c9c2ad]',
  color: '#d9d2bf',
};

export const THREATENED: IucnStatus[] = ['CR', 'EN', 'VU'];

/** Tile colours per browsing group. `fish` is reserved: the index has no fish group yet. */
export const GROUP_COLORS: Record<string, { bg: string; fg: string }> = {
  reptiles: { bg: '#3f7a4a', fg: '#e3efe1' },
  amphibians: { bg: '#8a6a44', fg: '#f1e6d6' },
  birds: { bg: '#7d8083', fg: '#eceeef' },
  mammals: { bg: '#a3312a', fg: '#f6e2df' },
  crustaceans: { bg: '#c9702b', fg: '#fbebd9' },
  fish: { bg: '#3b6f9e', fg: '#e0ecf6' },
  arthropods: { bg: '#1f1f1f', fg: '#e6e6e0' },
};
