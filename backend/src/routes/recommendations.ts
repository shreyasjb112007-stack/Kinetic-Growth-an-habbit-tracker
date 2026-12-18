import { Router, Request, Response } from 'express';

const router = Router();

const RECOMMENDATIONS = [
  {
    id: 'rec-1',
    name: 'Morning Meditation',
    description: 'Start your day with 10 minutes of mindfulness to reduce stress and sharpen focus.',
    category: 'Morning',
    icon: 'self_improvement',
    color: '#10b981',
    estimatedTime: '10 min',
    difficulty: 'Easy',
  },
  {
    id: 'rec-2',
    name: 'Cold Shower',
    description: 'Build mental resilience and boost energy with a 2-minute cold shower.',
    category: 'Morning',
    icon: 'shower',
    color: '#0058be',
    estimatedTime: '2 min',
    difficulty: 'Hard',
  },
  {
    id: 'rec-3',
    name: 'Daily Reading',
    description: 'Read 20 pages every day to expand knowledge and improve focus.',
    category: 'Growth',
    icon: 'menu_book',
    color: '#006c49',
    estimatedTime: '20 min',
    difficulty: 'Easy',
  },
  {
    id: 'rec-4',
    name: 'Drink 2L Water',
    description: 'Stay hydrated with 8 glasses of water for peak performance.',
    category: 'Health',
    icon: 'water_drop',
    color: '#2170e4',
    estimatedTime: 'All day',
    difficulty: 'Easy',
  },
  {
    id: 'rec-5',
    name: '10k Steps',
    description: 'Hit 10,000 steps daily for cardiovascular health and mental clarity.',
    category: 'Health',
    icon: 'directions_walk',
    color: '#006c49',
    estimatedTime: '90 min',
    difficulty: 'Medium',
  },
  {
    id: 'rec-6',
    name: 'Gratitude Journal',
    description: 'Write 3 things you are grateful for each evening to rewire positivity.',
    category: 'Evening',
    icon: 'auto_stories',
    color: '#855300',
    estimatedTime: '5 min',
    difficulty: 'Easy',
  },
  {
    id: 'rec-7',
    name: 'No Phone in Bed',
    description: 'Improve sleep quality by putting your phone away 1 hour before bed.',
    category: 'Evening',
    icon: 'phonelink_off',
    color: '#0b1c30',
    estimatedTime: '1 hr',
    difficulty: 'Medium',
  },
  {
    id: 'rec-8',
    name: 'Deep Work Session',
    description: '90 minutes of distraction-free focused work on your most important task.',
    category: 'Focus',
    icon: 'psychology',
    color: '#e29100',
    estimatedTime: '90 min',
    difficulty: 'Hard',
  },
  {
    id: 'rec-9',
    name: 'Stretching Routine',
    description: '10-minute full body stretch to reduce tension and improve flexibility.',
    category: 'Health',
    icon: 'fitness_center',
    color: '#10b981',
    estimatedTime: '10 min',
    difficulty: 'Easy',
  },
  {
    id: 'rec-10',
    name: 'Digital Detox Hour',
    description: 'One hour offline per day to restore presence and reduce anxiety.',
    category: 'Mindfulness',
    icon: 'do_not_disturb_on',
    color: '#3c4a42',
    estimatedTime: '1 hr',
    difficulty: 'Medium',
  },
  {
    id: 'rec-11',
    name: 'Learn a New Skill',
    description: '30 minutes daily on a language, instrument, or course of your choice.',
    category: 'Growth',
    icon: 'school',
    color: '#0058be',
    estimatedTime: '30 min',
    difficulty: 'Medium',
  },
  {
    id: 'rec-12',
    name: 'Evening Walk',
    description: 'A 20-minute sunset walk to decompress and reflect on the day.',
    category: 'Evening',
    icon: 'directions_walk',
    color: '#e29100',
    estimatedTime: '20 min',
    difficulty: 'Easy',
  },
];

const CATEGORIES = ['All', 'Morning', 'Health', 'Mindfulness', 'Focus', 'Growth', 'Evening'];

// GET /recommendations
router.get('/', (_req: Request, res: Response) => {
  res.json({ categories: CATEGORIES, habits: RECOMMENDATIONS });
});

export default router;
