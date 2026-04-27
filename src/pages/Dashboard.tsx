import { Link } from "react-router-dom";
import { useBookmarks } from "@/hooks/useBookmarks";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BarChart3, GraduationCap, School, BookmarkCheck, Trash2, ArrowRight } from "lucide-react";

export default function Dashboard() {
  const { bookmarks, removeBookmark } = useBookmarks();
  const savedColleges = bookmarks.filter((b) => b.type === "college");
  const savedBranches = bookmarks.filter((b) => b.type === "branch");

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="mt-1 text-muted-foreground">Welcome back! Here's your EduPath summary.</p>
      </div>

      {/* Quick Actions */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <Link to="/predictor" className="group rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:shadow-card-hover hover:-translate-y-1">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl gradient-primary">
            <BarChart3 className="h-5 w-5 text-primary-foreground" />
          </div>
          <h3 className="font-semibold text-card-foreground">Predict College</h3>
          <p className="mt-1 text-xs text-muted-foreground">Enter rank to get suggestions</p>
        </Link>
        <Link to="/branches" className="group rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:shadow-card-hover hover:-translate-y-1">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl gradient-accent">
            <GraduationCap className="h-5 w-5 text-primary-foreground" />
          </div>
          <h3 className="font-semibold text-card-foreground">Explore Branches</h3>
          <p className="mt-1 text-xs text-muted-foreground">Skills, salary & career paths</p>
        </Link>
        <Link to="/colleges" className="group rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:shadow-card-hover hover:-translate-y-1">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl gradient-warm">
            <School className="h-5 w-5 text-primary-foreground" />
          </div>
          <h3 className="font-semibold text-card-foreground">Explore Colleges</h3>
          <p className="mt-1 text-xs text-muted-foreground">Placements, fees & rankings</p>
        </Link>
      </div>

      {/* Bookmarks */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
          <div className="mb-4 flex items-center gap-2">
            <BookmarkCheck className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">Saved Colleges ({savedColleges.length})</h2>
          </div>
          {savedColleges.length === 0 ? (
            <p className="text-sm text-muted-foreground">No colleges saved yet. Use the predictor or college explorer to save colleges.</p>
          ) : (
            <div className="space-y-2">
              {savedColleges.map((b) => (
                <div key={b.id} className="flex items-center justify-between rounded-lg bg-secondary p-3">
                  <div>
                    <p className="text-sm font-medium">{b.name}</p>
                    {b.detail && <Badge variant="outline" className="mt-1 text-xs">{b.detail}</Badge>}
                  </div>
                  <button onClick={() => removeBookmark(b.id)} className="text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
          <div className="mb-4 flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-accent" />
            <h2 className="text-lg font-semibold">Saved Branches ({savedBranches.length})</h2>
          </div>
          {savedBranches.length === 0 ? (
            <p className="text-sm text-muted-foreground">No branches saved yet. Explore branches to save your favorites.</p>
          ) : (
            <div className="space-y-2">
              {savedBranches.map((b) => (
                <div key={b.id} className="flex items-center justify-between rounded-lg bg-secondary p-3">
                  <p className="text-sm font-medium">{b.name}</p>
                  <button onClick={() => removeBookmark(b.id)} className="text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
