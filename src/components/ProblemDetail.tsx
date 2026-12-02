import { useEffect } from 'react';
import { X, Check, Clock, HardDrive, Lightbulb, FileCode2, BookOpen, CheckCircle2, AlertTriangle, MessageSquareQuote } from 'lucide-react';
import type { Problem } from '@/types';

interface ProblemDetailProps {
  problem: Problem | null;
  isSolved: boolean;
  onToggleSolved: () => void;
  onClose: () => void;
}

const difficultyConfig = {
  Easy: { bg: 'bg-emerald-500/10', text: 'text-emerald-600 dark:text-emerald-400', border: 'border-emerald-500/20', label: 'Easy' },
  Medium: { bg: 'bg-amber-500/10', text: 'text-amber-600 dark:text-amber-400', border: 'border-amber-500/20', label: 'Medium' },
  Hard: { bg: 'bg-rose-500/10', text: 'text-rose-600 dark:text-rose-400', border: 'border-rose-500/20', label: 'Hard' },
};

export function ProblemDetail({ problem, isSolved, onToggleSolved, onClose }: ProblemDetailProps) {
  useEffect(() => {
    if (!problem) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [problem, onClose]);

  if (!problem) return null;

  const diff = difficultyConfig[problem.difficulty];

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-6 pt-16 sm:pt-28 overflow-y-auto"
      onClick={handleBackdropClick}
    >
      <div className="relative w-full max-w-4xl min-h-[calc(100vh-4rem)] sm:min-h-0 bg-background border border-border rounded-none sm:rounded-2xl shadow-2xl overflow-hidden mb-0 sm:mb-20">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border">
          <div className="relative flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-0 p-4 sm:p-6 sm:pb-5">
            <div className="flex-1 min-w-0 pr-0 sm:pr-4">
              <div className="flex items-center gap-2 sm:gap-2.5 mb-2.5 sm:mb-3 flex-wrap pr-10 sm:pr-0">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap ${diff.bg} ${diff.text} border ${diff.border} uppercase tracking-wider`}>
                  {diff.label}
                </span>
                {problem.category !== 'Hold Off — Reference Only' && (
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-muted text-muted-foreground uppercase tracking-wider whitespace-nowrap">
                    {problem.category}
                  </span>
                )}
                {problem.estimatedTime && (
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-muted text-muted-foreground whitespace-nowrap">
                    {problem.estimatedTime}
                  </span>
                )}
                {problem.holdOff && (
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 uppercase tracking-wider whitespace-nowrap">
                    Hold Off · Reference Only
                  </span>
                )}
                {isSolved && (
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 uppercase tracking-wider flex items-center gap-1.5 whitespace-nowrap">
                    <CheckCircle2 className="w-4 h-4" /> Solved
                  </span>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground break-words">{problem.name}</h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 font-mono break-words">{problem.pattern}</p>
            </div>
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <button
                onClick={onToggleSolved}
                className={`
                  flex items-center justify-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${isSolved
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20'
                    : 'bg-muted text-muted-foreground border border-border hover:bg-muted/80'
                  }
                `}
              >
                {isSolved ? <Check className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                {isSolved ? 'Solved' : 'Mark Done'}
              </button>
              <button
                onClick={onClose}
                className="absolute right-3 top-3 sm:static p-2 rounded-lg hover:bg-muted transition-colors"
                aria-label="Close problem details"
              >
                <X className="w-6 h-6 text-muted-foreground" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 space-y-6 sm:space-y-8">
          {/* Summary */}
          <section>
            <div className="flex items-center gap-2.5 mb-3">
              <BookOpen className="w-5 h-5 text-primary" />
              <h3 className="text-base font-semibold uppercase tracking-wider">Problem Summary</h3>
            </div>
            <div className="bg-muted/50 rounded-xl p-5 border border-border">
              <p className="text-base text-foreground leading-relaxed">{problem.summary}</p>
            </div>
          </section>

          {/* Why this problem */}
          <section>
            <div className="flex items-center gap-2.5 mb-3">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              <h3 className="text-base font-semibold uppercase tracking-wider">Why This Matters</h3>
            </div>
            <div className="bg-amber-500/5 rounded-xl p-5 border border-amber-500/15">
              <p className="text-base text-foreground leading-relaxed">{problem.why}</p>
            </div>
          </section>

          {/* Approach */}
          <section>
            <div className="flex items-center gap-2.5 mb-3">
              <Lightbulb className="w-5 h-5 text-primary" />
              <h3 className="text-base font-semibold uppercase tracking-wider">Approach</h3>
            </div>
            <div className="bg-muted/50 rounded-xl p-5 border border-border">
              <ol className="space-y-3">
                {problem.approach.map((step, i) => (
                  <li key={i} className="flex items-start gap-3.5 text-base">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-foreground leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Complexity */}
          <section>
            <div className="flex items-center gap-2.5 mb-3">
              <Clock className="w-5 h-5 text-primary" />
              <h3 className="text-base font-semibold uppercase tracking-wider">Complexity Analysis</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-muted/50 rounded-xl p-5 border border-border">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Time</span>
                </div>
                <p className="text-base font-mono font-semibold text-foreground">{problem.timeComplexity}</p>
              </div>
              <div className="bg-muted/50 rounded-xl p-5 border border-border">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <HardDrive className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Space</span>
                </div>
                <p className="text-base font-mono font-semibold text-foreground">{problem.spaceComplexity}</p>
              </div>
            </div>
          </section>

          {/* Brute Force Code (if available) */}
          {problem.bruteForceCode && (
            <section>
              <div className="flex items-center justify-between gap-2.5 mb-3 flex-wrap">
                <div className="flex items-center gap-2.5">
                  <FileCode2 className="w-5 h-5 text-muted-foreground" />
                  <h3 className="text-base font-semibold uppercase tracking-wider">Brute Force Baseline</h3>
                </div>
                {problem.bruteForceComplexity && (
                  <span className="text-xs font-mono text-muted-foreground">
                    {problem.bruteForceComplexity}
                  </span>
                )}
              </div>
              <div className="relative rounded-xl overflow-hidden border border-border">
                <div className="flex items-center justify-between px-4 sm:px-5 py-3 bg-muted border-b border-border">
                  <span className="text-sm font-medium text-muted-foreground">Java (Brute Force)</span>
                  <button
                    onClick={() => navigator.clipboard.writeText(problem.bruteForceCode!)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Copy
                  </button>
                </div>
                <pre className="code-block p-3 sm:p-5 overflow-x-auto bg-[#0d1117] text-[#e6edf3]">
                  <code>{problem.bruteForceCode}</code>
                </pre>
              </div>
            </section>
          )}

          {/* Java Code */}
          <section>
            <div className="flex items-center gap-2.5 mb-3">
              <FileCode2 className="w-5 h-5 text-primary" />
              <h3 className="text-base font-semibold uppercase tracking-wider">
                {problem.bruteForceCode ? 'Optimal Java Solution' : 'Java Solution'}
              </h3>
            </div>
            <div className="relative rounded-xl overflow-hidden border border-border">
              <div className="flex items-center justify-between px-4 sm:px-5 py-3 bg-muted border-b border-border">
                <span className="text-sm font-medium text-muted-foreground">Java</span>
                <button
                  onClick={() => navigator.clipboard.writeText(problem.javaCode)}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Copy
                </button>
              </div>
              <pre className="code-block p-3 sm:p-5 overflow-x-auto bg-[#0d1117] text-[#e6edf3]">
                <code>{problem.javaCode}</code>
              </pre>
            </div>
          </section>

          {/* Edge Cases & Pitfalls */}
          {problem.edgeCases && problem.edgeCases.length > 0 && (
            <section>
              <div className="flex items-center gap-2.5 mb-3">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                <h3 className="text-base font-semibold uppercase tracking-wider">Edge Cases &amp; Pitfalls</h3>
              </div>
              <div className="bg-muted/50 rounded-xl p-5 border border-border">
                <ul className="space-y-2 list-disc list-inside text-base text-foreground">
                  {problem.edgeCases.map((ec, i) => (
                    <li key={i} className="leading-relaxed">{ec}</li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* Interview Line */}
          {problem.interviewLine && (
            <section>
              <div className="flex items-center gap-2.5 mb-3">
                <MessageSquareQuote className="w-5 h-5 text-primary" />
                <h3 className="text-base font-semibold uppercase tracking-wider">Interview Line</h3>
              </div>
              <div className="bg-primary/5 rounded-xl p-5 border border-primary/15">
                <p className="text-base italic text-foreground leading-relaxed">
                  &ldquo;{problem.interviewLine}&rdquo;
                </p>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
