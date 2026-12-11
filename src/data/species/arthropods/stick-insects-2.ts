import type { SpeciesRecord } from '../../types';

const data: SpeciesRecord[] = [
  {
    commonName: "Chan's megastick", scientificName: "Phobaeticus chani", altNames: [],
    subcategory: "insects", subgroup: "stick-insects",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Insecta", order: "Phasmatodea", family: "Phasmatidae", genus: "Phobaeticus", species: "chani" },
    overview: "A very long stick insect from Borneo that is one of the longest insects known. It was described in the 2000s.", physical: "Extremely long, thin twig-like body with long legs.", size: "Body about 35 cm; with legs extended about 56 cm", weight: null, lifespan: "Unknown",
    diet: "Leaves of forest plants.", dietTypes: ["herbivore"], feeding: "Feeds on leaves in the forest canopy.", behaviour: "Remains motionless by day and is a masterful twig mimic.", reproduction: "Females lay eggs which are dropped to the forest floor.",
    adaptations: ["Twig mimicry","Extreme body length","Slow, deliberate movement"], habitat: "Lowland and hill forest in Borneo.", habitats: ["tropical-forest"], distribution: "Borneo.", regions: ["asia"], nativeTo: ["Malaysia"],
    ecologicalRole: "A herbivore in forest canopy ecosystems.", predators: null, threats: "Forest loss.",
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It is one of the longest known insects.","Its record specimen is held in a museum."], wikipedia: "Phobaeticus chani",
  },
  {
    commonName: "Indian stick insect", scientificName: "Carausius morosus", altNames: ["Laboratory stick insect"],
    subcategory: "insects", subgroup: "stick-insects",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Insecta", order: "Phasmatodea", family: "Lonchodidae", genus: "Carausius", species: "morosus" },
    overview: "A slender stick insect widely kept as a pet and laboratory animal. Females can reproduce without mating.", physical: "Slender brown or green twig-like body with long, thin legs.", size: "Adults about 7–10 cm", weight: null, lifespan: "About a year",
    diet: "Leaves of privet, bramble, ivy and other plants.", dietTypes: ["herbivore"], feeding: "Eats plant leaves at night.", behaviour: "Active at night and sways like a twig in wind when disturbed.", reproduction: "Reproduces by parthenogenesis, with females laying eggs that hatch into female nymphs.",
    adaptations: ["Twig mimicry","Parthenogenesis","Ability to regrow lost legs"], habitat: "Native habitat is thought to be southern India, with captive populations worldwide.", habitats: ["tropical-forest"], distribution: "Believed to be native to southern India and widely kept in captivity.", regions: ["asia"], nativeTo: ["India"],
    ecologicalRole: "A leaf eater in its native habitat.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["Males are extremely rare.","Lost legs can be regenerated during moults."], wikipedia: "Carausius morosus",
  },
  {
    commonName: "Giant leaf insect", scientificName: "Phyllium giganteum", altNames: ["Giant Malaysian leaf insect"],
    subcategory: "insects", subgroup: "stick-insects",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Insecta", order: "Phasmatodea", family: "Phylliidae", genus: "Phyllium", species: "giganteum" },
    overview: "A big leaf-mimicking insect of Southeast Asian forests. Its body looks like a leaf, complete with veins.", physical: "Broad, flattened green body and leaf-like limbs with vein patterns and brown edges. Females are larger and wingless in effect.", size: "Females up to about 10 cm", weight: null, lifespan: "Several months to a year",
    diet: "Leaves of guava and other plants.", dietTypes: ["herbivore"], feeding: "Feeds on leaves at night.", behaviour: "Stays still by day and sways like a leaf in the breeze.", reproduction: "Females drop seed-like eggs onto the forest floor.",
    adaptations: ["Leaf-shaped body","Swaying movements that mimic leaves","Seed-like eggs"], habitat: "Tropical forest in Malaysia.", habitats: ["tropical-forest"], distribution: "Peninsular Malaysia and nearby areas.", regions: ["asia"], nativeTo: ["Malaysia"],
    ecologicalRole: "A herbivore.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["Its eggs resemble seeds.","The body copies leaf veins and even chew marks."], wikipedia: "Phyllium giganteum",
  },
];

export default data;
