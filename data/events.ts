export type EventCategory = 'Tech' | 'Gaming' | 'Music' | 'Design';

export type EventItem = {
  id: string;
  title: string;
  image: string;
  date: string;
  time: string;
  location: string;
  category: EventCategory;
  isTrending: boolean;
  videoUrl: string;
  description: string;
};

export const events: EventItem[] = [
  {
    id: '1',
    title: 'React Performance Deep Dive',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    date: 'April 12, 2026',
    time: '6:00 PM',
    location: 'San Francisco, USA',
    category: 'Tech',
    isTrending: true,
    videoUrl: 'https://www.youtube.com/embed/dpw9EHDh2bM',
    description: 'A practical live workshop on profiling, memoization, and rendering strategies for modern React apps.'
  },
  {
    id: '2',
    title: 'UI Systems for Scale',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80',
    date: 'April 13, 2026',
    time: '7:30 PM',
    location: 'London, UK',
    category: 'Design',
    isTrending: false,
    videoUrl: 'https://www.youtube.com/embed/HBqWsrqK89U',
    description:
      'Design leaders unpack component systems, design tokens, and collaboration workflows that stay fast as products grow.'
  },
  {
    id: '3',
    title: 'Esports Strategy Room',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
    date: 'April 14, 2026',
    time: '9:00 PM',
    location: 'Seoul, South Korea',
    category: 'Gaming',
    isTrending: true,
    videoUrl: 'https://www.youtube.com/embed/VeAK7Bv4F1o',
    description:
      'Watch analysts break down top tournament plays, rotations, and team communication decisions in real time.'
  },
  {
    id: '4',
    title: 'Indie Music Producer Session',
    image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=80',
    date: 'April 15, 2026',
    time: '5:30 PM',
    location: 'Austin, USA',
    category: 'Music',
    isTrending: false,
    videoUrl: 'https://www.youtube.com/embed/ScMzIvxBSi4',
    description:
      'A behind-the-scenes look at beat making, arrangement, and live audience feedback with an indie producer.'
  },
  {
    id: '5',
    title: 'Next.js App Router in Practice',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
    date: 'April 16, 2026',
    time: '6:45 PM',
    location: 'Berlin, Germany',
    category: 'Tech',
    isTrending: true,
    videoUrl: 'https://www.youtube.com/embed/wm5gMKuwSYk',
    description: 'Build a production-ready frontend with nested layouts, loading states, and route-driven architecture.'
  },
  {
    id: '6',
    title: 'Motion Design for Product Teams',
    image: 'https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&w=1200&q=80',
    date: 'April 17, 2026',
    time: '8:00 PM',
    location: 'Amsterdam, Netherlands',
    category: 'Design',
    isTrending: false,
    videoUrl: 'https://www.youtube.com/embed/yfoY53QXEnI',
    description: 'Learn how subtle motion improves onboarding and task clarity without making interfaces feel heavy.'
  },
  {
    id: '7',
    title: 'Live Coding Challenge Night',
    image: 'https://images.unsplash.com/photo-1526378800651-c32d170fe6f8?auto=format&fit=crop&w=1200&q=80',
    date: 'April 18, 2026',
    time: '7:00 PM',
    location: 'Toronto, Canada',
    category: 'Tech',
    isTrending: true,
    videoUrl: 'https://www.youtube.com/embed/pQN-pnXPaVg',
    description:
      'Follow along with timed coding rounds and practical debugging tactics used by senior frontend engineers.'
  },
  {
    id: '8',
    title: 'Game UI Breakdown',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80',
    date: 'April 19, 2026',
    time: '6:10 PM',
    location: 'Tokyo, Japan',
    category: 'Gaming',
    isTrending: false,
    videoUrl: 'https://www.youtube.com/embed/aqz-KE-bpKQ',
    description: 'A practical breakdown of HUD readability, menu flows, and color usage for fast-paced gameplay.'
  },
  {
    id: '9',
    title: 'Synthwave Live Set',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
    date: 'April 20, 2026',
    time: '9:30 PM',
    location: 'Los Angeles, USA',
    category: 'Music',
    isTrending: true,
    videoUrl: 'https://www.youtube.com/embed/fLexgOxsZu0',
    description: 'An immersive live set featuring analog synth techniques and audience-voted transitions.'
  },
  {
    id: '10',
    title: 'Accessibility Design Lab',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=80',
    date: 'April 21, 2026',
    time: '5:45 PM',
    location: 'Stockholm, Sweden',
    category: 'Design',
    isTrending: true,
    videoUrl: 'https://www.youtube.com/embed/x7X9w_GIm1s',
    description: 'A session focused on color contrast, keyboard interactions, and practical accessibility reviews.'
  },
  {
    id: '11',
    title: 'FPS Tournament Watch Party',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80',
    date: 'April 22, 2026',
    time: '8:15 PM',
    location: 'Katowice, Poland',
    category: 'Gaming',
    isTrending: false,
    videoUrl: 'https://www.youtube.com/embed/ysz5S6PUM-U',
    description: 'Watch key tournament moments with host commentary and tactical analysis from community coaches.'
  },
  {
    id: '12',
    title: 'Modern CSS Secrets',
    image: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=80',
    date: 'April 23, 2026',
    time: '6:20 PM',
    location: 'Lisbon, Portugal',
    category: 'Tech',
    isTrending: false,
    videoUrl: 'https://www.youtube.com/embed/1Rs2ND1ryYc',
    description:
      'Learn practical CSS techniques for layouts, fluid sizing, and adaptive motion without heavy libraries.'
  },
  {
    id: '13',
    title: 'Songwriting Sprint',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=80',
    date: 'April 24, 2026',
    time: '7:40 PM',
    location: 'Nashville, USA',
    category: 'Music',
    isTrending: false,
    videoUrl: 'https://www.youtube.com/embed/60ItHLz5WEA',
    description: 'Build a complete chorus live, from chord progression to vocal melody and final hook.'
  },
  {
    id: '14',
    title: 'Design Critique Circle',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    date: 'April 25, 2026',
    time: '5:15 PM',
    location: 'Copenhagen, Denmark',
    category: 'Design',
    isTrending: true,
    videoUrl: 'https://www.youtube.com/embed/Ke90Tje7VS0',
    description: 'Submit your UI and get structured feedback on hierarchy, spacing, and interaction clarity.'
  },
  {
    id: '15',
    title: 'Multiplayer UX Roundtable',
    image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80',
    date: 'April 26, 2026',
    time: '8:50 PM',
    location: 'Singapore',
    category: 'Gaming',
    isTrending: true,
    videoUrl: 'https://www.youtube.com/embed/5qap5aO4i9A',
    description:
      'Industry designers discuss social UX, lobby systems, and reducing friction in multiplayer experiences.'
  }
];

