import { useState } from "react";
import { colleges, type College } from "@/data/colleges";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bookmark, MapPin, Users, IndianRupee, Star, Building2, Search, X, Play } from "lucide-react";
import { useBookmarks } from "@/hooks/useBookmarks";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function Colleges() {
  const [search, setSearch] = useState("");
  const [tierFilter, setTierFilter] = useState<string>("all");
  const [selected, setSelected] = useState<College | null>(null);
  const [compare, setCompare] = useState<College[]>([]);
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);
  const { addBookmark, removeBookmark, isBookmarked } = useBookmarks();

  const filtered = colleges.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.shortName.toLowerCase().includes(search.toLowerCase());
    const matchTier = tierFilter === "all" || c.tier === tierFilter;
    return matchSearch && matchTier;
  });

  const toggleCompare = (c: College) => {
    setCompare((prev) =>
      prev.find((x) => x.id === c.id) ? prev.filter((x) => x.id !== c.id) : prev.length < 3 ? [...prev, c] : prev
    );
  };

  const tierLabel = (t: string) => {
    switch (t) {
      case "top": return "⭐ Top";
      case "mid": return "Mid";
      case "lower": return "Budget";
      default: return t;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold md:text-4xl">College Explorer</h1>
        <p className="mt-2 text-muted-foreground">Browse Telangana engineering colleges</p>
      </div>

      {/* Filters */}
      <div className="mx-auto mb-6 flex max-w-2xl flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search colleges..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={tierFilter} onValueChange={setTierFilter}>
          <SelectTrigger className="w-full sm:w-40"><SelectValue placeholder="All Tiers" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Tiers</SelectItem>
            <SelectItem value="top">Top Tier</SelectItem>
            <SelectItem value="mid">Mid Tier</SelectItem>
            <SelectItem value="lower">Lower Tier</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Compare bar */}
      {compare.length > 0 && (
        <div className="mx-auto mb-6 max-w-4xl rounded-xl border border-primary/20 bg-primary/5 p-4">
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-primary">Compare:</span>
              {compare.map((c) => (
                <Badge key={c.id} className="bg-primary/10 text-primary">
                  {c.shortName}
                  <button onClick={() => toggleCompare(c)} className="ml-1"><X className="h-3 w-3" /></button>
                </Badge>
              ))}
            </div>
            <Button size="sm" variant="outline" onClick={() => setCompare([])}>Clear</Button>
          </div>

          {compare.length >= 2 && (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="py-2 text-left text-muted-foreground font-medium">Feature</th>
                    {compare.map((c) => <th key={c.id} className="py-2 text-left font-medium">{c.shortName}</th>)}
                  </tr>
                </thead>
                <tbody className="text-foreground">
                  <tr className="border-b border-border/50"><td className="py-2 text-muted-foreground">Fees</td>{compare.map((c) => <td key={c.id} className="py-2">{c.fees}</td>)}</tr>
                  <tr className="border-b border-border/50"><td className="py-2 text-muted-foreground">Placement %</td>{compare.map((c) => <td key={c.id} className="py-2">{c.placementPercent}%</td>)}</tr>
                  <tr className="border-b border-border/50"><td className="py-2 text-muted-foreground">Avg Package</td>{compare.map((c) => <td key={c.id} className="py-2">{c.avgPackage}</td>)}</tr>
                  <tr className="border-b border-border/50"><td className="py-2 text-muted-foreground">Highest Package</td>{compare.map((c) => <td key={c.id} className="py-2">{c.highestPackage}</td>)}</tr>
                  <tr><td className="py-2 text-muted-foreground">Rating</td>{compare.map((c) => <td key={c.id} className="py-2">{c.rating}/5</td>)}</tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* College cards */}
      <div className="mx-auto max-w-4xl grid gap-4">
        {filtered.map((c) => (
          <div
            key={c.id}
            className="rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:shadow-card-hover"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <Badge variant="outline">{tierLabel(c.tier)}</Badge>
                  {c.nirfRank && <Badge variant="secondary" className="text-xs">NIRF #{c.nirfRank}</Badge>}
                  <Badge variant="secondary" className="text-xs">{c.type}</Badge>
                </div>
                <h3 className="text-lg font-semibold text-card-foreground">{c.shortName}</h3>
                <p className="text-sm text-muted-foreground">{c.name}</p>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {c.location}</span>
                  <span className="flex items-center gap-1"><IndianRupee className="h-3 w-3" /> {c.fees}</span>
                  <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {c.placementPercent}% placed</span>
                  <span className="flex items-center gap-1"><Star className="h-3 w-3" /> {c.rating}/5</span>
                  <span className="flex items-center gap-1"><Building2 className="h-3 w-3" /> Infra: {c.infrastructure}/5</span>
                  {c.videoUrl && (
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setPlayingVideo(c.videoUrl!);
                      }}
                      className="flex items-center gap-1 text-primary hover:underline font-medium"
                    >
                      <Play className="h-3 w-3 fill-current" /> See Infrastructure
                    </button>
                  )}
                </div>

                {/* Branches */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {c.branches.map((b) => (
                    <Badge key={b.code} variant="outline" className="text-xs">
                      {b.code}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toggleCompare(c)}
                  className={compare.find((x) => x.id === c.id) ? "border-primary text-primary" : ""}
                >
                  {compare.find((x) => x.id === c.id) ? "Added" : "Compare"}
                </Button>
                <button
                  onClick={() =>
                    isBookmarked(c.id)
                      ? removeBookmark(c.id)
                      : addBookmark({ id: c.id, type: "college", name: c.shortName })
                  }
                  className={`rounded-lg p-2 transition-colors ${
                    isBookmarked(c.id) ? "text-warning" : "text-muted-foreground hover:text-warning"
                  }`}
                >
                  <Bookmark className={`h-4 w-4 ${isBookmarked(c.id) ? "fill-current" : ""}`} />
                </button>
              </div>
            </div>

            {/* Expandable details */}
            <Button
              variant="ghost"
              size="sm"
              className="mt-3 text-xs text-primary"
              onClick={() => setSelected(selected?.id === c.id ? null : c)}
            >
              {selected?.id === c.id ? "Hide Details" : "View Details"}
            </Button>

            {selected?.id === c.id && (
              <div className="mt-3 border-t border-border pt-4 animate-fade-up">
                <p className="mb-3 text-sm text-muted-foreground">{c.description}</p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h4 className="mb-2 text-sm font-semibold">Packages</h4>
                    <div className="text-sm text-muted-foreground">
                      <p>Average: <span className="font-medium text-foreground">{c.avgPackage}</span></p>
                      <p>Highest: <span className="font-medium text-foreground">{c.highestPackage}</span></p>
                    </div>
                  </div>
                  <div>
                    <h4 className="mb-2 text-sm font-semibold">Top Recruiters</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {c.recruiters.map((r) => (
                        <Badge key={r} variant="secondary" className="text-xs">{r}</Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <h4 className="mt-4 mb-2 text-sm font-semibold">Branch Cutoffs (Approx.)</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-border text-muted-foreground">
                        <th className="py-1.5 text-left font-medium">Branch</th>
                        <th className="py-1.5 text-left font-medium">OC</th>
                        <th className="py-1.5 text-left font-medium">BC</th>
                        <th className="py-1.5 text-left font-medium">SC</th>
                        <th className="py-1.5 text-left font-medium">ST</th>
                      </tr>
                    </thead>
                    <tbody>
                      {c.branches.map((b) => (
                        <tr key={b.code} className="border-b border-border/50">
                          <td className="py-1.5 font-medium">{b.code}</td>
                          <td className="py-1.5">{b.cutoffOC.toLocaleString()}</td>
                          <td className="py-1.5">{b.cutoffBC.toLocaleString()}</td>
                          <td className="py-1.5">{b.cutoffSC.toLocaleString()}</td>
                          <td className="py-1.5">{b.cutoffST.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <Dialog open={!!playingVideo} onOpenChange={(open) => !open && setPlayingVideo(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black border-none [&>button]:z-[100] [&>button]:text-white [&>button]:bg-black/50 [&>button]:hover:bg-black/80 [&>button]:rounded-full [&>button]:right-2 [&>button]:top-2">
          {playingVideo && (
            <div className="relative w-full aspect-video flex items-center justify-center">
              <video 
                src={playingVideo} 
                controls 
                autoPlay 
                className="w-full h-full object-contain"
              />
              <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
                <h3 className="text-white font-medium">College Infrastructure</h3>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
