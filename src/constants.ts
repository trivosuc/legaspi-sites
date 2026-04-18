import { Attraction, Restaurant } from './types';

export const ATTRACTIONS: Attraction[] = [
  {
    id: 'mayon-volcano',
    name: 'Mayon Volcano',
    description: 'The world\'s most perfect cone, known for its symmetric beauty.',
    location: 'Legazpi, Albay',
    image: 'https://picsum.photos/seed/mayon/800/600',
    category: 'Nature'
  },
  {
    id: 'cagsawa-ruins',
    name: 'Cagsawa Ruins',
    description: 'Historical remnants of an 18th-century Franciscan church.',
    location: 'Daraga, Albay',
    image: 'https://picsum.photos/seed/ruins/800/600',
    category: 'Historical'
  },
  {
    id: 'lignon-hill',
    name: 'Lignon Hill Nature Park',
    description: 'Offers a 360-degree view of Legazpi City and Mayon Volcano.',
    location: 'Legazpi City',
    image: 'https://picsum.photos/seed/hill/800/600',
    category: 'Adventure'
  },
  {
    id: 'daraga-church',
    name: 'Daraga Church',
    description: 'A grand white-washed church overlooking Mayon, built in 1772.',
    location: 'Daraga, Albay',
    image: 'https://picsum.photos/seed/church/800/600',
    category: 'Architecture'
  },
  {
    id: 'sumlang-lake',
    name: 'Sumlang Lake',
    description: 'A serene lake offering bamboo raft rides with a view of Mayon.',
    location: 'Camalig, Albay',
    image: 'https://picsum.photos/seed/lake/800/600',
    category: 'Nature'
  }
];

export const RESTAURANTS: Restaurant[] = [
  {
    id: '1st-colonial-grill',
    name: '1st Colonial Grill',
    specialty: 'Sili Ice Cream',
    description: 'Famous for Bicolano cuisine and the spicy Sili Ice Cream.',
    location: 'Rizal St, Legazpi City',
    image: 'https://picsum.photos/seed/food1/800/600'
  },
  {
    id: 'balay-cena-una',
    name: 'Balay Cena Una',
    specialty: 'Spanish-Filipino Fusion',
    description: 'An ancestral house converted into a fine-dining restaurant.',
    location: 'Daraga, Albay',
    image: 'https://picsum.photos/seed/food2/800/600'
  },
  {
    id: 'waway-restaurant',
    name: 'Waway\'s Restaurant',
    specialty: 'Bicol Express & Pinangat',
    description: 'Authentic local dishes served in a casual, family-friendly setting.',
    location: 'Peñaranda St, Legazpi City',
    image: 'https://picsum.photos/seed/food3/800/600'
  }
];
