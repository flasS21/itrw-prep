export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Problem {
  id: string;
  name: string;
  difficulty: Difficulty;
  pattern: string;
  why: string;
  summary: string;
  approach: string[];
  timeComplexity: string;
  spaceComplexity: string;
  javaCode: string;
  category: string;
  bruteForceCode?: string;
  bruteForceComplexity?: string;
  edgeCases?: string[];
  interviewLine?: string;
  estimatedTime?: string;
  holdOff?: boolean;
}

export interface ProblemCategory {
  category: string;
  color: string;
  problems: Problem[];
}

export type ProblemSet = 'week1' | 'week2' | 'week3';

export interface ProgressState {
  [problemId: string]: boolean;
}
