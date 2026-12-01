import { week1Problems } from './week1Problems';
import { week2Problems } from './week2Problems';
import { week3Problems } from './week3Problems';
import type { ProblemSet, ProblemCategory } from '@/types';

export { week1Problems, week2Problems, week3Problems };

export interface WeekMeta {
  id: ProblemSet;
  label: string;
  shortLabel: string;
  title: string;
  banner: string;
  bannerStyle: string;
}

export const WEEKS: WeekMeta[] = [
  {
    id: 'week1',
    label: 'Week 1',
    shortLabel: 'Core Java',
    title: 'Week 1 — Core Java (Numeric & String Problems)',
    banner:
      'Week 1 builds Java fluency: numeric fundamentals, string manipulation, frequency maps, sliding window, and nested-loop patterns.',
    bannerStyle:
      'bg-emerald-500/5 border-emerald-500/15 text-emerald-800 dark:text-emerald-300',
  },
  {
    id: 'week2',
    label: 'Week 2',
    shortLabel: 'DSA Part 1',
    title: 'Week 2 — DSA Part 1 (Arrays, Searching & Hashing)',
    banner:
      'Week 2 focuses on core array patterns with brute-force baselines vs optimal solutions. Finish the 19 Core problems first; items 20–27 are marked HOLD OFF for reference after Week 3.',
    bannerStyle:
      'bg-blue-500/5 border-blue-500/15 text-blue-800 dark:text-blue-300',
  },
  {
    id: 'week3',
    label: 'Week 3',
    shortLabel: 'DSA Part 2',
    title: 'Week 3 — DSA Part 2 (Core Data Structures)',
    banner:
      'Week 3 covers 34 core data structure problems across 7 days: Linked Lists, Stacks & Queues, Matrices, Binary Trees, and BST operations.',
    bannerStyle:
      'bg-purple-500/5 border-purple-500/15 text-purple-800 dark:text-purple-300',
  },
];

const PROBLEM_SETS: Record<ProblemSet, ProblemCategory[]> = {
  week1: week1Problems,
  week2: week2Problems,
  week3: week3Problems,
};

export function getProblems(set: ProblemSet): ProblemCategory[] {
  return PROBLEM_SETS[set];
}

export function getAllProblems(set: ProblemSet) {
  return getProblems(set).flatMap(cat => cat.problems);
}

export function getProblemById(id: string, set: ProblemSet) {
  return getAllProblems(set).find(p => p.id === id);
}

export function getTotalCount(set: ProblemSet) {
  return getAllProblems(set).length;
}

export function getCategoryCounts(set: ProblemSet) {
  return getProblems(set).length;
}

export function getWeekMeta(set: ProblemSet): WeekMeta {
  return WEEKS.find(w => w.id === set) ?? WEEKS[0];
}
