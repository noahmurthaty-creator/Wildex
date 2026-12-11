import type { SpeciesRecord } from '../../types';

const data: SpeciesRecord[] = [
  {
    commonName: "European mantis", scientificName: "Mantis religiosa", altNames: ["Praying mantis"],
    subcategory: "insects", subgroup: "mantises",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Insecta", order: "Mantodea", family: "Mantidae", genus: "Mantis", species: "religiosa" },
    overview: "A widely known mantis of southern Europe and warm temperate regions of the world, also introduced to North America. It sits motionless with its forelegs folded.", physical: "Green or brown body with spined forelegs and a black-ringed spot under each foreleg. Females are larger than males.", size: "Adults about 5–7.5 cm", weight: null, lifespan: "Usually under a year as adults",
    diet: "Insects including flies, grasshoppers and bees.", dietTypes: ["insectivore"], feeding: "An ambush predator that waits, then strikes at prey with rapid spined forelegs.", behaviour: "Sits still and camouflaged, turning its head to watch prey. Females sometimes eat males during or after mating.", reproduction: "Females lay eggs in a foam case that hardens, known as an ootheca. Nymphs hatch the next spring.",
    adaptations: ["Spined raptorial forelegs","Camouflage","Head able to rotate to track prey"], habitat: "Meadows, scrub and sunny grassy areas.", habitats: ["grassland","scrubland"], distribution: "Southern Europe, northern Africa and Asia; introduced to eastern North America.", regions: ["europe","africa","asia","north-america"], nativeTo: ["Spain","France","Italy","Turkey"],
    ecologicalRole: "A generalist predator of insects.", predators: "Birds, bats and spiders.", threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It is the state insect of Connecticut.","Its foam egg case, the ootheca, protects the eggs through winter."], wikipedia: "European mantis",
  },
  {
    commonName: "Conehead mantis", scientificName: "Empusa pennata", altNames: [],
    subcategory: "insects", subgroup: "mantises",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Insecta", order: "Mantodea", family: "Empusidae", genus: "Empusa", species: "pennata" },
    overview: "A slender, spiky-headed mantis of the Mediterranean region that mimics dry grass. It is often found on low vegetation.", physical: "Elongated green or brown body with a pointed, cone-shaped crest on the head and leaf-like outgrowths on the legs. Males have feathery antennae.", size: "Adults about 6–8 cm", weight: null, lifespan: "Around a year",
    diet: "Small insects such as flies.", dietTypes: ["insectivore"], feeding: "A sit-and-wait predator that ambushes small insects from low vegetation.", behaviour: "Rests in a head-down posture, resembling a dry stem. It stays motionless to avoid detection.", reproduction: "Females lay an egg case. The nymphs resemble ants at first.",
    adaptations: ["Cone-shaped head crest","Grass-stem mimicry","Raptorial forelegs"], habitat: "Dry scrub, grassland and Mediterranean shrubland.", habitats: ["scrubland","grassland"], distribution: "Southern Europe and the Mediterranean basin.", regions: ["europe","africa"], nativeTo: ["Spain","Portugal","France","Italy"],
    ecologicalRole: "Predator of small insects in scrubland.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["The newly hatched nymphs look like ants.","Males use feathery antennae to detect females."], wikipedia: "Empusa pennata",
  },
  {
    commonName: "Chinese mantis", scientificName: "Tenodera sinensis", altNames: ["Chinese praying mantis"],
    subcategory: "insects", subgroup: "mantises",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Insecta", order: "Mantodea", family: "Mantidae", genus: "Tenodera", species: "sinensis" },
    overview: "A large mantis native to China and introduced in North America, where it is one of the largest mantises. It is often sold for garden pest control.", physical: "Long green-brown body with a green stripe along the edge of the wings and spined forelegs.", size: "Adults up to about 10 cm", weight: null, lifespan: "Usually a few months to a year",
    diet: "Insects including moths, flies and occasionally small vertebrates.", dietTypes: ["insectivore","carnivore"], feeding: "Ambushes insects and sometimes prey as large as small frogs, lizards or hummingbirds.", behaviour: "Waits motionless on vegetation and strikes quickly. Females may cannibalise males.", reproduction: "Females lay oothecae in autumn that overwinter; nymphs hatch in spring.",
    adaptations: ["Fast-striking forelegs","Excellent vision","Camouflage on vegetation"], habitat: "Fields, meadows, gardens and shrubby edges.", habitats: ["grassland","scrubland","urban"], distribution: "Native to eastern Asia; introduced in North America.", regions: ["asia","north-america"], nativeTo: ["China","Japan"],
    ecologicalRole: "A generalist predator of insects.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It was introduced to Pennsylvania in the 1890s.","A female can lay several egg cases in a season."], wikipedia: "Chinese mantis",
  },
];

export default data;
