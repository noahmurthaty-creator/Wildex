import type { SpeciesRecord } from '../../types';

const data: SpeciesRecord[] = [
  {
    commonName: "Carolina mantis", scientificName: "Stagmomantis carolina", altNames: ["Carolina praying mantis"],
    subcategory: "insects", subgroup: "mantises",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Insecta", order: "Mantodea", family: "Mantidae", genus: "Stagmomantis", species: "carolina" },
    overview: "A native North American mantis that is common in the southern and eastern United States.", physical: "Grey or brown body with a small black and white spot on the inside of the forelegs; females are stout and have short wings.", size: "About 5–6 cm", weight: null, lifespan: null,
    diet: "Insects.", dietTypes: ["insectivore"], feeding: "Ambushes insects such as flies, moths and grasshoppers with its raptorial forelegs.", behaviour: "Males fly to lights at night; females tend to stay on vegetation.", reproduction: "Females lay eggs in a foamy egg case that hardens on twigs.",
    adaptations: ["Raptorial forelegs", "Camouflage", "Rotating head"], habitat: "Fields, gardens and woodland edges.", habitats: ["grassland", "temperate-forest", "urban"], distribution: "Southern and eastern United States and northern Mexico.", regions: ["north-america", "central-america"], nativeTo: ["United States", "Mexico"],
    ecologicalRole: "An ambush predator of insects.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It is the state insect of South Carolina.", "It is often mistaken for the introduced Chinese mantis."], wikipedia: "Carolina mantis",
  },
  {
    commonName: "Spiny flower mantis", scientificName: "Pseudocreobotra wahlbergii", altNames: ["Wahlberg's flower mantis"],
    subcategory: "insects", subgroup: "mantises",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Insecta", order: "Mantodea", family: "Hymenopodidae", genus: "Pseudocreobotra", species: "wahlbergii" },
    overview: "A small African flower mantis with a striking spiral eyespot on each wing, revealed in a threat display.", physical: "Green or pale body with a spiny tail-like crest on the thorax and bright pink and white eyespots on the wings.", size: "About 4–5 cm", weight: null, lifespan: null,
    diet: "Small insects.", dietTypes: ["insectivore"], feeding: "Ambushes flies, bees and other insects on flowers.", behaviour: "Raises its wings to show eyespots when threatened.", reproduction: "Females lay eggs in an egg case attached to a twig.",
    adaptations: ["Flower mimicry", "Threat display with wings", "Raptorial forelegs"], habitat: "Savanna, scrub and gardens.", habitats: ["savanna", "scrubland"], distribution: "Eastern and southern Africa.", regions: ["africa"], nativeTo: ["South Africa", "Tanzania", "Kenya"],
    ecologicalRole: "An ambush predator on flowers.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["Its wing eyespots are used to startle predators.", "It is a popular mantis in captive keeping."], wikipedia: "Pseudocreobotra wahlbergii",
  },
  {
    commonName: "African mantis", scientificName: "Sphodromantis viridis", altNames: ["Giant African mantis"],
    subcategory: "insects", subgroup: "mantises",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Insecta", order: "Mantodea", family: "Mantidae", genus: "Sphodromantis", species: "viridis" },
    overview: "A large, robust mantis of Africa and southern Europe that readily takes large prey.", physical: "Green or brown, with a stout body and powerful forelegs bearing spines.", size: "About 7–10 cm", weight: null, lifespan: null,
    diet: "Insects and occasionally small vertebrates.", dietTypes: ["carnivore", "insectivore"], feeding: "Seizes prey with its spined forelegs after a rapid strike.", behaviour: "Waits motionless on vegetation and sways when stalking.", reproduction: "Females lay eggs in a frothy case that hardens.",
    adaptations: ["Powerful forelegs", "Colour variation for camouflage", "Fast strike"], habitat: "Scrub, grassland and bushy areas.", habitats: ["savanna", "scrubland", "grassland"], distribution: "Africa and parts of the Mediterranean.", regions: ["africa", "europe"], nativeTo: ["South Africa", "Nigeria", "Morocco"],
    ecologicalRole: "An ambush predator of insects.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It is a common mantis in captive keeping.", "It can capture prey as large as small lizards."], wikipedia: "Sphodromantis viridis",
  },
  {
    commonName: "Giant Asian mantis", scientificName: "Hierodula patellifera", altNames: ["Broad-winged mantis", "Harabiro mantis"],
    subcategory: "insects", subgroup: "mantises",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Insecta", order: "Mantodea", family: "Mantidae", genus: "Hierodula", species: "patellifera" },
    overview: "A large, green mantis of eastern Asia that has been introduced to parts of Europe and North America.", physical: "Bright green body with broad wings, a triangular head and raptorial forelegs.", size: "About 5–7.5 cm", weight: null, lifespan: null,
    diet: "Insects.", dietTypes: ["insectivore"], feeding: "Ambushes insects with a rapid strike.", behaviour: "Waits on vegetation and may display its wings when threatened.", reproduction: "Females lay eggs in an egg case attached to plants.",
    adaptations: ["Camouflaged green body", "Raptorial forelegs", "Threat posture"], habitat: "Shrubs, grassland and gardens.", habitats: ["temperate-forest", "grassland", "urban"], distribution: "Eastern and southern Asia; introduced elsewhere.", regions: ["asia", "europe", "north-america"], nativeTo: ["China", "Japan", "Taiwan"],
    ecologicalRole: "A generalist predator of insects.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It has been recorded as an introduced species in parts of Europe.", "It is closely related to other Hierodula species of Asia."], wikipedia: "Hierodula patellifera",
  },
];

export default data;
