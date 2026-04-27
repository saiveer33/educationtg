import { useBookmarks } from "@/hooks/useBookmarks";
import { Badge } from "@/components/ui/badge";
import { BookmarkCheck, Trash2 } from "lucide-react";

export default function Bookmarks() {
  const { bookmarks, removeBookmark } = useBookmarks();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl gradient-accent">
          <BookmarkCheck className="h-7 w-7 text-primary-foreground" />
        </div>
        <h1 className="text-3xl font-bold">Bookmarks</h1>
        <p className="mt-2 text-muted-foreground">Your saved colleges & branches</p>
      </div>

      <div className="mx-auto max-w-2xl">
        {bookmarks.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-card">
            <p className="text-muted-foreground">No bookmarks yet. Start exploring to save your favorites!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {bookmarks.map((b) => (
              <div key={b.id} className="flex items-center justify-between rounded-xl border border-border bg-card p-4 shadow-card">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs capitalize">{b.type}</Badge>
                    <p className="font-medium text-card-foreground">{b.name}</p>
                  </div>
                  {b.detail && <p className="mt-1 text-xs text-muted-foreground">{b.detail}</p>}
                </div>
                <button onClick={() => removeBookmark(b.id)} className="text-muted-foreground hover:text-destructive transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
