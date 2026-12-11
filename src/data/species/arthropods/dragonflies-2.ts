import type { SpeciesRecord } from '../../types';

const data: SpeciesRecord[] = [
  {
    commonName: "Broad-bodied chaser", scientificName: "Libellula depressa", altNames: [],
    subcategory: "insects", subgroup: "dragonflies",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Insecta", order: "Odonata", family: "Libellulidae", genus: "Libellula", species: "depressa" },
    overview: "A stout dragonfly of ponds and lakes across Europe and western Asia. It is often among the first dragonflies to appear at new ponds.", physical: "Broad, flattened abdomen: blue and powdered in mature males, yellow-brown in females and young. Both have dark patches at the wing bases.", size: "Body about 4.0–4.5 cm; wingspan about 7–8 cm", weight: null, lifespan: "Adults live for a few weeks",
    diet: "Flying insects such as flies and midges.", dietTypes: ["insectivore"], feeding: "Hunts flying insects from a perch, darting out to catch them in mid-air.", behaviour: "Males defend territories around ponds and perch conspicuously on vegetation.", reproduction: "Females lay eggs by dipping the abdomen in water. Nymphs live in the mud and take up to two years to mature.",
    adaptations: ["Flattened body for pond life","Excellent vision for aerial hunting","Aquatic nymph stage with extendable jaws"], habitat: "Small ponds, garden ponds and shallow pools.", habitats: ["freshwater","wetland","urban"], distribution: "Europe and western Asia.", regions: ["europe","asia"], nativeTo: ["United Kingdom","Germany","France"],
    ecologicalRole: "Predator of flying insects and, as nymphs, of aquatic invertebrates.", predators: "Birds, fish and amphibians.", threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It readily colonises new garden ponds.","Males turn powdery blue as they mature."], wikipedia: "Broad-bodied chaser",
  },
  {
    commonName: "Banded demoiselle", scientificName: "Calopteryx splendens", altNames: [],
    subcategory: "insects", subgroup: "dragonflies",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Insecta", order: "Odonata", family: "Calopterygidae", genus: "Calopteryx", species: "splendens" },
    overview: "A graceful damselfly of slow rivers and streams, noted for the male's metallic blue body and dark wing patches. It flutters like a butterfly.", physical: "Males have metallic blue-green bodies and broad wings with a dark blue-black band; females are green with greenish translucent wings.", size: "Body about 4.5 cm", weight: null, lifespan: "Adults live a few weeks",
    diet: "Small flying insects.", dietTypes: ["insectivore"], feeding: "Catches small insects such as midges in flight and perches on vegetation.", behaviour: "Males perform courtship flights, flashing their wings to attract females. They defend territories along rivers.", reproduction: "Females lay eggs inside submerged plant stems. Nymphs live among water plants for around two years.",
    adaptations: ["Wing patches used in displays","Metallic body colours","Aquatic nymphs with gills"], habitat: "Slow, muddy-bottomed rivers and streams with plenty of vegetation.", habitats: ["freshwater"], distribution: "Europe and parts of western Asia.", regions: ["europe","asia"], nativeTo: ["United Kingdom","France","Germany"],
    ecologicalRole: "Predator of small insects and indicator of clean flowing water.", predators: null, threats: "Pollution and river engineering.",
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["Males flash their dark wing bands in courtship.","Their flight resembles that of a butterfly."], wikipedia: "Banded demoiselle",
  },
  {
    commonName: "Southern hawker", scientificName: "Aeshna cyanea", altNames: ["Blue hawker"],
    subcategory: "insects", subgroup: "dragonflies",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Insecta", order: "Odonata", family: "Aeshnidae", genus: "Aeshna", species: "cyanea" },
    overview: "A large, inquisitive hawker dragonfly of woodland ponds and gardens in Europe. It often hovers close to people.", physical: "Dark body with apple-green spots in females and blue and green marks in males, and clear wings.", size: "Body about 7 cm; wingspan about 10 cm", weight: null, lifespan: "Adults live a few weeks",
    diet: "Flying insects.", dietTypes: ["insectivore"], feeding: "Catches insects on the wing and may feed around woodland rides.", behaviour: "Males patrol territories over water, while females lay eggs in rotting wood and moss.", reproduction: "Females insert eggs into soft plant material. Nymphs spend up to two years in the water.",
    adaptations: ["Strong flight","Large compound eyes","Nymphs with extendable jaws"], habitat: "Woodland ponds, gardens, lakes and canals.", habitats: ["freshwater","temperate-forest","urban"], distribution: "Europe and parts of western Asia.", regions: ["europe","asia"], nativeTo: ["United Kingdom","Germany","France"],
    ecologicalRole: "Predator of flying insects.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It is curious and often hovers near people.","Females lay eggs in dead wood and moss near water."], wikipedia: "Southern hawker",
  },
  {
    commonName: "Wandering glider", scientificName: "Pantala flavescens", altNames: ["Globe skimmer"],
    subcategory: "insects", subgroup: "dragonflies",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Insecta", order: "Odonata", family: "Libellulidae", genus: "Pantala", species: "flavescens" },
    overview: "A dragonfly with one of the widest distributions of any insect and a famous long-distance migrant. It breeds in temporary pools.", physical: "Yellow-brown to reddish body and broad hindwings, with a slender abdomen.", size: "Body about 5 cm", weight: null, lifespan: "Adults live a few weeks to months",
    diet: "Small flying insects.", dietTypes: ["insectivore"], feeding: "Hunts small insects while gliding and feeds in swarms.", behaviour: "Migrates across oceans with monsoon winds and seasonal rains. Often found in large swarms.", reproduction: "Females lay eggs in temporary pools. The nymphs develop rapidly in a few weeks.",
    adaptations: ["Broad hindwings for gliding","Rapid nymph development","Long-distance migration"], habitat: "Temporary pools, open water and grassland.", habitats: ["freshwater","wetland","grassland"], distribution: "Found on every continent except Antarctica, including many oceanic islands.", regions: ["africa","asia","north-america","central-america","south-america","oceania"], nativeTo: ["India","Australia","Brazil","Kenya"],
    ecologicalRole: "A predator of mosquitoes and midges and prey for birds.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["Some populations migrate across the Indian Ocean.","It can breed in temporary rain pools."], wikipedia: "Pantala flavescens",
  },
];

export default data;
