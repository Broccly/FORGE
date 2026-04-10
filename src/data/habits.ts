export type BucketId = 'study' | 'fitness' | 'diet' | 'selfcare' | 'lifestyle';

export interface BucketDef {
  id: BucketId;
  label: string;
  color: string;
  bg: string;
}

export interface HabitDef {
  id: string;
  label: string;
  sub: string;
  bucketId: BucketId;
}

export const BUCKETS: BucketDef[] = [
  {id: 'study', label: 'Study', color: '#4f7cff', bg: 'rgba(79,124,255,0.12)'},
  {id: 'fitness', label: 'Fitness', color: '#34d399', bg: 'rgba(52,211,153,0.1)'},
  {id: 'diet', label: 'Diet', color: '#f59e0b', bg: 'rgba(245,158,11,0.08)'},
  {id: 'selfcare', label: 'Self Care', color: '#a78bfa', bg: 'rgba(167,139,250,0.1)'},
  {id: 'lifestyle', label: 'Lifestyle', color: '#22d3ee', bg: 'rgba(34,211,238,0.08)'},
];

export const BUCKET_MAP: Record<BucketId, BucketDef> = Object.fromEntries(
  BUCKETS.map(b => [b.id, b]),
) as Record<BucketId, BucketDef>;

// Exact habits from HTML prototype
export const PRESET_HABITS: HabitDef[] = [
  // Study
  {id: 'python', label: 'Python 30 min', sub: 'Daily · non-negotiable', bucketId: 'study'},
  {id: 'corestudy', label: 'Core study 90 min', sub: 'Math · control theory · concepts', bucketId: 'study'},
  {id: 'book', label: 'Book 10 pages', sub: 'Read every day', bucketId: 'study'},
  // Fitness
  {id: 'gym', label: 'Gym / workout', sub: '3× week minimum', bucketId: 'fitness'},
  {id: 'sports', label: 'Sports', sub: 'Any physical sport', bucketId: 'fitness'},
  {id: 'pullups', label: 'Pullups & Squats', sub: 'Daily bodyweight', bucketId: 'fitness'},
  // Diet
  {id: 'water', label: '2L+ Water', sub: 'Hydration daily', bucketId: 'diet'},
  {id: 'nuts', label: 'Nuts', sub: 'Handful', bucketId: 'diet'},
  {id: 'chia', label: 'Chia Seeds', sub: '1 tbsp', bucketId: 'diet'},
  {id: 'fruits', label: 'Fruits', sub: 'Any 2 servings', bucketId: 'diet'},
  {id: 'nojunk', label: 'No Junk', sub: 'Avoid processed food', bucketId: 'diet'},
  // Self Care
  {id: 'herbal', label: 'Herbal', sub: 'Tea / supplement', bucketId: 'selfcare'},
  {id: 'retinoid', label: 'Retinoid', sub: 'Night skincare', bucketId: 'selfcare'},
  {id: 'antishampoo', label: 'Anti Shampoo', sub: 'Hair care', bucketId: 'selfcare'},
  // Lifestyle
  {id: 'sleep', label: '7+ hrs sleep', sub: 'Cognitive recovery', bucketId: 'lifestyle'},
  {id: 'noscroll', label: 'No doomscroll 10pm+', sub: 'Protect study hours', bucketId: 'lifestyle'},
];
