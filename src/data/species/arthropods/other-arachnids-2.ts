import type { SpeciesRecord } from '../../types';

const data: SpeciesRecord[] = [
  {
    commonName: "Common harvestman", scientificName: "Phalangium opilio", altNames: ["Daddy long-legs"],
    subcategory: "arachnids", subgroup: "other-arachnids",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Arachnida", order: "Opiliones", family: "Phalangiidae", genus: "Phalangium", species: "opilio" },
    overview: "A widespread harvestman with long thin legs. It is not a spider.", physical: "Small oval body with long thin legs and a single body segment.", size: "Body about 5–9 mm", weight: null, lifespan: "About a year",
    diet: "Small invertebrates and plant matter.", dietTypes: ["omnivore"], feeding: "Hunts small prey and scavenges.", behaviour: "Active at night and in daytime.", reproduction: "Females lay eggs in soil.",
    adaptations: ["Long legs","No silk or venom","Defensive scent glands"], habitat: "Gardens, fields and woodland.", habitats: ["grassland","urban"], distribution: "Worldwide.", regions: ["europe","asia","north-america"], nativeTo: ["United Kingdom","Germany","France"],
    ecologicalRole: "A predator and scavenger.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It is not a spider.","It has a single fused body region."], wikipedia: "Phalangium opilio",
  },
];

export default data;
