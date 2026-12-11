import type { SpeciesRecord } from '../../types';

const data: SpeciesRecord[] = [
  {
    commonName: "Asian forest scorpion", scientificName: "Heterometrus spinifer", altNames: ["Giant forest scorpion"],
    subcategory: "arachnids", subgroup: "scorpions",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Arachnida", order: "Scorpiones", family: "Scorpionidae", genus: "Heterometrus", species: "spinifer" },
    overview: "A large, black scorpion of South-East Asian forests with robust claws. It relies mainly on its pincers to subdue prey.", physical: "Glossy black to dark brown body with large claws and a relatively slender tail.", size: "Up to about 12–15 cm", weight: null, lifespan: null,
    diet: "Insects and small animals.", dietTypes: ["carnivore"], feeding: "Seizes prey with its claws and tears it apart; uses venom sparingly.", behaviour: "Nocturnal and lives in burrows or under logs.", reproduction: "Females give birth to live young that ride on her back.",
    adaptations: ["Powerful pincers", "Burrow shelter", "Maternal care of young"], habitat: "Tropical forest floor.", habitats: ["tropical-forest"], distribution: "India and South-East Asia.", regions: ["asia"], nativeTo: ["India", "Thailand", "Malaysia"],
    ecologicalRole: "A ground predator of invertebrates.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["Young ride on the mother's back after birth.", "Its sting is mild compared with its size."], wikipedia: "Heterometrus spinifer",
  },
  {
    commonName: "Desert hairy scorpion", scientificName: "Hadrurus arizonensis", altNames: ["Giant desert hairy scorpion"],
    subcategory: "arachnids", subgroup: "scorpions",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Arachnida", order: "Scorpiones", family: "Caraboctonidae", genus: "Hadrurus", species: "arizonensis" },
    overview: "The largest scorpion in North America, found in the deserts of the south-western United States and northern Mexico.", physical: "Yellowish body with a dark back and a covering of fine hairs that sense vibrations.", size: "Up to about 14 cm", weight: null, lifespan: "Can live several years",
    diet: "Insects, spiders and small lizards.", dietTypes: ["carnivore"], feeding: "Ambushes prey and kills with claws and sting.", behaviour: "Nocturnal and digs deep burrows to escape the heat.", reproduction: "Females give birth to live young that climb on her back.",
    adaptations: ["Sensory hairs", "Deep burrows", "Fluorescence under UV"], habitat: "Desert and scrub.", habitats: ["desert", "scrubland"], distribution: "Southwestern United States and north-western Mexico.", regions: ["north-america", "central-america"], nativeTo: ["United States", "Mexico"],
    ecologicalRole: "A top invertebrate predator in desert communities.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["Like all scorpions it glows under ultraviolet light.", "Its sting is painful but not usually dangerous."], wikipedia: "Hadrurus arizonensis",
  },
  {
    commonName: "Brazilian yellow scorpion", scientificName: "Tityus serrulatus", altNames: ["Yellow scorpion"],
    subcategory: "arachnids", subgroup: "scorpions",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Arachnida", order: "Scorpiones", family: "Buthidae", genus: "Tityus", species: "serrulatus" },
    overview: "A dangerous Brazilian scorpion that reproduces by parthenogenesis, allowing it to spread rapidly in cities.", physical: "Yellowish body with darker tail segments, which have serrated edges.", size: "About 6–7 cm", weight: null, lifespan: null,
    diet: "Insects, especially cockroaches.", dietTypes: ["carnivore", "insectivore"], feeding: "Hunts at night using its sting.", behaviour: "Hides in debris, buildings and under rocks.", reproduction: "Females reproduce without mating and give birth to live young.",
    adaptations: ["Parthenogenesis", "Potent venom", "Urban adaptability"], habitat: "Forest, grassland and cities.", habitats: ["urban", "tropical-forest", "grassland"], distribution: "Brazil, with introductions in neighbouring countries.", regions: ["south-america"], nativeTo: ["Brazil"],
    ecologicalRole: "A predator of invertebrates.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It is among the medically important scorpions of South America.", "Females can produce young without males."], wikipedia: "Tityus serrulatus",
  },
  {
    commonName: "European yellow-tailed scorpion", scientificName: "Euscorpius flavicaudis", altNames: ["Yellow-tailed scorpion"],
    subcategory: "arachnids", subgroup: "scorpions",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Arachnida", order: "Scorpiones", family: "Euscorpiidae", genus: "Euscorpius", species: "flavicaudis" },
    overview: "A small black scorpion of the western Mediterranean. A colony has lived in Sheerness, England, since the 19th century.", physical: "Black body with yellowish legs, pincers and tail tip.", size: "About 3–4 cm", weight: null, lifespan: null,
    diet: "Small invertebrates.", dietTypes: ["carnivore", "insectivore"], feeding: "Catches woodlice and other small arthropods.", behaviour: "Lives in walls and crevices and rarely stings people.", reproduction: "Females give birth to live young.",
    adaptations: ["Small size", "Crevice living", "Mild venom"], habitat: "Walls, rocks and old buildings.", habitats: ["urban", "scrubland"], distribution: "Southern Europe and north-western Africa; introduced to southern England.", regions: ["europe", "africa"], nativeTo: ["France", "Italy", "Spain"],
    ecologicalRole: "A predator of small invertebrates.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["The Sheerness colony is Britain's only established wild scorpion population.", "Its sting is no worse than a mild insect sting."], wikipedia: "Euscorpius flavicaudis",
  },
];

export default data;
