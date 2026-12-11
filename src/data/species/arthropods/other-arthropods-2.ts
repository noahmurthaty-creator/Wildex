import type { SpeciesRecord } from '../../types';

const data: SpeciesRecord[] = [
  {
    commonName: "Tri-spine horseshoe crab", scientificName: "Tachypleus tridentatus", altNames: ["Chinese horseshoe crab"],
    subcategory: "other-arthropods",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Merostomata", order: "Xiphosura", family: "Limulidae", genus: "Tachypleus", species: "tridentatus" },
    overview: "An Asian horseshoe crab with a horseshoe-shaped shell and a long tail spine.", physical: "Dark brown shell with a long tail spine.", size: "Up to about 60 cm", weight: null, lifespan: "Many years",
    diet: "Worms and molluscs.", dietTypes: ["carnivore"], feeding: "Digs in sediment for prey.", behaviour: "Moves along shallow seabeds and spawns on beaches.", reproduction: "Spawns on sandy beaches.",
    adaptations: ["Hard shell","Tail spine","Blue blood"], habitat: "Shallow coastal seas.", habitats: ["coastal","marine"], distribution: "Coastal waters of East and South-east Asia.", regions: ["asia"], nativeTo: ["China","Japan","Vietnam"],
    ecologicalRole: "A benthic predator.", predators: null, threats: "Overharvesting and coastal development.",
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It is not a true crab.","It has copper-based blue blood."], wikipedia: "Tachypleus tridentatus",
  },
];

export default data;
