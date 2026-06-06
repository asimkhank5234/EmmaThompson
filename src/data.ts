import { PersonalDetails, ExperienceItem, Book, Destination } from './types';

export const personalDetails: PersonalDetails = {
  status: "Single",
  gender: "Female",
  languages: ["English"],
  location: "Brooklyn, NY",
  facebookUrl: "https://www.facebook.com/Emma.Thompson.7187/"
};

export const careerTimeline: ExperienceItem[] = [
  {
    id: 'exp-1',
    type: 'work',
    title: 'Cosmetic Dental Hygienist & Aesthetic Specialist',
    institution: 'The New York Center for Cosmetic Dentistry',
    period: '2021 - Present',
    description: 'Specializing in advanced dental hygiene, non-invasive stain removal, whitening procedures, and auxiliary cosmetic consultations to deliver therapeutic and aesthetic transformations.',
    bulletsTitle: 'Key Responsibilities',
    bullets: [
      'Deliver pristine, comfort-focused cosmetic whitening and preventative maintenance procedures in a luxury Manhattan clinic.',
      'Provide lifestyle-focused patient counseling, crafting customized secondary preventative oral health plans.',
      'Collaborate closely with master clinicians to optimize smile transformations and restoration protocols.'
    ]
  },
  {
    id: 'exp-2',
    type: 'work',
    title: 'Clinical Oral Health Consultant',
    institution: 'Prestige Aesthetic Smiles, NYC',
    period: '2019 - 2021',
    description: 'Supported smiles through preventative wellness regimes, stain lift-off techniques, and patient education on high-end restorative dentistry.',
    bulletsTitle: 'Focus Areas',
    bullets: [
      'Tailored smile-recovery and stain therapy programs for tobacco, coffee, and age-related yellowing.',
      'Collaborated on restorative treatment plans, empowering patients regarding their "second-chance" cosmetic options.',
      'Managed a state-of-the-art modern scaling system with maximal patient preservation/comfort.'
    ]
  },
  {
    id: 'edu-1',
    type: 'education',
    title: 'Dental Hygiene Programs',
    institution: 'New York University College of Dentistry',
    period: 'Completed with Honors',
    description: 'Rigorous medical, preventative, and clinical educational training centered on advanced periodontal therapy, clinical nutrition, oral anatomy, pathology, and cutting-edge dental technologies.',
    bulletsTitle: 'Academic & Professional Focus',
    bullets: [
      'Specialized in aesthetic restoration preparation and advanced whitening therapeutics.',
      'President of the student clinical outreach chapter, supplying oral care to underserved local NYC communities.',
      'Recipient of the NYU Clinical Excellence & Soft-Tissue Management Award.'
    ]
  }
];

export const historyBooks: Book[] = [
  {
    title: 'The Lessons of History',
    author: 'Will & Ariel Durant',
    genre: 'history',
    review: 'A brief yet profound summary of human experience, detailing cycles of progress, finance, and societal rises and falls. It clarifies the role of persistence.',
    rating: 5
  },
  {
    title: 'The Ascent of Money',
    author: 'Niall Ferguson',
    genre: 'finance',
    review: 'Traces the financial history of the world. It reveals how finance has fueled human progress and details the evolution of credit and banking systems.',
    rating: 5
  },
  {
    title: 'Medici Money',
    author: 'Tim Parks',
    genre: 'history',
    review: 'A fascinating overlap of history and finance. Explores how banking, art, and politics in Renaissance Florence gave rise to modern commercial values and beautiful masterpieces.',
    rating: 4
  },
  {
    title: 'The Intelligent Investor',
    author: 'Benjamin Graham',
    genre: 'finance',
    review: 'The ultimate guide to value investing. It teaches emotional discipline, intrinsic value, and how to spot opportunities that others overlook.',
    rating: 5
  }
];

export const travelDestinations: Destination[] = [
  {
    city: 'Rome',
    country: 'Italy',
    year: '2024',
    description: 'Immersing myself in ancient architecture, uncovering the stories of the Colosseum and Roman Forum, and finding peace in cobblestone alleys.',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&q=80&w=400&h=300'
  },
  {
    city: 'Kyoto',
    country: 'Japan',
    year: '2023',
    description: 'Enjoying traditional wooden temples, historic tea houses, and tranquil bamboo forests. A beautiful contrast of historical preservation and modern design.',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=400&h=300'
  },
  {
    city: 'Swiss Alps',
    country: 'Switzerland',
    year: '2025',
    description: 'Hiking majestic peaks and seeing stunning glacial lakes. A perfect space of crisp, pristine air that rejuvenates the mind.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=400&h=300'
  },
  {
    city: 'Symphony Hall, Nashville',
    country: 'USA',
    year: '2023',
    description: 'Exploring the heart of country music, historic Ryman Auditorium, and catching live acoustic sessions on Broadway. Pure musical poetry!',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=400&h=300'
  }
];

export const countryPlaylist = [
  { id: '1', title: 'Tennessee Whiskey', artist: 'Chris Stapleton', duration: '4:53' },
  { id: '2', title: 'Starting Over', artist: 'Chris Stapleton', duration: '4:00' },
  { id: '3', title: 'Blue Ain\'t Your Color', artist: 'Keith Urban', duration: '3:41' },
  { id: '4', title: 'Humble and Kind', artist: 'Tim McGraw', duration: '4:20' },
  { id: '5', title: 'Dirt on My Boots', artist: 'Jon Pardi', duration: '3:22' },
];
