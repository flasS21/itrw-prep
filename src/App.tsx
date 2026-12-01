import { useState, useMemo } from 'react';
import { Code2, ChevronDown, ChevronUp, Filter, RotateCcw, Calendar } from 'lucide-react';
import type { ProblemSet, Problem } from '@/types';
import { WEEKS, getProblems, getAllProblems, getTotalCount, getWeekMeta } from '@/data';
import { useTheme } from '@/hooks/useTheme';
import { useProgress } from '@/hooks/useProgress';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ProgressStats } from '@/components/ProgressStats';
import { DownloadButton } from '@/components/DownloadButton';
import { ProblemCard } from '@/components/ProblemCard';
import { ProblemDetail } from '@/components/ProblemDetail';

type DifficultyFilter = 'All' | 'Easy' | 'Medium' | 'Hard';

function App() {
  const { isDark, toggleTheme } = useTheme();
  const { toggleSolved, isSolved, getSolvedCount, resetProgress } = useProgress();
  const [activeSet, setActiveSet] = useState<ProblemSet>('week1');
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    () => new Set(getProblems('week1').map(c => c.category))
  );
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('All');
  const [showFilters, setShowFilters] = useState(false);

  const weekMeta = useMemo(() => getWeekMeta(activeSet), [activeSet]);
  const categories = useMemo(() => getProblems(activeSet), [activeSet]);
  const allProblems = useMemo(() => getAllProblems(activeSet), [activeSet]);
  const totalProblems = useMemo(() => getTotalCount(activeSet), [activeSet]);
  const totalSolved = useMemo(
    () => getSolvedCount(allProblems.map(p => p.id)),
    [getSolvedCount, allProblems]
  );

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => {
      const next = new Set(prev);
      if (next.has(category)) {
        next.delete(category);
      } else {
        next.add(category);
      }
      return next;
    });
  };

  const expandAll = () => {
    setExpandedCategories(new Set(categories.map(c => c.category)));
  };

  const collapseAll = () => {
    setExpandedCategories(new Set());
  };

  const filteredCategories = useMemo(() => {
    return categories.map(cat => {
      let filtered = cat.problems;

      if (difficultyFilter !== 'All') {
        filtered = filtered.filter(p => p.difficulty === difficultyFilter);
      }

      return { ...cat, problems: filtered };
    }).filter(cat => cat.problems.length > 0);
  }, [categories, difficultyFilter]);

  const filteredCount = useMemo(() => {
    return filteredCategories.reduce((acc, cat) => acc + cat.problems.length, 0);
  }, [filteredCategories]);

  const handleSetChange = (set: ProblemSet) => {
    setActiveSet(set);
    setDifficultyFilter('All');
    setSelectedProblem(null);
    setExpandedCategories(new Set(getProblems(set).map(c => c.category)));
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground theme-transition">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-xl border-b border-border">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                <Code2 className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="text-base font-bold leading-tight">Intervue</h1>
                <p className="text-xs text-muted-foreground font-mono">Backend Engineer Interview Prep</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ProgressStats total={totalProblems} solved={totalSolved} />
              <div className="w-px h-7 bg-border mx-1.5" />
              <DownloadButton activeSet={activeSet} />
              <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
            </div>
          </div>
        </div>
      </header>

      {/* Set Selector & Filters */}
      <div className="mt-16 border-b border-border bg-muted/30">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-5">
          {/* Week Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap p-1 bg-muted rounded-xl gap-1">
              {WEEKS.map(week => (
                <button
                  key={week.id}
                  onClick={() => handleSetChange(week.id)}
                  className={`
                    flex items-center gap-2 px-4 py-2.5 rounded-lg text-base font-medium transition-all duration-200
                    ${activeSet === week.id
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                    }
                  `}
                >
                  <Calendar className="w-4 h-4 flex-shrink-0" />
                  <span>{week.label}</span>
                  <span className="hidden md:inline text-xs text-muted-foreground font-normal">
                    · {week.shortLabel}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`
                  flex items-center gap-2 px-4 py-2.5 rounded-lg text-base font-medium transition-all duration-200 border
                  ${showFilters
                    ? 'bg-primary/10 text-primary border-primary/20'
                    : 'bg-card text-muted-foreground border-border hover:text-foreground'
                  }
                `}
              >
                <Filter className="w-5 h-5" />
                Filters
              </button>
              <button
                onClick={expandAll}
                className="px-4 py-2.5 rounded-lg text-base font-medium bg-card text-muted-foreground border border-border hover:text-foreground transition-colors"
              >
                Expand
              </button>
              <button
                onClick={collapseAll}
                className="px-4 py-2.5 rounded-lg text-base font-medium bg-card text-muted-foreground border border-border hover:text-foreground transition-colors"
              >
                Collapse
              </button>
              <button
                onClick={resetProgress}
                className="p-2.5 rounded-lg text-muted-foreground hover:text-foreground bg-card border border-border transition-colors"
                title="Reset all progress"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Filter Options */}
          {showFilters && (
            <div className="mt-5 pt-5 border-t border-border flex flex-wrap items-center gap-3">
              {/* Difficulty Filter */}
              <div className="flex items-center gap-2.5">
                <span className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Difficulty:</span>
                {(['All', 'Easy', 'Medium', 'Hard'] as DifficultyFilter[]).map(d => (
                  <button
                    key={d}
                    onClick={() => setDifficultyFilter(d)}
                    className={`
                      px-3.5 py-1.5 rounded-md text-sm font-medium transition-all duration-200
                      ${difficultyFilter === d
                        ? 'bg-primary/10 text-primary border border-primary/20'
                        : 'text-muted-foreground hover:text-foreground bg-card border border-border'
                      }
                    `}
                  >
                    {d}
                  </button>
                ))}
              </div>

              <span className="text-sm text-muted-foreground ml-auto">
                Showing {filteredCount} of {totalProblems} problems
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Info Banner */}
      <div className="max-w-6xl mx-auto px-6 sm:px-8 pt-8">
        <div className={`rounded-xl p-5 border text-base leading-relaxed ${weekMeta.bannerStyle}`}>
          <p className="font-medium">{weekMeta.banner}</p>
        </div>
      </div>

      {/* Problem Categories */}
      <main className="max-w-6xl mx-auto px-6 sm:px-8 pt-8 pb-20">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-base">No problems match the selected filters.</p>
            <button
              onClick={() => setDifficultyFilter('All')}
              className="mt-4 text-base text-primary hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            {filteredCategories.map(cat => {
              const isOpen = expandedCategories.has(cat.category);
              const solvedInCat = cat.problems.filter(p => isSolved(p.id)).length;

              return (
                <div key={cat.category} className="rounded-xl border border-border overflow-hidden">
                  {/* Category Header */}
                  <button
                    onClick={() => toggleCategory(cat.category)}
                    className="w-full flex items-center justify-between p-5 bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="w-3.5 h-3.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: cat.color, boxShadow: `0 0 8px ${cat.color}44` }}
                      />
                      <span className="text-base font-bold uppercase tracking-wider text-foreground">
                        {cat.category}
                      </span>
                      <span className="text-sm text-muted-foreground font-mono">
                        {solvedInCat}/{cat.problems.length} done
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      {/* Mini progress bar */}
                      <div className="hidden sm:block w-20 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${cat.problems.length > 0 ? (solvedInCat / cat.problems.length) * 100 : 0}%`,
                            backgroundColor: cat.color
                          }}
                        />
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                  </button>

                  {/* Problems List */}
                  {isOpen && (
                    <div className="p-4 space-y-3 bg-background">
                      {cat.problems.map(problem => (
                        <ProblemCard
                          key={problem.id}
                          problem={problem}
                          isSolved={isSolved(problem.id)}
                          onToggleSolved={() => toggleSolved(problem.id)}
                          onOpenDetail={() => setSelectedProblem(problem)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Problem Detail Modal */}
      {selectedProblem && (
        <ProblemDetail
          problem={selectedProblem}
          isSolved={isSolved(selectedProblem.id)}
          onToggleSolved={() => toggleSolved(selectedProblem.id)}
          onClose={() => setSelectedProblem(null)}
        />
      )}

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 border-t border-border py-4 bg-background/95 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 text-center">
          <p className="text-sm text-muted-foreground">
            Intervue — 3-Week Backend &amp; DSA Interview Prep
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
