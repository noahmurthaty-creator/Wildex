export type GroupId =
  | 'reptiles'
  | 'amphibians'
  | 'mammals'
  | 'birds'
  | 'fish'
  | 'arthropods'
  | 'crustaceans';

/** IUCN Red List categories. `null` on a record means "not yet confirmed". */
export type IucnStatus = 'EX' | 'EW' | 'CR' | 'EN' | 'VU' | 'NT' | 'LC' | 'DD' | 'NE';

export type PopulationTrend = 'increasing' | 'stable' | 'decreasing' | 'unknown';

export type DietType =
  | 'carnivore'
  | 'piscivore'
  | 'insectivore'
  | 'herbivore'
  | 'frugivore'
  | 'nectarivore'
  | 'omnivore'
  | 'scavenger'
  | 'filter-feeder'
  | 'detritivore'
  | 'parasite';

export type Habitat =
  | 'tropical-forest'
  | 'temperate-forest'
  | 'grassland'
  | 'savanna'
  | 'desert'
  | 'scrubland'
  | 'mountain'
  | 'tundra'
  | 'polar'
  | 'wetland'
  | 'freshwater'
  | 'coastal'
  | 'marine'
  | 'deep-sea'
  | 'cave'
  | 'urban';

export type Region =
  | 'africa'
  | 'madagascar'
  | 'europe'
  | 'asia'
  | 'north-america'
  | 'central-america'
  | 'south-america'
  | 'oceania'
  | 'antarctica'
  | 'oceans';

export interface Taxonomy {
  kingdom: 'Animalia';
  phylum: string;
  /** Class (e.g. "Reptilia", "Insecta", "Malacostraca"). */
  class: string;
  order: string;
  family: string;
  genus: string;
  /** Specific epithet only, e.g. "gangeticus". */
  species: string;
}

export interface Conservation {
  /** IUCN category, or null when it could not be confirmed for this record. */
  status: IucnStatus | null;
  /** Population trend as reported by IUCN, or null when unknown. */
  trend: PopulationTrend | null;
  /** Year of the IUCN assessment, or null when not recorded. */
  assessmentYear: number | null;
  efforts: string | null;
}

/** One species record exactly as authored in the data files. */
export interface SpeciesRecord {
  commonName: string;
  scientificName: string;
  altNames: string[];
  /** Subcategory id inside the group, e.g. "snakes", "insects". */
  subcategory: string;
  /** Optional third level, e.g. "beetles" under insects, "spiders" under arachnids. */
  subgroup?: string;
  taxonomy: Taxonomy;

  overview: string;
  physical: string;
  size: string | null;
  weight: string | null;
  lifespan: string | null;

  diet: string;
  dietTypes: DietType[];
  feeding: string;
  behaviour: string;
  reproduction: string;
  adaptations: string[];

  habitat: string;
  habitats: Habitat[];
  distribution: string;
  regions: Region[];
  nativeTo: string[];
  ecologicalRole: string;
  predators: string | null;
  threats: string | null;

  conservation: Conservation;
  facts: string[];

  /** Exact English Wikipedia article title, used for the live photo and as a reference link. */
  wikipedia: string;
}

/** A record after loading: adds derived fields used by the UI. */
export interface Species extends SpeciesRecord {
  id: string;
  group: GroupId;
}
