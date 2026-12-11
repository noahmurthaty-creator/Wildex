import type { SpeciesRecord } from '../../types';

const data: SpeciesRecord[] = [
  {
    commonName: "Arabian camel spider", scientificName: "Galeodes arabs", altNames: ["Egyptian giant solpugid"],
    subcategory: "arachnids", subgroup: "other-arachnids",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Arachnida", order: "Solifugae", family: "Galeodidae", genus: "Galeodes", species: "arabs" },
    overview: "A large solifuge of North Africa and the Middle East. Camel spiders are neither spiders nor scorpions and have huge jaws.", physical: "Pale tan, hairy body with enormous paired chelicerae and long pedipalps used like legs.", size: "Up to about 12 cm", weight: null, lifespan: null,
    diet: "Insects, other arthropods and small vertebrates.", dietTypes: ["carnivore"], feeding: "Runs down prey and crushes it with its powerful jaws.", behaviour: "Fast-moving and mostly nocturnal; lacks venom.", reproduction: "Females lay eggs in burrows.",
    adaptations: ["Powerful chelicerae", "Fast running", "Sensory pedipalps"], habitat: "Deserts and arid scrub.", habitats: ["desert", "scrubland"], distribution: "North Africa and the Middle East.", regions: ["africa", "asia"], nativeTo: ["Egypt", "Saudi Arabia"],
    ecologicalRole: "A fast desert predator of arthropods.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["Solifuges are not venomous to humans.", "They are not true spiders."], wikipedia: "Galeodes arabs",
  },
  {
    commonName: "Book scorpion", scientificName: "Chelifer cancroides", altNames: ["House pseudoscorpion"],
    subcategory: "arachnids", subgroup: "other-arachnids",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Arachnida", order: "Pseudoscorpiones", family: "Cheliferidae", genus: "Chelifer", species: "cancroides" },
    overview: "A tiny pseudoscorpion that lives in houses, feeding on small pests such as booklice and mites. It looks like a scorpion without a tail.", physical: "Flat, pale-brown body with large pincer-like pedipalps.", size: "About 3–4.5 mm", weight: null, lifespan: null,
    diet: "Small arthropods such as mites and booklice.", dietTypes: ["carnivore"], feeding: "Catches tiny prey with its pincers and injects venom.", behaviour: "Hides in books, dust and crevices; may hitch rides on flies.", reproduction: "Females carry eggs in a brood sac beneath the body.",
    adaptations: ["Pincer-like pedipalps", "Venom glands in claws", "Phoresy on insects"], habitat: "Houses, nests and old buildings.", habitats: ["urban"], distribution: "Worldwide.", regions: ["europe", "asia", "africa", "north-america", "south-america", "oceania"], nativeTo: ["Worldwide"],
    ecologicalRole: "A predator of small household pests.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It is harmless to people.", "It is a pseudoscorpion with no sting."], wikipedia: "Chelifer cancroides",
  },
  {
    commonName: "Giant whip spider", scientificName: "Damon variegatus", altNames: ["African whip spider"],
    subcategory: "arachnids", subgroup: "other-arachnids",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Arachnida", order: "Amblypygi", family: "Phrynichidae", genus: "Damon", species: "variegatus" },
    overview: "A tailless whip scorpion of Africa with extremely long, whip-like front legs used as feelers.", physical: "Flattened, spiny pedipalps and brown-banded body; the first pair of legs are very long and thin.", size: "Body about 4 cm; front legs much longer", weight: null, lifespan: null,
    diet: "Insects.", dietTypes: ["carnivore", "insectivore"], feeding: "Grabs prey with its spined pedipalps.", behaviour: "Nocturnal; uses its antenniform legs to sense surroundings.", reproduction: "Females carry eggs in a sac under the abdomen.",
    adaptations: ["Whip-like sensory legs", "Spined pedipalps", "Flattened body"], habitat: "Rock crevices, caves and forests.", habitats: ["tropical-forest", "cave", "savanna"], distribution: "Eastern and southern Africa.", regions: ["africa"], nativeTo: ["Tanzania", "Kenya"],
    ecologicalRole: "A nocturnal predator of insects.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It is not venomous and has no tail.", "It walks on six legs and uses the front pair as feelers."], wikipedia: "Damon variegatus",
  },
];

export default data;
