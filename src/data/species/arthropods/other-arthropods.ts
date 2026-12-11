import type { SpeciesRecord } from '../../types';

const otherArthropods: SpeciesRecord[] = [
  {
    commonName: 'Atlantic horseshoe crab',
    scientificName: 'Limulus polyphemus',
    altNames: ['American horseshoe crab'],
    subcategory: 'other-arthropods',
    taxonomy: { kingdom: 'Animalia', phylum: 'Arthropoda', class: 'Xiphosura', order: 'Xiphosurida', family: 'Limulidae', genus: 'Limulus', species: 'polyphemus' },
    overview: 'A "living fossil" of the Atlantic coast of North America and the Gulf of Mexico. Despite its name it is more closely related to spiders and scorpions than to true crabs.',
    physical: 'A horseshoe-shaped brown carapace, a hinged abdomen and a stiff, pointed tail spine (telson). It has multiple eyes, including two large compound eyes.',
    size: 'Females up to about 60 cm including the tail; males smaller',
    weight: null,
    lifespan: null,
    diet: 'Molluscs, worms and other small invertebrates.',
    dietTypes: ['carnivore'],
    feeding: 'Digs through sand and mud for bivalves and worms, crushing food with spiny leg bases before passing it to the mouth.',
    behaviour: 'Spends most of the time in shallow coastal waters and comes ashore in large numbers on spring tides to breed.',
    reproduction: 'Females lay eggs in sand along beaches at high tide, with males attached to or near them. The eggs are an important food for migrating shorebirds.',
    adaptations: ['Blue, copper-based blood that clots in response to bacterial toxins', 'Hard carapace for protection', 'Telson used to right itself when flipped over'],
    habitat: 'Shallow coastal waters, estuaries and sandy beaches.',
    habitats: ['coastal', 'marine'],
    distribution: 'Atlantic and Gulf coasts of North America, from Canada to Mexico.',
    regions: ['north-america', 'central-america', 'oceans'],
    nativeTo: ['United States', 'Canada', 'Mexico'],
    ecologicalRole: 'Its eggs are a key food for migrating shorebirds such as the red knot.',
    predators: 'Gulls, sea turtles and other animals eat eggs and juveniles.',
    threats: 'Harvest for bait and for biomedical bleeding, plus loss of spawning beach habitat.',
    conservation: { status: 'VU', trend: 'decreasing', assessmentYear: 2019, efforts: 'Harvest quotas and monitoring along the Atlantic coast, and use of synthetic alternatives to blood-derived tests.' },
    facts: ['Its blood is used to test medical products for bacterial contamination.', 'Horseshoe crabs have existed in similar forms for hundreds of millions of years.'],
    wikipedia: 'Atlantic horseshoe crab',
  },
];

export default otherArthropods;
