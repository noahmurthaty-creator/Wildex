import type { SpeciesRecord } from '../../types';

const data: SpeciesRecord[] = [
  {
    commonName: "Castor bean tick", scientificName: "Ixodes ricinus", altNames: ["Sheep tick","Deer tick"],
    subcategory: "arachnids", subgroup: "ticks-mites",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Arachnida", order: "Ixodida", family: "Ixodidae", genus: "Ixodes", species: "ricinus" },
    overview: "A common European tick that feeds on many animals and can transmit Lyme disease.", physical: "Reddish-brown body that swells with blood while feeding.", size: "Adults about 3–4 mm unfed", weight: null, lifespan: "Several years",
    diet: "Blood of mammals, birds and reptiles.", dietTypes: ["parasite"], feeding: "Climbs vegetation and attaches to passing hosts, feeding for days.", behaviour: "Waits on vegetation in a behaviour called questing.", reproduction: "Females feed, drop off, and lay thousands of eggs.",
    adaptations: ["Questing behaviour","Heat and carbon dioxide sensing","Barbed mouthparts"], habitat: "Woodland, grassland and moorland.", habitats: ["temperate-forest","grassland"], distribution: "Europe and parts of North Africa and western Asia.", regions: ["europe","africa","asia"], nativeTo: ["United Kingdom","Germany","France"],
    ecologicalRole: "A parasite and vector of pathogens.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It needs three blood meals during its life cycle.","It can transmit Lyme disease."], wikipedia: "Ixodes ricinus",
  },
  {
    commonName: "Human itch mite", scientificName: "Sarcoptes scabiei", altNames: ["Scabies mite"],
    subcategory: "arachnids", subgroup: "ticks-mites",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Arachnida", order: "Sarcoptiformes", family: "Sarcoptidae", genus: "Sarcoptes", species: "scabiei" },
    overview: "A microscopic mite that burrows into the skin and causes scabies in humans and mange in other mammals.", physical: "Round whitish microscopic mite with short legs.", size: "About 0.3–0.45 mm", weight: null, lifespan: "Weeks",
    diet: "Skin tissue and fluids.", dietTypes: ["parasite"], feeding: "Burrows into the upper layers of skin.", behaviour: "Lives on a host and spreads by close contact.", reproduction: "Females lay eggs in burrows in the skin.",
    adaptations: ["Burrowing habit","Tiny size","Host-specific strains"], habitat: "Skin of mammal hosts.", habitats: ["urban"], distribution: "Worldwide.", regions: ["europe","asia","africa","north-america","south-america","oceania"], nativeTo: ["Worldwide (cosmopolitan)"],
    ecologicalRole: "A parasite.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It causes intense itching.","Different strains live on different mammals."], wikipedia: "Sarcoptes scabiei",
  },
  {
    commonName: "Varroa mite", scientificName: "Varroa destructor", altNames: [],
    subcategory: "arachnids", subgroup: "ticks-mites",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Arachnida", order: "Mesostigmata", family: "Varroidae", genus: "Varroa", species: "destructor" },
    overview: "A parasitic mite of honey bees that is a major threat to hives worldwide.", physical: "Reddish-brown, flat oval mite.", size: "About 1–1.8 mm", weight: null, lifespan: "Weeks to months",
    diet: "Hemolymph and fat body of bees.", dietTypes: ["parasite"], feeding: "Feeds on adult and developing bees.", behaviour: "Rides on adult bees and enters brood cells.", reproduction: "Females lay eggs in bee brood cells.",
    adaptations: ["Flattened body","Hooks for gripping bees","Brood-cell reproduction"], habitat: "Honey bee colonies.", habitats: ["urban"], distribution: "Native to Asia, now almost worldwide.", regions: ["asia","europe","north-america","south-america","africa","oceania"], nativeTo: ["China","Russia"],
    ecologicalRole: "A parasite of bees.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It originally parasitised the Asian honey bee.","It can transmit viruses to bees."], wikipedia: "Varroa destructor",
  },
];

export default data;
