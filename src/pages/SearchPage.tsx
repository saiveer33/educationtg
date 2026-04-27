import { useState } from "react";
import { colleges, branchDetails } from "@/data/colleges";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, School, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const matchedColleges = query.length >= 2
    ? colleges.filter((c) =>
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.shortName.toLowerCase().includes(query.toLowerCase()) ||
        c.location.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const matchedBranches = query.length >= 2
    ? branchDetails.filter((b) =>
        b.name.toLowerCase().includes(query.toLowerCase()) ||
        b.code.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold">Search</h1>
        <p className="mt-2 text-muted-foreground">Find colleges and branches instantly</p>
      </div>

      <div className="mx-auto max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search colleges, branches..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10 text-base h-12"
            autoFocus
          />
        </div>

        {query.length >= 2 && (
          <div className="mt-6 space-y-6">
            {matchedColleges.length > 0 && (
              <div>
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                  <School className="h-4 w-4" /> Colleges ({matchedColleges.length})
                </h3>
                <div className="space-y-2">
                  {matchedColleges.map((c) => (
                    <Link key={c.id} to="/colleges" className="block rounded-xl border border-border bg-card p-4 transition-all hover:shadow-card-hover">
                      <p className="font-medium text-card-foreground">{c.shortName}</p>
                      <p className="text-xs text-muted-foreground">{c.location} • {c.fees}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {matchedBranches.length > 0 && (
              <div>
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                  <GraduationCap className="h-4 w-4" /> Branches ({matchedBranches.length})
                </h3>
                <div className="space-y-2">
                  {matchedBranches.map((b) => (
                    <Link key={b.code} to="/branches" className="block rounded-xl border border-border bg-card p-4 transition-all hover:shadow-card-hover">
                      <p className="font-medium text-card-foreground">{b.icon} {b.name}</p>
                      <p className="text-xs text-muted-foreground">Scope: {b.scope} • Salary: {b.avgSalary}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {matchedColleges.length === 0 && matchedBranches.length === 0 && (
              <p className="text-center text-sm text-muted-foreground">No results found for "{query}"</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
