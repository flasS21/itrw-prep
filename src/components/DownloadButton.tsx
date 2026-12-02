import { Download } from 'lucide-react';
import type { ProblemSet } from '@/types';
import { getProblems, getWeekMeta } from '@/data';
import { useProgress } from '@/hooks/useProgress';

interface DownloadButtonProps {
  activeSet: ProblemSet;
}

export function DownloadButton({ activeSet }: DownloadButtonProps) {
  const { isSolved } = useProgress();

  const generateMarkdown = () => {
    const categories = getProblems(activeSet);
    const setName = getWeekMeta(activeSet).title;
    const now = new Date().toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });

    let md = `# DSA Problem Set — ${setName}\n\n`;
    md += `*Generated on ${now}*\n\n`;
    md += `---\n\n`;

    for (const cat of categories) {
      md += `## ${cat.category}\n\n`;
      for (const p of cat.problems) {
        const solved = isSolved(p.id) ? ' [x]' : ' [ ]';
        md += `### ${solved} ${p.name}\n\n`;
        md += `- **Difficulty:** ${p.difficulty}\n`;
        md += `- **Pattern:** ${p.pattern}\n`;
        if (p.estimatedTime) md += `- **Estimated Time:** ${p.estimatedTime}\n`;
        md += `- **Why:** ${p.why}\n\n`;
        md += `**Summary:** ${p.summary}\n\n`;
        md += `**Approach:**\n`;
        for (const step of p.approach) {
          md += `1. ${step}\n`;
        }
        md += `\n**Time Complexity:** ${p.timeComplexity}\n\n`;
        md += `**Space Complexity:** ${p.spaceComplexity}\n\n`;
        if (p.bruteForceCode) {
          md += '**Brute Force Java Solution:**\n```java\n';
          md += p.bruteForceCode;
          md += '\n```\n\n';
        }
        md += '**Optimal Java Solution:**\n```java\n';
        md += p.javaCode;
        md += '\n```\n\n';
        if (p.edgeCases && p.edgeCases.length > 0) {
          md += `**Edge Cases & Pitfalls:**\n`;
          for (const ec of p.edgeCases) {
            md += `- ${ec}\n`;
          }
          md += '\n';
        }
        if (p.interviewLine) {
          md += `> **Interview line:** "${p.interviewLine}"\n\n`;
        }
        md += `---\n\n`;
      }
    }

    return md;
  };

  const handleDownload = () => {
    const md = generateMarkdown();
    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dsa-problems-${activeSet}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={handleDownload}
      className="flex items-center gap-2 px-2.5 sm:px-4 py-2.5 text-sm sm:text-base font-medium rounded-lg border border-border bg-card hover:bg-muted transition-colors duration-200"
      title="Download problem set as Markdown"
      aria-label="Export problem set as Markdown"
    >
      <Download className="w-5 h-5" />
      <span className="hidden sm:inline">Export</span>
    </button>
  );
}
