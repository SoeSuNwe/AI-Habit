
import { Habit } from './types';

export const INITIAL_HABITS: Habit[] = [
  {
    id: '1',
    name: 'Meditation',
    category: 'Wellness',
    difficulty: 'Easy',
    description: 'Clear the mind and stay present.',
    streak: 0,
    completedDays: [],
    durations: {}
  },
  {
    id: '2',
    name: 'Walking Exercise',
    category: 'Wellness',
    difficulty: 'Easy',
    description: 'Daily activity for physical health.',
    streak: 0,
    completedDays: [],
    durations: {}
  },
  {
    id: '3',
    name: 'Practice Duolingo',
    category: 'Learning',
    difficulty: 'Medium',
    description: 'Gamified language learning.',
    streak: 0,
    completedDays: [],
    durations: {}
  },
  {
    id: '4',
    name: 'Keith Speaking Practice',
    category: 'Learning',
    difficulty: 'Hard',
    description: 'Dedicated English speaking drills.',
    streak: 0,
    completedDays: [],
    durations: {}
  },
  {
    id: '5',
    name: 'Fun English',
    category: 'Learning',
    difficulty: 'Medium',
    description: 'Casual English immersion (shows, podcasts).',
    streak: 0,
    completedDays: [],
    durations: {}
  },
  {
    id: '6',
    name: 'Video Editing',
    category: 'Creative',
    difficulty: 'Hard',
    description: 'Technical creative work for content.',
    streak: 0,
    completedDays: [],
    durations: {}
  },
  {
    id: '7',
    name: 'Learn AI Course',
    category: 'Learning',
    difficulty: 'Medium',
    description: 'Mastering future-proof skills.',
    streak: 0,
    completedDays: [],
    durations: {}
  },
  {
    id: '8',
    name: 'Full Time Job',
    category: 'Work',
    difficulty: 'Hard',
    description: 'Primary daily responsibility.',
    streak: 0,
    completedDays: [],
    durations: {}
  },
  {
    id: '9',
    name: 'Content Creation (YT/FB)',
    category: 'Creative',
    difficulty: 'Hard',
    description: 'Building an audience and personal brand.',
    streak: 0,
    completedDays: [],
    durations: {}
  }
];

export const DIFFICULTY_COLORS = {
  Easy: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  Medium: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  Hard: 'text-rose-400 bg-rose-400/10 border-rose-400/20'
};

export const CATEGORY_ICONS: Record<string, string> = {
  Wellness: '🧘',
  Learning: '📚',
  Work: '💼',
  Creative: '✨',
  Other: '⚡'
};

export const DEFAULT_CATEGORIES = ['Wellness', 'Learning', 'Work', 'Creative', 'Personal'];
