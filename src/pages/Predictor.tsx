import { useState } from "react";
import { BarChart3, School, TrendingUp, Bookmark, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { predictColleges, type PredictionInput, type PredictionResult, branchDetails } from "@/data/colleges";
import { useBookmarks } from "@/hooks/useBookmarks";
import { Link } from "react-router-dom";

const branchOptions = branchDetails.map((b) => ({ code: b.code, name: b.name }));

export default function Predictor() {
  const [rank, setRank] = useState("");
  const [category, setCategory] = useState<PredictionInput["category"]>("OC");
  const [gender, setGender] = useState<PredictionInput["gender"]>("male");
  const [interests, setInterests] = useState<string[]>([]);
  const [results, setResults] = useState<PredictionResult[] | null>(null);
  const { addBookmark, removeBookmark, isBookmarked } = useBookmarks();

  const handlePredict = () => {
    if (!rank) return;
    const input: PredictionInput = {
      rank: parseInt(rank),
      category,
      gender,
      interests,
    };
    setResults(predictColleges(input));
  };

  const toggleInterest = (code: string) => {
    setInterests((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const confidenceColor = (c: string) => {
    switch (c) {
      case "High": return "bg-success text-success-foreground";
      case "Medium": return "bg-warning text-warning-foreground";
      case "Safe": return "bg-primary text-primary-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const tierBadge = (tier: string) => {
    switch (tier) {
      case "top": return "bg-success/10 text-success border-success/20";
      case "mid": return "bg-info/10 text-info border-info/20";
      case "lower": return "bg-muted text-muted-foreground border-border";
      default: return "";
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl gradient-primary">
          <BarChart3 className="h-7 w-7 text-primary-foreground" />
        </div>
        <h1 className="text-3xl font-bold md:text-4xl">College Predictor</h1>
        <p className="mt-2 text-muted-foreground">
          Enter your TS EAMCET rank to get personalized college suggestions
        </p>
      </div>

      {/* Input Form */}
      <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-card p-6 shadow-card">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="rank">TS EAMCET Rank *</Label>
            <Input
              id="rank"
              type="number"
              placeholder="e.g., 12000"
              value={rank}
              onChange={(e) => setRank(e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <Label>Category</Label>
            <Select value={category} onValueChange={(v) => setCategory(v as PredictionInput["category"])}>
              <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="OC">OC (General)</SelectItem>
                <SelectItem value="BC">BC</SelectItem>
                <SelectItem value="SC">SC</SelectItem>
                <SelectItem value="ST">ST</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Gender</Label>
            <Select value={gender} onValueChange={(v) => setGender(v as PredictionInput["gender"])}>
              <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Interest tags */}
        <div className="mt-4">
          <Label>Branch Interests (optional)</Label>
          <div className="mt-2 flex flex-wrap gap-2">
            {branchOptions.map((b) => (
              <button
                key={b.code}
                onClick={() => toggleInterest(b.code)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                  interests.includes(b.code)
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-secondary text-muted-foreground hover:border-primary/50"
                }`}
              >
                {b.code}
              </button>
            ))}
          </div>
        </div>

        <Button onClick={handlePredict} className="mt-6 w-full gradient-primary text-primary-foreground" size="lg">
          <Sparkles className="mr-2 h-4 w-4" /> Predict My Colleges
        </Button>
      </div>

      {/* Results */}
      {results !== null && (
        <div className="mx-auto mt-10 max-w-4xl">
          <h2 className="mb-1 text-xl font-bold">
            {results.length > 0 ? `${results.length} Colleges Found` : "No matches found"}
          </h2>
          <p className="mb-6 text-sm text-muted-foreground">
            {results.length > 0
              ? `Based on Rank ${parseInt(rank).toLocaleString()} | ${category} Category`
              : "Try adjusting your rank or removing branch filters."}
          </p>

          <div className="grid gap-4">
            {results.map((r, i) => {
              const bId = `${r.college.id}-${r.branch.code}`;
              return (
                <div
                  key={i}
                  className="group rounded-xl border border-border bg-card p-5 shadow-card transition-all hover:shadow-card-hover animate-fade-up"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex-1">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <Badge className={confidenceColor(r.confidence)} variant="secondary">
                          {r.confidence} Chance
                        </Badge>
                        <Badge variant="outline" className={tierBadge(r.college.tier)}>
                          {r.college.tier === "top" ? "⭐ Top Tier" : r.college.tier === "mid" ? "Mid Tier" : "Lower Tier"}
                        </Badge>
                      </div>
                      <h3 className="text-lg font-semibold text-card-foreground">
                        {r.college.shortName}
                      </h3>
                      <p className="text-sm text-muted-foreground">{r.college.name}</p>
                      <div className="mt-2 flex items-center gap-2 text-sm text-primary font-medium">
                        <School className="h-4 w-4" /> {r.branch.name}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1 text-right text-sm">
                      <div className="text-muted-foreground">Cutoff: <span className="font-medium text-foreground">{r.cutoffRange}</span></div>
                      <div className="text-muted-foreground">Placement: <span className="font-medium text-foreground">{r.college.placementPercent}%</span></div>
                      <div className="text-muted-foreground">Rating: <span className="font-medium text-foreground">{r.college.rating}/5</span></div>
                      <div className="mt-2 flex gap-2">
                        <button
                          onClick={() =>
                            isBookmarked(bId)
                              ? removeBookmark(bId)
                              : addBookmark({ id: bId, type: "college", name: r.college.shortName, detail: r.branch.code })
                          }
                          className={`rounded-lg p-1.5 transition-colors ${
                            isBookmarked(bId) ? "text-warning" : "text-muted-foreground hover:text-warning"
                          }`}
                        >
                          <Bookmark className={`h-4 w-4 ${isBookmarked(bId) ? "fill-current" : ""}`} />
                        </button>
                        <Link to={`/colleges`}>
                          <Button variant="ghost" size="sm" className="text-xs">
                            Details <ArrowRight className="ml-1 h-3 w-3" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