export const categories: Array<'All' | EventCategory> = ['All', 'Tech', 'Gaming', 'Music', 'Design'];

const eventSpeakersById: Record<string, string[]> = {
  '1': ['Aarav Mehta', 'Nina Shah', 'Rohan Das'],
  '2': ['Maya Kapoor', 'Leo Fernandes', 'Ira Sen'],
  '3': ['Victor Lane', 'Kian Verma', 'Mira Joshi'],
  '4': ['Anya Bose', 'Rhea Nair', 'Tariq Malik'],
  '5': ['Samar Jain', 'Tina Roy', 'Dev Khanna'],
  '6': ['Elina Dutta', 'Kabir Anand', 'Noah Ali'],
  '7': ['Priya Sethi', 'Arjun Bhat', 'Neil Patel'],
  '8': ['Zara Gill', 'Ritvik Rao', 'Mohan Iyer'],
  '9': ['Lena Cruz', 'Avi Menon', 'Sia Thomas'],
  '10': ['Ishita Paul', 'Aman Gill', 'Rui Das'],
  '11': ['Jonah Reed', 'Aditi Malhotra', 'Zaid Khan'],
  '12': ['Reema Arora', 'Kunal Shah', 'Nico Ray'],
  '13': ['Asha Bloom', 'Raghav Suri', 'Yana Cole'],
  '14': ['Dia Banerjee', 'Pavel Nair', 'Sara Lin'],
  '15': ['Mila George', 'Yuvraj Singh', 'Ivy Chen']
};

export function getEventSpeakers(event: EventItem): string[] {
  return eventSpeakersById[event.id] ?? ['Host Team'];
}
