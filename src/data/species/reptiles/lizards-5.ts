import type { SpeciesRecord, IucnStatus } from '../../types';

const T = (order: string, family: string, genus: string, species: string) =>
  ({ kingdom: 'Animalia', phylum: 'Chordata', class: 'Reptilia', order, family, genus, species }) as const;
const C = (status: IucnStatus | null, efforts: string | null) => ({ status, trend: null, assessmentYear: null, efforts });

const lizards5: SpeciesRecord[] = [
  {
    commonName: 'Ocellated skink',
    scientificName: 'Chalcides ocellatus',
    altNames: ['Eyed skink'],
    subcategory: 'lizards',
    taxonomy: T('Squamata', 'Scincidae', 'Chalcides', 'ocellatus'),
    overview: 'A smooth-scaled skink of the Mediterranean region, North Africa and western Asia, with eye-like spots on its back.',
    physical: 'Brownish body with rows of white-centred dark spots, small legs and a glossy skin.',
    size: 'Typically 20–30 cm in total length',
    weight: null,
    lifespan: null,
    diet: 'Insects, spiders and other small invertebrates.',
    dietTypes: ['insectivore'],
    feeding: 'Hunts on the ground among stones and low vegetation.',
    behaviour: 'Basks near cover and darts into crevices or sand when disturbed.',
    reproduction: 'Live-bearing.',
    adaptations: ['Smooth scales for rapid movement through sand', 'Spotted camouflage', 'Tail autotomy'],
    habitat: 'Dry, sandy and rocky ground with sparse vegetation.',
    habitats: ['desert', 'scrubland', 'coastal'],
    distribution: 'Southern Europe, North Africa and south-western Asia.',
    regions: ['europe', 'africa', 'asia'],
    nativeTo: ['Italy', 'Egypt', 'Morocco', 'Greece', 'Pakistan'],
    ecologicalRole: 'A small predator of ground invertebrates.',
    predators: 'Snakes, birds and small mammals.',
    threats: 'Habitat loss in places; widespread.',
    conservation: C('LC', null),
    facts: ['It gives birth to live young.', 'It is sometimes called the eyed skink for its spots.'],
    wikipedia: 'Ocellated skink',
  },
];

export default lizards5;
