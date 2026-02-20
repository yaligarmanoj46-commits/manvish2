import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNovel } from '@/context/NovelContext';
import { Plus, Trash2, LogOut, BookOpen, Star, Loader2 } from 'lucide-react';

const AdminPanel = () => {
  const { movies, addMovie, deleteMovie, isAdmin, user, logout, loading: moviesLoading } = useNovel();
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [writer, setWriter] = useState('');
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState('');
  const [creating, setCreating] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  if (!user || !isAdmin) {
    navigate('/admin', { replace: true });
    return null;
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setCoverPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !writer.trim()) return;
    setCreating(true);
    await addMovie({ name: name.trim(), writer: writer.trim(), coverFile: coverFile || undefined });
    setName('');
    setWriter('');
    setCoverFile(null);
    setCoverPreview('');
    setShowForm(false);
    setCreating(false);
  };

  const allRatings = movies.flatMap(m => m.chapters.flatMap(c => c.ratings.map(r => ({
    movie: m.name,
    chapter: c.title,
    rating: r,
  }))));

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="flex items-center justify-between px-4 py-4">
          <h1 className="text-lg font-bold font-heading">Admin Panel</h1>
          <button
            onClick={() => { logout(); navigate('/'); }}
            className="rounded-lg p-2 transition-colors hover:bg-secondary"
          >
            <LogOut size={18} />
          </button>
        </div>
      </header>

      <main className="px-4 py-4 space-y-4 pb-24">
        {moviesLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-muted-foreground" size={24} />
          </div>
        ) : (
          <>
            {allRatings.length > 0 && (
              <div className="rounded-xl border border-border bg-card p-4 shadow-card animate-fade-in">
                <h3 className="text-sm font-semibold flex items-center gap-2 mb-3">
                  <Star size={14} /> Recent Reviews
                </h3>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {allRatings.slice(-10).reverse().map((r, i) => (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <span className="truncate text-muted-foreground">{r.movie} — {r.chapter}</span>
                      <span className="font-medium">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {movies.map((movie, i) => (
              <div
                key={movie.id}
                className="animate-fade-in rounded-xl border border-border bg-card shadow-card overflow-hidden"
                style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'both' }}
              >
                <button
                  onClick={() => navigate(`/admin/movie/${movie.id}`)}
                  className="flex w-full items-center gap-3 p-4 text-left transition-colors hover:bg-secondary"
                >
                  {movie.coverPhoto ? (
                    <img src={movie.coverPhoto} alt="" className="h-12 w-12 rounded-lg object-cover" />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                      <BookOpen size={18} className="text-muted-foreground" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold truncate">{movie.name}</p>
                    <p className="text-xs text-muted-foreground">{movie.chapters.length} chapters · {movie.writer}</p>
                  </div>
                </button>
                <div className="border-t border-border px-4 py-2 flex justify-end">
                  <button
                    onClick={() => { if (confirm('Delete this novel?')) deleteMovie(movie.id); }}
                    className="rounded-lg p-1.5 text-destructive transition-colors hover:bg-destructive/10"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}

            {showForm ? (
              <form onSubmit={handleCreate} className="animate-scale-in rounded-xl border border-border bg-card p-4 shadow-card space-y-3">
                <h3 className="font-semibold text-sm">New Novel</h3>
                <input
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Novel Name"
                  className="w-full rounded-lg border border-border bg-secondary px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
                  autoFocus
                />
                <input
                  value={writer}
                  onChange={e => setWriter(e.target.value)}
                  placeholder="Writer Name"
                  className="w-full rounded-lg border border-border bg-secondary px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
                <div>
                  <label className="text-xs text-muted-foreground block mb-1">Cover Photo</label>
                  <input ref={fileRef} type="file" accept="image/*" onChange={handleFileChange} className="text-xs" />
                  {coverPreview && <img src={coverPreview} alt="Preview" className="mt-2 h-24 w-24 rounded-lg object-cover" />}
                </div>
                <div className="flex gap-2">
                  <button type="submit" disabled={creating} className="flex-1 rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 disabled:opacity-50">
                    {creating ? 'Creating...' : 'Create'}
                  </button>
                  <button type="button" onClick={() => setShowForm(false)} className="rounded-lg border border-border px-4 py-2.5 text-sm transition-colors hover:bg-secondary">
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <button
                onClick={() => setShowForm(true)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-6 text-sm font-medium text-muted-foreground transition-all hover:border-foreground hover:text-foreground"
              >
                <Plus size={18} /> Add Novel
              </button>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default AdminPanel;
