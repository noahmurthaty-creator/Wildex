import type { GroupId } from './types';

export interface Subgroup {
  id: string;
  name: string;
}

export interface Subcategory {
  id: string;
  name: string;
  description: string;
  subgroups?: Subgroup[];
}

export interface Group {
  id: GroupId;
  name: string;
  singular: string;
  tagline: string;
  description: string;
  /** Scientific note on what the browsing group corresponds to. */
  taxonomicNote: string;
  /** Wikipedia article used for the representative card photo. */
  coverArticle: string;
  subcategories: Subcategory[];
}

export const GROUPS: Group[] = [
  {
    id: 'reptiles',
    name: 'Reptiles',
    singular: 'Reptile',
    tagline: 'Scales, shells and ancient lineages',
    description:
      'Snakes, lizards, turtles, crocodilians and the tuatara: ectothermic amniotes with scaly skin, found on every continent except Antarctica.',
    taxonomicNote:
      'Corresponds to the traditional class Reptilia (orders Squamata, Testudines, Crocodilia and Rhynchocephalia). Birds are excluded here for browsing, although they are phylogenetically nested within reptiles.',
    coverArticle: 'Gharial',
    subcategories: [
      { id: 'snakes', name: 'Snakes', description: 'Legless squamates of the suborder Serpentes, from tiny blind snakes to giant constrictors and vipers.' },
      { id: 'lizards', name: 'Lizards', description: 'A diverse, paraphyletic assemblage of squamates, including geckos, iguanas, chameleons, skinks and monitors.' },
      { id: 'turtles', name: 'Turtles and tortoises', description: 'Order Testudines: shelled reptiles of land, freshwater and the open ocean.' },
      { id: 'crocodilians', name: 'Crocodilians', description: 'Order Crocodilia: crocodiles, alligators, caimans and the gharial.' },
      { id: 'other-reptiles', name: 'Other reptiles', description: 'Lineages outside the main groups, such as the tuatara and amphisbaenians (worm lizards).' },
    ],
  },
  {
    id: 'amphibians',
    name: 'Amphibians',
    singular: 'Amphibian',
    tagline: 'Life between water and land',
    description:
      'Frogs, toads, salamanders, newts and caecilians: permeable-skinned vertebrates that are among the most threatened animals on Earth.',
    taxonomicNote:
      'Corresponds to class Amphibia (orders Anura, Caudata and Gymnophiona). "Frogs" and "toads" are informal labels within Anura, not separate taxa; "newts" are a subset of the salamander family Salamandridae.',
    coverArticle: 'Axolotl',
    subcategories: [
      { id: 'frogs', name: 'Frogs', description: 'Tail-less anurans, from tree frogs and glass frogs to poison frogs.' },
      { id: 'toads', name: 'Toads', description: 'Anurans commonly called toads, chiefly true toads (Bufonidae) and other terrestrial, warty forms.' },
      { id: 'salamanders', name: 'Salamanders', description: 'Tailed amphibians of order Caudata, including giant salamanders, mole salamanders and the olm.' },
      { id: 'newts', name: 'Newts', description: 'Salamanders of the family Salamandridae with an aquatic adult breeding phase.' },
      { id: 'caecilians', name: 'Caecilians', description: 'Order Gymnophiona: limbless, burrowing or aquatic amphibians of the tropics.' },
    ],
  },
  {
    id: 'mammals',
    name: 'Mammals',
    singular: 'Mammal',
    tagline: 'Fur, milk and astonishing variety',
    description:
      'From the aye-aye to the blue whale: warm-blooded vertebrates that nurse their young and occupy almost every habitat on the planet.',
    taxonomicNote:
      'Corresponds to class Mammalia. Subcategories mix taxonomic groups (e.g. Felidae, Chiroptera) with ecological ones (e.g. marine mammals, hoofed mammals); each profile shows the true order and family.',
    coverArticle: 'Okapi',
    subcategories: [
      { id: 'primates', name: 'Primates', description: 'Order Primates: lemurs, lorises, tarsiers, monkeys and apes.' },
      { id: 'felines', name: 'Felines', description: 'Family Felidae: big cats and small wild cats.' },
      { id: 'canines', name: 'Canines', description: 'Family Canidae: wolves, foxes, jackals and wild dogs.' },
      { id: 'bears', name: 'Bears', description: 'Family Ursidae: the eight living bear species.' },
      { id: 'hoofed', name: 'Hoofed mammals', description: 'Ungulates: even-toed (Artiodactyla) and odd-toed (Perissodactyla) hoofed mammals.' },
      { id: 'marine-mammals', name: 'Marine mammals', description: 'An ecological group of whales, dolphins, seals, sea lions, sirenians and sea otters.' },
      { id: 'rodents', name: 'Rodents', description: 'Order Rodentia, the largest mammalian order.' },
      { id: 'bats', name: 'Bats', description: 'Order Chiroptera: the only mammals capable of true powered flight.' },
      { id: 'marsupials', name: 'Marsupials', description: 'Infraclass Marsupialia: pouched mammals of Australasia and the Americas.' },
      { id: 'other-mammals', name: 'Other mammals', description: 'Pangolins, anteaters, monotremes, small carnivorans and other distinctive lineages.' },
    ],
  },
  {
    id: 'birds',
    name: 'Birds',
    singular: 'Bird',
    tagline: 'Feathered descendants of dinosaurs',
    description:
      'Raptors, parrots, seabirds, songbirds and flightless giants: the only living dinosaurs, with more than 11,000 species worldwide.',
    taxonomicNote:
      'Corresponds to class Aves. Subcategories such as "eagles", "vultures", "waterbirds" and "flightless birds" are informal groupings; Old World and New World vultures, for example, belong to different families.',
    coverArticle: 'Shoebill',
    subcategories: [
      { id: 'eagles', name: 'Eagles', description: 'Large, powerful birds of prey in the family Accipitridae.' },
      { id: 'owls', name: 'Owls', description: 'Order Strigiformes: mostly nocturnal raptors with silent flight.' },
      { id: 'parrots', name: 'Parrots', description: 'Order Psittaciformes: parrots, cockatoos, macaws and the kakapo.' },
      { id: 'vultures', name: 'Vultures', description: 'Scavenging raptors: Old World vultures (Accipitridae) and New World vultures and condors (Cathartidae).' },
      { id: 'penguins', name: 'Penguins', description: 'Family Spheniscidae: flightless seabirds of the Southern Hemisphere.' },
      { id: 'waterbirds', name: 'Waterbirds', description: 'Herons, storks, cranes, flamingos, ducks, pelicans and seabirds.' },
      { id: 'songbirds', name: 'Songbirds', description: 'Oscine passerines and their relatives, including birds-of-paradise.' },
      { id: 'flightless', name: 'Flightless birds', description: 'Ratites and other birds that have lost the power of flight (penguins and the kakapo are listed under their own groups).' },
      { id: 'other-birds', name: 'Other birds', description: 'Hawks, falcons, hornbills, hummingbirds, the hoatzin and other distinctive birds.' },
    ],
  },
  {
    id: 'fish',
    name: 'Fish',
    singular: 'Fish',
    tagline: 'Gills, fins and the whole of the water',
    description:
      'Sharks, rays, reef dwellers, river giants and deep-sea oddities: aquatic vertebrates that breathe with gills and make up roughly half of all vertebrate species.',
    taxonomicNote:
      '"Fish" is a paraphyletic grouping: it covers the jawless fishes (Agnatha), cartilaginous fishes (class Chondrichthyes), ray-finned fishes (Actinopterygii) and lobe-finned fishes (Sarcopterygii), the last of which are also ancestors of land vertebrates. Subcategories here mix taxonomic groups (sharks, rays) with habitat groups (reef, freshwater, pelagic, deep-sea); each profile shows the true class, order and family.',
    coverArticle: 'Whale shark',
    subcategories: [
      { id: 'sharks', name: 'Sharks', description: 'Cartilaginous fishes of the superorder Selachimorpha, from filter-feeding giants to small deep-water species.' },
      { id: 'rays', name: 'Rays and skates', description: 'Flattened cartilaginous fishes of the superorder Batoidea, including manta rays, stingrays, skates and sawfishes.' },
      { id: 'freshwater', name: 'Freshwater fish', description: 'Fishes that live mainly in rivers, lakes and wetlands, from tiny tetras to giant catfish and sturgeons.' },
      { id: 'reef', name: 'Reef and coastal fish', description: 'Fishes of coral reefs, seagrass, kelp and shallow coastal waters.' },
      { id: 'pelagic', name: 'Open-ocean fish', description: 'Fishes of the open sea, including tunas, billfishes, sunfishes and other fast or wide-ranging swimmers.' },
      { id: 'deep-sea', name: 'Deep-sea fish', description: 'Fishes of the dark waters below about 200 m, many with bioluminescence and unusual feeding adaptations.' },
      { id: 'other-fish', name: 'Other fish', description: 'Lineages outside the main groups: jawless fishes, chimaeras, lungfishes, coelacanths and other ancient fishes.' },
    ],
  },
  {
    id: 'arthropods',
    name: 'Arthropods',
    singular: 'Arthropod',
    tagline: 'Jointed legs, endless forms',
    description:
      'Insects, arachnids, centipedes and millipedes: the most species-rich animal phylum, with exoskeletons and jointed appendages.',
    taxonomicNote:
      'Phylum Arthropoda. Crustaceans are arthropods too, but are browsed in their own section here. Insects are nested within Pancrustacea, so this division is for navigation only.',
    coverArticle: 'Orchid mantis',
    subcategories: [
      {
        id: 'insects',
        name: 'Insects',
        description: 'Class Insecta: six-legged arthropods, the most diverse animal class.',
        subgroups: [
          { id: 'butterflies-moths', name: 'Butterflies and moths' },
          { id: 'beetles', name: 'Beetles' },
          { id: 'mantises', name: 'Mantises' },
          { id: 'dragonflies', name: 'Dragonflies and damselflies' },
          { id: 'stick-insects', name: 'Stick and leaf insects' },
          { id: 'ants-bees', name: 'Ants, bees and wasps' },
          { id: 'other-insects', name: 'Other insects' },
        ],
      },
      {
        id: 'arachnids',
        name: 'Arachnids',
        description: 'Class Arachnida: spiders, scorpions, ticks, mites and their relatives.',
        subgroups: [
          { id: 'spiders', name: 'Spiders' },
          { id: 'scorpions', name: 'Scorpions' },
          { id: 'ticks-mites', name: 'Ticks and mites' },
          { id: 'other-arachnids', name: 'Other arachnids' },
        ],
      },
      { id: 'myriapods', name: 'Myriapods', description: 'Subphylum Myriapoda: centipedes, millipedes and their relatives.' },
      { id: 'other-arthropods', name: 'Other arthropods', description: 'Non-arachnid chelicerates such as horseshoe crabs and sea spiders, plus springtails and other hexapods.' },
    ],
  },
  {
    id: 'crustaceans',
    name: 'Crustaceans',
    singular: 'Crustacean',
    tagline: 'Armoured life of sea, shore and stream',
    description:
      'Crabs, lobsters, shrimps, crayfish, isopods and barnacles: a mostly aquatic group of arthropods with two pairs of antennae.',
    taxonomicNote:
      'Crustacea is a subphylum-level grouping within Arthropoda and is paraphyletic with respect to insects. Many common names mislead: hermit crabs and the yeti crab are not true crabs (Brachyura), and mantis shrimps are not true shrimps.',
    coverArticle: 'Japanese spider crab',
    subcategories: [
      { id: 'crabs', name: 'Crabs', description: 'True crabs (Brachyura) and crab-like anomurans such as hermit, king and coconut crabs.' },
      { id: 'lobsters', name: 'Lobsters', description: 'Clawed lobsters, spiny lobsters, slipper lobsters and squat lobsters.' },
      { id: 'shrimps', name: 'Shrimps', description: 'Caridean and penaeid shrimps, and shrimp-like groups such as mantis shrimps and krill.' },
      { id: 'crayfish', name: 'Crayfish', description: 'Freshwater decapods of the superfamilies Astacoidea and Parastacoidea.' },
      { id: 'isopods', name: 'Isopods', description: 'Order Isopoda: woodlice, sea slaters and giant deep-sea isopods.' },
      { id: 'other-crustaceans', name: 'Other crustaceans', description: 'Barnacles, copepods, amphipods, branchiopods and other lineages.' },
    ],
  },
];

export const GROUP_BY_ID: Record<GroupId, Group> = Object.fromEntries(
  GROUPS.map((g) => [g.id, g]),
) as Record<GroupId, Group>;

export function findSubcategory(groupId: GroupId, subId: string): Subcategory | undefined {
  return GROUP_BY_ID[groupId]?.subcategories.find((s) => s.id === subId);
}

export function findSubgroup(groupId: GroupId, subId: string, sgId: string): Subgroup | undefined {
  return findSubcategory(groupId, subId)?.subgroups?.find((s) => s.id === sgId);
}
