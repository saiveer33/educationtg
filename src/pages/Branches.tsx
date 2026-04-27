import { useState } from "react";
import { branchDetails } from "@/data/colleges";
import { Badge } from "@/components/ui/badge";
import { Bookmark, TrendingUp, Briefcase, BookOpen, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { useBookmarks } from "@/hooks/useBookmarks";

export default function Branches() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const { addBookmark, removeBookmark, isBookmarked } = useBookmarks();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold md:text-4xl">Branch Explorer</h1>
        <p className="mt-2 text-muted-foreground">
          Explore B.Tech branches — scope, salary, skills & future trends
        </p>
      </div>

      <div className="mx-auto max-w-4xl space-y-4">
        {branchDetails.map((b) => {
          const isOpen = expanded === b.code;
          const bId = `branch-${b.code}`;
          return (
            <div
              key={b.code}
              className="rounded-2xl border border-border bg-card shadow-card transition-all hover:shadow-card-hover"
            >
              <button
                onClick={() => setExpanded(isOpen ? null : b.code)}
                className="flex w-full items-center justify-between p-5 text-left"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{b.icon}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-card-foreground">{b.name}</h3>
                    <div className="mt-1 flex flex-wrap gap-2">
                      <Badge variant="outline" className="text-xs">Scope: {b.scope}</Badge>
                      <Badge variant="outline" className="text-xs">Salary: {b.avgSalary}</Badge>
                      <Badge variant="outline" className="text-xs">Difficulty: {b.difficulty}</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      isBookmarked(bId)
                        ? removeBookmark(bId)
                        : addBookmark({ id: bId, type: "branch", name: b.name });
                    }}
                    className={`rounded-lg p-1.5 transition-colors ${
                      isBookmarked(bId) ? "text-warning" : "text-muted-foreground hover:text-warning"
                    }`}
                  >
                    <Bookmark className={`h-4 w-4 ${isBookmarked(bId) ? "fill-current" : ""}`} />
                  </button>
                  {isOpen ? <ChevronUp className="h-5 w-5 text-muted-foreground" /> : <ChevronDown className="h-5 w-5 text-muted-foreground" />}
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-border px-5 pb-5 pt-4 animate-fade-up">
                  <p className="mb-4 text-sm text-muted-foreground">{b.futureScope}</p>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
                        <BookOpen className="h-4 w-4 text-primary" /> Key Skills
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {b.skills.map((s) => (
                          <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
                        <Briefcase className="h-4 w-4 text-primary" /> Career Paths
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {b.careers.map((c) => (
                          <Badge key={c} variant="secondary" className="text-xs">{c}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
                        <TrendingUp className="h-4 w-4 text-primary" /> Industry Trends
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {b.trends.map((t) => (
                          <Badge key={t} variant="outline" className="text-xs">{t}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
                        🎓 Higher Studies
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {b.higherStudies.map((h) => (
                          <Badge key={h} variant="outline" className="text-xs">{h}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <h4 className="mb-2 text-sm font-semibold">🛠 Tools & Technologies</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {b.tools.map((t) => (
                        <span key={t} className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
