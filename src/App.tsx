import { useState, useMemo } from 'react';
import { Code2, ChevronDown, ChevronUp, Filter, RotateCcw, Calendar, UnfoldVertical, FoldVertical } from 'lucide-react';
import type { ProblemSet, Problem } from '@/types';
import { WEEKS, getProblems, getAllProblems, getTotalCount, getWeekMeta } from '@/data';
import { useTheme } from '@/hooks/useTheme';
import { useProgress } from '@/hooks/useProgress';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ProgressStats } from '@/components/ProgressStats';
import { ProblemCard } from '@/components/ProblemCard';
import { ProblemDetail } from '@/components/ProblemDetail';

type DifficultyFilter = 'All' | 'Easy' | 'Medium' | 'Hard';

function App() {
  const { theme, setTheme } = useTheme();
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

  const allExpanded = categories.every(c => expandedCategories.has(c.category));

  const toggleAllCategories = () => {
    setExpandedCategories(
      allExpanded ? new Set() : new Set(categories.map(c => c.category))
    );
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

  const handleHome = () => {
    handleSetChange('week1');
    setShowFilters(false);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground theme-transition">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-xl border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="flex items-center justify-between gap-2 sm:gap-3 h-16">
            <a
              href="/"
              onClick={(event) => {
                event.preventDefault();
                handleHome();
              }}
              className="flex items-center gap-2.5 sm:gap-3 min-w-0 rounded-lg text-left transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label="Go to home"
              title="Go to home"
            >
              <div className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-primary/10 flex-shrink-0">
                <Code2 className="w-5 h-5 text-primary" />
              </div>
              <div className="min-w-0">
                <h1 className="text-sm sm:text-base font-bold leading-tight truncate">Intervue</h1>
                <p className="hidden lg:block text-xs text-muted-foreground font-mono truncate">Backend Engineer Interview Prep</p>
              </div>
            </a>

            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <ProgressStats total={totalProblems} solved={totalSolved} />
              <ThemeToggle theme={theme} onThemeChange={setTheme} />
            </div>
          </div>
        </div>
      </header>

      {/* Set Selector & Filters */}
      <div className="mt-16 border-b border-border bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-4 sm:py-5">
          {/* Week Toggle */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 lg:gap-4">
            <div className="grid grid-cols-3 lg:flex w-full lg:w-auto p-1 bg-muted rounded-xl gap-1">
              {WEEKS.map(week => (
                <button
                  key={week.id}
                  onClick={() => handleSetChange(week.id)}
                  aria-label={`${week.label} — ${week.shortLabel}`}
                  className={`
                    flex items-center justify-center gap-1.5 lg:gap-2 px-2 lg:px-4 py-2.5 rounded-lg text-sm lg:text-base font-medium
                    text-center whitespace-nowrap transition-all duration-200
                    ${activeSet === week.id
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                    }
                  `}
                >
                  <Calendar className="hidden lg:block w-4 h-4 flex-shrink-0" />
                  <span className="lg:hidden">W{week.label.replace('Week ', '')}</span>
                  <span className="hidden lg:inline">{week.shortLabel}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 lg:flex lg:items-center gap-2 w-full lg:w-auto">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`
                  flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 rounded-lg text-sm sm:text-base font-medium transition-all duration-200 border
                  ${showFilters
                    ? 'bg-primary/10 text-primary border-primary/20'
                    : 'bg-card text-muted-foreground border-border hover:text-foreground'
                  }
                `}
                aria-label="Toggle filters"
                title="Filters"
              >
                <Filter className="w-5 h-5 flex-shrink-0" />
                <span className="hidden sm:inline">Filters</span>
              </button>
              <button
                onClick={toggleAllCategories}
                className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 rounded-lg text-sm sm:text-base font-medium bg-card text-muted-foreground border border-border hover:text-foreground transition-colors"
                aria-label={allExpanded ? 'Collapse all categories' : 'Expand all categories'}
                title={allExpanded ? 'Collapse all' : 'Expand all'}
              >
                {allExpanded ? (
                  <FoldVertical className="w-5 h-5 sm:hidden" />
                ) : (
                  <UnfoldVertical className="w-5 h-5 sm:hidden" />
                )}
                <span className="hidden sm:inline">{allExpanded ? 'Collapse' : 'Expand'}</span>
              </button>
              <button
                onClick={resetProgress}
                className="flex items-center justify-center p-2.5 rounded-lg text-muted-foreground hover:text-foreground bg-card border border-border transition-colors"
                title="Reset all progress"
                aria-label="Reset all progress"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Filter Options */}
          {showFilters && (
            <div className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-border flex flex-wrap items-center gap-3">
              {/* Difficulty Filter */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 w-full sm:w-auto">
                <span className="text-xs sm:text-sm text-muted-foreground font-medium uppercase tracking-wider w-full sm:w-auto">Difficulty:</span>
                {(['All', 'Easy', 'Medium', 'Hard'] as DifficultyFilter[]).map(d => (
                  <button
                    key={d}
                    onClick={() => setDifficultyFilter(d)}
                    className={`
                      px-3 sm:px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all duration-200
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

              <span className="text-xs sm:text-sm text-muted-foreground w-full sm:w-auto sm:ml-auto">
                Showing {filteredCount} of {totalProblems} problems
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Info Banner */}
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-8 pt-6 sm:pt-8">
        <div className={`rounded-xl p-4 sm:p-5 border text-sm sm:text-base leading-relaxed ${weekMeta.bannerStyle}`}>
          <p className="font-medium">{weekMeta.banner}</p>
        </div>
      </div>

      {/* Problem Categories */}
      <main className="max-w-6xl w-full mx-auto px-4 sm:px-8 pt-6 sm:pt-8 pb-24">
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
                    className="w-full flex items-center justify-between gap-3 p-4 sm:p-5 bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                      <span
                        className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: cat.color, boxShadow: `0 0 8px ${cat.color}44` }}
                      />
                      <span className="text-xs sm:text-base font-bold uppercase tracking-wide sm:tracking-wider text-foreground leading-snug break-words">
                        {cat.category}
                      </span>
                      <span className="text-[11px] sm:text-sm text-muted-foreground font-mono whitespace-nowrap flex-shrink-0">
                        {solvedInCat}/{cat.problems.length}<span className="hidden sm:inline"> done</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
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
                    <div className="p-3 sm:p-4 space-y-2.5 sm:space-y-3 bg-background">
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
      <footer className="fixed bottom-0 left-0 right-0 z-40 border-t border-border py-3 sm:py-4 bg-background/95 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 text-center">
          <p className="text-xs sm:text-sm text-muted-foreground">
            <span className="sm:hidden">Intervue — 3-Week Interview Prep</span>
            <span className="hidden sm:inline">Intervue — 3-Week Backend &amp; DSA Interview Prep</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
