
import { Creator, CaseStudy } from './types';

export const COLORS = {
  PAPER: '#F9F7F2',
  INK: '#1A1A1A',
  CORAL: '#f0777b',
};

export const CREATORS: Creator[] = [
  {
    id: '1',
    name: 'EVA',
    age: 22,
    tags: ['#TikTok', '#Fashion', '#GenZ'],
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600',
    followers: '250K',
    engagement: '8.4%',
    bio: 'Fashion forward content creator with a sharp eye for trends.',
    category: 'Fashion'
  },
  {
    id: '2',
    name: 'MILAN',
    age: 25,
    tags: ['#Tech', '#Lifehacks', '#Creative'],
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600',
    followers: '1.2M',
    engagement: '12.1%',
    bio: 'The king of creative transitions and tech storytelling.',
    category: 'Tech'
  },
  {
    id: '3',
    name: 'SOPHIE',
    age: 21,
    tags: ['#Lifestyle', '#Travel', '#Vlog'],
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=600',
    followers: '480K',
    engagement: '5.9%',
    bio: 'Authentic storyteller sharing the beautiful chaos of life.',
    category: 'Lifestyle'
  },
  {
    id: '4',
    name: 'JOOST',
    age: 24,
    tags: ['#Comedy', '#Streetwear', '#NL'],
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600',
    followers: '750K',
    engagement: '9.2%',
    bio: 'Bringing high-energy humor and street culture together.',
    category: 'Lifestyle'
  },
  {
    id: '5',
    name: 'ALEX',
    age: 23,
    tags: ['#Gaming', '#Setup', '#Livestream'],
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600',
    followers: '1.5M',
    engagement: '15.4%',
    bio: 'Gaming culture expert and high-end streamer.',
    category: 'Tech'
  }
];

export const CASES: CaseStudy[] = [
  {
    id: 'p1',
    brand: 'PUMA',
    title: 'Speed into Summer',
    question: 'Lanceer de nieuwe sneaker van Puma onder Gen-Z.',
    solution: '3 Creators, 1 Challenge, 1.2M views via organische TikTok series.',
    result: '15k+ Saves, 40% verhoging in website verkeer.',
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800'],
    isTrending: true
  },
  {
    id: 'p2',
    brand: 'SAMSUNG',
    title: 'Flip Your World',
    question: 'Demonstreer de unieke features van de Galaxy Flip.',
    solution: 'High-end producties door tech-specialisten.',
    result: '800k Reach, High conversion on pre-orders.',
    images: ['https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=800']
  },
  {
    id: 'p3',
    brand: 'RED BULL',
    title: 'Peak Performance',
    question: 'Content die energie en actie uitstraalt.',
    solution: 'Stunts en extreme lifestyle vlogs.',
    result: '3M+ Views in 48 uur.',
    images: ['https://images.unsplash.com/photo-1533560904424-a0c61dc306fc?auto=format&fit=crop&q=80&w=800'],
    isTrending: true
  }
];
