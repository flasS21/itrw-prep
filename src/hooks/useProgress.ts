import { useState, useEffect, useCallback } from 'react';
import type { ProgressState } from '@/types';

const STORAGE_KEY = 'dsa-progress';

function loadProgress(): ProgressState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function saveProgress(state: ProgressState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(loadProgress);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const toggleSolved = useCallback((problemId: string) => {
    setProgress(prev => ({
      ...prev,
      [problemId]: !prev[problemId]
    }));
  }, []);

  const isSolved = useCallback((problemId: string) => {
    return !!progress[problemId];
  }, [progress]);

  const getSolvedCount = useCallback((problemIds: string[]) => {
    return problemIds.filter(id => progress[id]).length;
  }, [progress]);

  const getTotalSolved = useCallback(() => {
    return Object.values(progress).filter(Boolean).length;
  }, [progress]);

  const resetProgress = useCallback(() => {
    setProgress({});
  }, []);

  return { progress, toggleSolved, isSolved, getSolvedCount, getTotalSolved, resetProgress };
}
