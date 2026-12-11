import type { SpeciesRecord } from '../../types';

const data: SpeciesRecord[] = [
  {
    commonName: "Goliath stick insect", scientificName: "Eurycnema goliath", altNames: [],
    subcategory: "insects", subgroup: "stick-insects",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Insecta", order: "Phasmatodea", family: "Phasmatidae", genus: "Eurycnema", species: "goliath" },
    overview: "A large Australian stick insect that can display bright red hindwings when threatened.", physical: "Green to brown, stout body with long legs and wings; females are larger than males.", size: "Up to about 20 cm", weight: null, lifespan: null,
    diet: "Leaves, especially eucalypts.", dietTypes: ["herbivore"], feeding: "Feeds on leaves at night.", behaviour: "Stays still by day; when threatened, it spreads its wings to show bright colours.", reproduction: "Females drop eggs to the ground, where they hatch after several months.",
    adaptations: ["Camouflage as a twig", "Flash colours on the wings", "Nocturnal feeding"], habitat: "Tropical and subtropical forests.", habitats: ["tropical-forest", "temperate-forest"], distribution: "Northern and eastern Australia and New Guinea.", regions: ["oceania"], nativeTo: ["Australia", "Papua New Guinea"],
    ecologicalRole: "A leaf-eating herbivore.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["Females are among the largest stick insects in Australia.", "Wing colours are shown only in defence."], wikipedia: "Eurycnema goliath",
  },
  {
    commonName: "Malaysian jungle nymph", scientificName: "Heteropteryx dilatata", altNames: ["Giant jungle nymph", "Malaysian stick insect"],
    subcategory: "insects", subgroup: "stick-insects",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Insecta", order: "Phasmatodea", family: "Heteropterygidae", genus: "Heteropteryx", species: "dilatata" },
    overview: "A large, heavy-bodied stick insect of South-East Asia. Females are among the heaviest stick insects.", physical: "Green, spiny females with short wings; males are slimmer, brownish and winged.", size: "Females up to about 16 cm", weight: null, lifespan: null,
    diet: "Leaves, including guava and bramble.", dietTypes: ["herbivore"], feeding: "Feeds on leaves at night.", behaviour: "Rubs its hindwings together to hiss and defends itself with spiny hind legs.", reproduction: "Females bury eggs in soil; eggs can take many months to hatch.",
    adaptations: ["Spiny defence", "Warning sounds", "Leaf-mimicking colour"], habitat: "Tropical lowland forest.", habitats: ["tropical-forest"], distribution: "Malaysia.", regions: ["asia"], nativeTo: ["Malaysia"],
    ecologicalRole: "A forest herbivore.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["Females are much larger than males.", "Eggs are buried in soil by the female."], wikipedia: "Heteropteryx dilatata",
  },
  {
    commonName: "Peruvian fire stick", scientificName: "Oreophoetes peruana", altNames: ["Peruvian stick insect"],
    subcategory: "insects", subgroup: "stick-insects",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Insecta", order: "Phasmatodea", family: "Aschiphasmatidae", genus: "Oreophoetes", species: "peruana" },
    overview: "A slender, wingless stick insect of the Andean forests that sprays a defensive chemical when disturbed. The nymphs mimic toxic millipedes.", physical: "Slender black body with a reddish-orange head and thorax in nymphs; adults are black with a coloured head.", size: "About 6–9 cm", weight: null, lifespan: null,
    diet: "Leaves, especially fern fronds.", dietTypes: ["herbivore"], feeding: "Feeds on ferns in the forest understorey.", behaviour: "Secretes a defensive chemical from the thorax when threatened.", reproduction: "Females lay eggs on the ground.",
    adaptations: ["Chemical defence", "Warning colouration", "Millipede mimicry in nymphs"], habitat: "Humid forest.", habitats: ["tropical-forest", "mountain"], distribution: "Andean regions of western South America.", regions: ["south-america"], nativeTo: ["Peru", "Ecuador"],
    ecologicalRole: "An understorey herbivore.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It sprays a defensive fluid that can irritate the eyes.", "Nymphs resemble toxic millipedes."], wikipedia: "Oreophoetes peruana",
  },
  {
    commonName: "Wuelfing's stick insect", scientificName: "Acrophylla wuelfingi", altNames: [],
    subcategory: "insects", subgroup: "stick-insects",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Insecta", order: "Phasmatodea", family: "Phasmatidae", genus: "Acrophylla", species: "wuelfingi" },
    overview: "A large Australian stick insect with broad body and wings, found in the east of the continent.", physical: "Brown or green, with a stout body, long legs and spiny thorax.", size: "Females up to about 20 cm", weight: null, lifespan: null,
    diet: "Eucalyptus and other leaves.", dietTypes: ["herbivore"], feeding: "Feeds on foliage at night.", behaviour: "Stays still by day to avoid detection.", reproduction: "Females drop eggs to the forest floor.",
    adaptations: ["Twig camouflage", "Nocturnal feeding", "Wings for escape"], habitat: "Eucalypt forests.", habitats: ["temperate-forest"], distribution: "Eastern Australia.", regions: ["oceania"], nativeTo: ["Australia"],
    ecologicalRole: "A folivore in eucalypt forest.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It is one of the larger Australian stick insects.", "It is commonly kept in captivity."], wikipedia: "Acrophylla wuelfingi",
  },
];

export default data;
