import type { SpeciesRecord } from '../../types';

const data: SpeciesRecord[] = [
  {
    commonName: "House centipede", scientificName: "Scutigera coleoptrata", altNames: [],
    subcategory: "myriapods",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Chilopoda", order: "Scutigeromorpha", family: "Scutigeridae", genus: "Scutigera", species: "coleoptrata" },
    overview: "A long-legged centipede that lives in homes and is native to the Mediterranean region.", physical: "Yellow-grey body with long banded legs and 15 pairs of legs.", size: "Body about 2.5–3.5 cm", weight: null, lifespan: "Several years",
    diet: "Insects and spiders.", dietTypes: ["insectivore"], feeding: "Hunts fast and kills prey with venom.", behaviour: "Fast runner, nocturnal.", reproduction: "Females lay eggs in soil.",
    adaptations: ["Fast running","Venomous forcipules","Long sensory antennae"], habitat: "Damp areas in houses and gardens.", habitats: ["urban","temperate-forest"], distribution: "Native to the Mediterranean; introduced worldwide.", regions: ["europe","north-america"], nativeTo: ["Spain","Italy","Greece"],
    ecologicalRole: "Predator of household pests.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It has 15 pairs of legs.","It is mostly harmless to humans."], wikipedia: "House centipede",
  },
  {
    commonName: "Pill millipede", scientificName: "Glomeris marginata", altNames: [],
    subcategory: "myriapods",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Diplopoda", order: "Glomerida", family: "Glomeridae", genus: "Glomeris", species: "marginata" },
    overview: "A European millipede that rolls into a ball when threatened.", physical: "Dark shiny body with pale edges to plates.", size: "About 2 cm", weight: null, lifespan: "Several years",
    diet: "Dead leaves and decaying plants.", dietTypes: ["detritivore"], feeding: "Eats rotting leaves in the leaf litter.", behaviour: "Rolls into a tight ball.", reproduction: "Females make egg chambers of soil.",
    adaptations: ["Rolling into a ball","Armoured plates","Slow movement"], habitat: "Woodland and leaf litter.", habitats: ["temperate-forest"], distribution: "Europe.", regions: ["europe"], nativeTo: ["United Kingdom","France","Germany"],
    ecologicalRole: "Decomposer of leaf litter.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It can roll into a ball.","It is often mistaken for a woodlouse."], wikipedia: "Glomeris marginata",
  },
];

export default data;
