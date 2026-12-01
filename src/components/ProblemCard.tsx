import { Check, ChevronRight } from 'lucide-react';
import type { Problem } from '@/types';

interface ProblemCardProps {
  problem: Problem;
  isSolved: boolean;
  onToggleSolved: () => void;
  onOpenDetail: () => void;
}

const difficultyConfig = {
  Easy: { bg: 'bg-emerald-500/10', text: 'text-emerald-600 dark:text-emerald-400', border: 'border-emerald-500/20' },
  Medium: { bg: 'bg-amber-500/10', text: 'text-amber-600 dark:text-amber-400', border: 'border-amber-500/20' },
  Hard: { bg: 'bg-rose-500/10', text: 'text-rose-600 dark:text-rose-400', border: 'border-rose-500/20' },
};

export function ProblemCard({ problem, isSolved, onToggleSolved, onOpenDetail }: ProblemCardProps) {
  const diff = difficultyConfig[problem.difficulty];

  return (
    <div
      className={`
        group relative flex items-start gap-4 p-4 sm:p-5 rounded-xl border transition-all duration-200 cursor-pointer
        ${isSolved
          ? 'bg-emerald-500/5 border-emerald-500/20 dark:border-emerald-500/15'
          : 'bg-card border-border hover:border-muted-foreground/25'
        }
      `}
      onClick={onOpenDetail}
    >
      {/* Checkbox */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleSolved();
        }}
        className={`
          mt-1 flex-shrink-0 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-200
          ${isSolved
            ? 'bg-emerald-500 border-emerald-500 text-white'
            : 'border-muted-foreground/30 hover:border-muted-foreground/60 bg-transparent'
          }
        `}
        title={isSolved ? 'Mark as unsolved' : 'Mark as solved'}
      >
        {isSolved && <Check className="w-4 h-4" strokeWidth={3} />}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className={`text-base font-semibold truncate ${isSolved ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
              {problem.name}
            </h3>
            <p className="text-sm text-muted-foreground mt-1 truncate">
              {problem.pattern}
            </p>
          </div>
          <div className="flex items-center gap-2.5 flex-shrink-0">
            {problem.holdOff && (
              <span className="hidden sm:inline-block text-xs font-bold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 uppercase tracking-wider">
                Hold Off
              </span>
            )}
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${diff.bg} ${diff.text} border ${diff.border} uppercase tracking-wider`}>
              {problem.difficulty}
            </span>
            <ChevronRight className="w-5 h-5 text-muted-foreground/50 group-hover:text-muted-foreground transition-colors" />
          </div>
        </div>
      </div>

      {/* Solved indicator line */}
      {isSolved && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-10 bg-emerald-500 rounded-r-full" />
      )}
    </div>
  );
}
