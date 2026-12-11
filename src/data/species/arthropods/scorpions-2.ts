import type { SpeciesRecord } from '../../types';

const data: SpeciesRecord[] = [
  {
    commonName: "Arizona bark scorpion", scientificName: "Centruroides sculpturatus", altNames: [],
    subcategory: "arachnids", subgroup: "scorpions",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Arachnida", order: "Scorpiones", family: "Buthidae", genus: "Centruroides", species: "sculpturatus" },
    overview: "The most venomous scorpion in North America, found in the deserts of the south-western United States and northwestern Mexico.", physical: "Slender, pale yellow-tan scorpion with thin pincers and a thin tail.", size: "About 6–7 cm", weight: null, lifespan: "Several years",
    diet: "Insects and other arthropods.", dietTypes: ["insectivore"], feeding: "Hunts at night and stings prey with its tail.", behaviour: "Climbs well and shelters under bark, rocks and in buildings.", reproduction: "Females give birth to live young that ride on her back.",
    adaptations: ["Neurotoxic venom","Climbing ability","Fluoresces under UV light"], habitat: "Desert and scrubland with rocks and trees.", habitats: ["desert","scrubland"], distribution: "Southwestern United States and northwestern Mexico.", regions: ["north-america","central-america"], nativeTo: ["United States","Mexico"],
    ecologicalRole: "A predator of insects.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It glows under ultraviolet light.","Females carry young on their backs."], wikipedia: "Arizona bark scorpion",
  },
  {
    commonName: "Fat-tailed scorpion", scientificName: "Androctonus australis", altNames: ["Common yellow scorpion"],
    subcategory: "arachnids", subgroup: "scorpions",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Arachnida", order: "Scorpiones", family: "Buthidae", genus: "Androctonus", species: "australis" },
    overview: "A dangerous scorpion of North African and Middle Eastern deserts, known for its thick tail and powerful venom.", physical: "Yellowish body with a thick, dark-tipped tail and slender pincers.", size: "About 10 cm", weight: null, lifespan: "Several years",
    diet: "Insects and other arthropods.", dietTypes: ["insectivore"], feeding: "Ambushes prey at night and kills with venom.", behaviour: "Hides in burrows by day.", reproduction: "Females give birth to live young.",
    adaptations: ["Potent neurotoxic venom","Burrowing habit","Night hunting"], habitat: "Deserts and semi-arid land.", habitats: ["desert"], distribution: "North Africa and the Middle East.", regions: ["africa","asia"], nativeTo: ["Algeria","Tunisia","Morocco"],
    ecologicalRole: "A predator of insects.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It is regarded as one of the most dangerous scorpions.","Females carry young on their backs."], wikipedia: "Androctonus australis",
  },
];

export default data;
