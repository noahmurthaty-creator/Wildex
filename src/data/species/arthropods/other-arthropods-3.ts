import type { SpeciesRecord } from '../../types';

const data: SpeciesRecord[] = [
  {
    commonName: "Mangrove horseshoe crab", scientificName: "Carcinoscorpius rotundicauda", altNames: ["Mangrove king crab"],
    subcategory: "other-arthropods",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Merostomata", order: "Xiphosura", family: "Limulidae", genus: "Carcinoscorpius", species: "rotundicauda" },
    overview: "A small horseshoe crab of South-East Asian estuaries and mangroves. It can live in brackish and even fresh water.", physical: "Dark brown horseshoe-shaped shell with a rounded, cylindrical tail spine.", size: "About 30–40 cm", weight: null, lifespan: null,
    diet: "Worms, molluscs and other small invertebrates.", dietTypes: ["carnivore"], feeding: "Digs in mud for worms and shellfish.", behaviour: "Spawns on muddy shores at high tide.", reproduction: "Females lay eggs in sand or mud; males clasp the female during spawning.",
    adaptations: ["Hard carapace", "Blue copper-based blood", "Tolerance of low salinity"], habitat: "Mangrove estuaries and muddy shores.", habitats: ["coastal", "wetland"], distribution: "South and South-East Asia.", regions: ["asia"], nativeTo: ["India", "Singapore", "Thailand"],
    ecologicalRole: "A bottom-feeding predator and food for shorebirds in egg season.", predators: null, threats: "Habitat loss and harvesting.",
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["Its flesh and eggs can contain tetrodotoxin and are not safe to eat.", "It is more closely related to spiders than to crabs."], wikipedia: "Mangrove horseshoe crab",
  },
  {
    commonName: "Coastal horseshoe crab", scientificName: "Tachypleus gigas", altNames: ["Southeast Asian horseshoe crab"],
    subcategory: "other-arthropods",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Merostomata", order: "Xiphosura", family: "Limulidae", genus: "Tachypleus", species: "gigas" },
    overview: "A horseshoe crab of South and South-East Asian coasts. It is a living fossil lineage that has changed little over hundreds of millions of years.", physical: "Dark olive-brown carapace with a long triangular tail spine.", size: "Up to about 60 cm including the tail", weight: null, lifespan: null,
    diet: "Worms and molluscs.", dietTypes: ["carnivore"], feeding: "Forages across the seabed for buried prey.", behaviour: "Comes ashore to spawn at high tides.", reproduction: "Eggs are buried in sandy beaches.",
    adaptations: ["Hard carapace", "Book gills", "Long tail spine for righting itself"], habitat: "Sandy and muddy coasts.", habitats: ["coastal", "marine"], distribution: "South and South-East Asia.", regions: ["asia"], nativeTo: ["India", "Thailand", "Indonesia"],
    ecologicalRole: "A bottom-feeding predator; eggs feed shorebirds.", predators: null, threats: "Coastal development and harvesting.",
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["It uses the tail spine to flip over if stranded.", "Horseshoe crabs have existed for hundreds of millions of years."], wikipedia: "Tachypleus gigas",
  },
  {
    commonName: "Sea spider", scientificName: "Pycnogonum litorale", altNames: ["Sea spider"],
    subcategory: "other-arthropods",
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: "Pycnogonida", order: "Pantopoda", family: "Pycnogonidae", genus: "Pycnogonum", species: "litorale" },
    overview: "A stout-bodied sea spider of north-eastern Atlantic coasts that feeds on sea anemones. Sea spiders are marine arthropods, not true spiders.", physical: "Short, thick body with four pairs of stout legs and a short proboscis; yellowish-grey in colour.", size: "Body about 1–2 cm", weight: null, lifespan: null,
    diet: "Sea anemones and other cnidarians.", dietTypes: ["carnivore"], feeding: "Uses its proboscis to suck tissue from anemones.", behaviour: "Moves slowly over rocks, jetties and anemone beds.", reproduction: "Males carry the eggs on special legs until they hatch.",
    adaptations: ["Sucking proboscis", "Egg-carrying legs on males", "Slow, camouflaged crawling"], habitat: "Rocky shores and shallow seabeds.", habitats: ["coastal", "marine"], distribution: "North-eastern Atlantic, including the North Sea.", regions: ["europe", "oceans"], nativeTo: ["United Kingdom", "Netherlands", "Germany"],
    ecologicalRole: "A predator of sessile anemones.", predators: null, threats: null,
    conservation: { status: null, trend: null, assessmentYear: null, efforts: null },
    facts: ["Males carry eggs and care for the young.", "It is not a true spider and belongs to a separate class."], wikipedia: "Pycnogonum litorale",
  },
];

export default data;
