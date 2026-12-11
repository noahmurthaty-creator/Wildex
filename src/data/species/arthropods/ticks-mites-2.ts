import type { SpeciesRecord } from '../../types';

const data: SpeciesRecord[] = [
  {
    commonName: "Lone star tick", scientificName: "Amblyomma americanum", altNames: [],
    subcategory: "arachnids", subgroup: "ticks-mites",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Arachnida", order: "Ixodida", family: "Ixodidae", genus: "Amblyomma", species: "americanum" },
    overview: "An aggressive hard tick of the south-eastern and eastern United States that bites humans and animals. Its bite can trigger a red-meat allergy in some people.", physical: "Reddish-brown with a single white spot on the back of adult females.", size: "About 3–6 mm unfed", weight: null, lifespan: null,
    diet: "Blood.", dietTypes: ["parasite"], feeding: "Attaches to hosts such as deer, birds and humans and feeds over several days.", behaviour: "Actively seeks hosts and waits on vegetation.", reproduction: "Females lay thousands of eggs on the ground after feeding.",
    adaptations: ["Mouthparts that anchor in skin", "Host-seeking sensors", "Multi-host life cycle"], habitat: "Woodland and brushy areas.", habitats: ["temperate-forest", "scrubland"], distribution: "Eastern and south-eastern United States.", regions: ["north-america"], nativeTo: ["United States"],
    ecologicalRole: "An external parasite and disease vector.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["Its bite is linked to alpha-gal syndrome.", "It has expanded its range northwards."], wikipedia: "Amblyomma americanum",
  },
  {
    commonName: "American dog tick", scientificName: "Dermacentor variabilis", altNames: ["Wood tick"],
    subcategory: "arachnids", subgroup: "ticks-mites",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Arachnida", order: "Ixodida", family: "Ixodidae", genus: "Dermacentor", species: "variabilis" },
    overview: "A common tick of North America that feeds on mammals including dogs and people. It can transmit Rocky Mountain spotted fever.", physical: "Brown with whitish markings on the back (scutum).", size: "About 5 mm unfed", weight: null, lifespan: null,
    diet: "Blood.", dietTypes: ["parasite"], feeding: "Feeds on mammals; larvae and nymphs favour small rodents.", behaviour: "Climbs vegetation and waits for passing hosts.", reproduction: "Females lay a large batch of eggs after feeding and then die.",
    adaptations: ["Heat- and carbon-dioxide sensing", "Barbed mouthparts", "Cement secretion for attachment"], habitat: "Grassy areas and woodland edges.", habitats: ["grassland", "temperate-forest"], distribution: "Eastern and central North America.", regions: ["north-america"], nativeTo: ["United States", "Canada"],
    ecologicalRole: "An external parasite and disease vector.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["Adult females swell greatly when engorged.", "It is also called the wood tick."], wikipedia: "Dermacentor variabilis",
  },
  {
    commonName: "Two-spotted spider mite", scientificName: "Tetranychus urticae", altNames: ["Red spider mite"],
    subcategory: "arachnids", subgroup: "ticks-mites",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Arachnida", order: "Trombidiformes", family: "Tetranychidae", genus: "Tetranychus", species: "urticae" },
    overview: "A tiny plant-feeding mite that is a major pest of crops and ornamentals worldwide. It spins fine webbing on leaves.", physical: "Pale green to reddish, with two dark spots on the sides of the body.", size: "About 0.4–0.6 mm", weight: null, lifespan: null,
    diet: "Plant cell contents.", dietTypes: ["herbivore"], feeding: "Pierces plant cells with its mouthparts and sucks out the contents.", behaviour: "Lives in colonies under leaves, protected by silk webbing.", reproduction: "Females lay eggs on leaves; development can be very quick in warm weather.",
    adaptations: ["Silk webbing", "Rapid reproduction", "Resistance to pesticides"], habitat: "Crops, greenhouses and gardens.", habitats: ["urban", "grassland"], distribution: "Worldwide.", regions: ["africa", "asia", "europe", "north-america", "south-america", "oceania"], nativeTo: ["Worldwide"],
    ecologicalRole: "A herbivore and an agricultural pest.", predators: "Predatory mites and ladybirds.", threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It can develop resistance to many pesticides.", "Predatory mites are used to control it."], wikipedia: "Tetranychus urticae",
  },
  {
    commonName: "European house dust mite", scientificName: "Dermatophagoides pteronyssinus", altNames: ["House dust mite"],
    subcategory: "arachnids", subgroup: "ticks-mites",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Arachnida", order: "Sarcoptiformes", family: "Pyroglyphidae", genus: "Dermatophagoides", species: "pteronyssinus" },
    overview: "A microscopic mite found in household dust. Its droppings are a major trigger of allergies and asthma.", physical: "Translucent, whitish body with eight legs in adults.", size: "About 0.4 mm", weight: null, lifespan: null,
    diet: "Shed skin flakes and other organic debris.", dietTypes: ["detritivore"], feeding: "Feeds on human skin scales found in bedding and carpets.", behaviour: "Thrives in warm, humid conditions.", reproduction: "Females lay eggs in dust; development takes several weeks.",
    adaptations: ["Absorbs water from humid air", "Small size", "Digestive enzymes in droppings"], habitat: "Bedding, mattresses and carpets in homes.", habitats: ["urban"], distribution: "Worldwide in homes.", regions: ["europe", "asia", "africa", "north-america", "south-america", "oceania"], nativeTo: ["Worldwide"],
    ecologicalRole: "A scavenger of skin debris.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It is not a parasite and does not bite.", "Allergy comes from proteins in its faeces."], wikipedia: "Dermatophagoides pteronyssinus",
  },
];

export default data;
