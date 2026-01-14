
export interface Creator {
  id: string;
  name: string;
  age: number;
  tags: string[];
  image: string;
  followers: string;
  engagement: string;
  bio: string;
  category: string;
}

export interface CaseStudy {
  id: string;
  brand: string;
  title: string;
  question: string;
  solution: string;
  result: string;
  images: string[];
  isTrending?: boolean;
}

export enum Page {
  Home = '/',
  Talent = '/talent',
  Cases = '/cases',
  About = '/about',
  Contact = '/contact'
}
