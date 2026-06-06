export interface PersonalDetails {
  status: string;
  gender: string;
  languages: string[];
  location: string;
  facebookUrl: string;
}

export interface Hobby {
  id: string;
  title: string;
  description: string;
  iconName: string;
  category: string;
}

export interface ExperienceItem {
  id: string;
  type: 'work' | 'education';
  title: string;
  institution: string;
  period: string;
  description: string;
  bullets: string[];
  bulletsTitle?: string;
}

export interface Book {
  title: string;
  author: string;
  genre: 'history' | 'finance';
  review: string;
  rating: number;
}

export interface Destination {
  city: string;
  country: string;
  year: string;
  description: string;
  image: string;
}
