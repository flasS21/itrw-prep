import { CheckCircle2, Circle, BarChart3 } from 'lucide-react';

interface ProgressStatsProps {
  total: number;
  solved: number;
}

export function ProgressStats({ total, solved }: ProgressStatsProps) {
  const percentage = total > 0 ? Math.round((solved / total) * 100) : 0;

  return (
    <div className="flex items-center gap-2 sm:gap-5">
      <div className="hidden md:flex items-center gap-2.5 text-base text-muted-foreground">
        <BarChart3 className="w-5 h-5" />
        <span>Progress</span>
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        <div className="hidden md:block w-20 lg:w-48 h-2.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{
              width: `${percentage}%`,
              background: percentage === 100
                ? 'linear-gradient(90deg, #10b981, #34d399)'
                : 'linear-gradient(90deg, #00d4aa, #00b894)'
            }}
          />
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base">
          {solved === total && total > 0 ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          ) : (
            <Circle className="w-5 h-5 text-muted-foreground" />
          )}
          <span className="font-mono font-medium tabular-nums">
            {solved}/{total}
          </span>
          <span className="hidden sm:inline text-muted-foreground text-sm">({percentage}%)</span>
        </div>
      </div>
    </div>
  );
}
