import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useNovel } from '@/context/NovelContext';
import RichTextEditor from '@/components/RichTextEditor';
import { ArrowLeft, Plus, Trash2, Pencil, X } from 'lucide-react';
import { format } from 'date-fns';

const AdminMovieDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { movies, addChapter, updateChapter, deleteChapter, isAdmin } = useNovel();

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [nextChapterDate, setNextChapterDate] = useState('');

  if (!isAdmin) { navigate('/admin', { replace: true }); return null; }

  const movie = movies.find(m => m.id === id);
  if (!movie) return <div className="flex min-h-screen items-center justify-center"><p className="text-muted-foreground">Novel not found.</p></div>;

  const resetForm = () => {
    setTitle('');
    setContent('');
    setNextChapterDate('');
    setShowForm(false);
    setEditId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    const data = {
      title: title.trim(),
      content,
      nextChapterDate: nextChapterDate || undefined,
    };
    if (editId) {
      updateChapter(movie.id, editId, data);
    } else {
      addChapter(movie.id, data);
    }
    resetForm();
  };

  const startEdit = (ch: typeof movie.chapters[0]) => {
    setEditId(ch.id);
    setTitle(ch.title);
    setContent(ch.content);
    setNextChapterDate(ch.nextChapterDate || '');
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="flex items-center gap-3 px-4 py-4">
          <button onClick={() => navigate('/admin/dashboard')} className="rounded-lg p-1.5 transition-colors hover:bg-secondary active:scale-95">
            <ArrowLeft size={20} />
          </button>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-bold font-heading">{movie.name}</h1>
            <p className="text-xs text-muted-foreground">{movie.chapters.length} chapters</p>
          </div>
        </div>
      </header>

      <main className="px-4 py-4 space-y-3 pb-24">
        {movie.chapters.map((ch, i) => (
          <div
            key={ch.id}
            className="animate-fade-in rounded-xl border border-border bg-card p-4 shadow-card"
            style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'both' }}
          >
            <div className="flex items-start justify-between">
              <div className="min-w-0 flex-1">
                <p className="font-semibold truncate">{ch.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{format(new Date(ch.releasedDate), 'MMM dd, yyyy')}</p>
                {ch.ratings.length > 0 && (
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Avg rating: {(ch.ratings.reduce((a, b) => a + b, 0) / ch.ratings.length).toFixed(1)} ★ ({ch.ratings.length} reviews)
                  </p>
                )}
              </div>
              <div className="flex gap-1">
                <button onClick={() => startEdit(ch)} className="rounded-lg p-1.5 transition-colors hover:bg-secondary">
                  <Pencil size={14} />
                </button>
                <button
                  onClick={() => { if (confirm('Delete this chapter?')) deleteChapter(movie.id, ch.id); }}
                  className="rounded-lg p-1.5 text-destructive transition-colors hover:bg-destructive/10"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {showForm ? (
          <form onSubmit={handleSubmit} className="animate-scale-in rounded-xl border border-border bg-card p-4 shadow-card space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-sm">{editId ? 'Edit Chapter' : 'New Chapter'}</h3>
              <button type="button" onClick={resetForm} className="rounded-lg p-1 hover:bg-secondary"><X size={16} /></button>
            </div>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Chapter Title"
              className="w-full rounded-lg border border-border bg-secondary px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
              autoFocus
            />
            <RichTextEditor value={content} onChange={setContent} />
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Next chapter date (optional)</label>
              <input
                type="date"
                value={nextChapterDate}
                onChange={e => setNextChapterDate(e.target.value)}
                className="rounded-lg border border-border bg-secondary px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <button type="submit" className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90">
              {editId ? 'Update Chapter' : 'Add Chapter'}
            </button>
          </form>
        ) : (
          <button
            onClick={() => setShowForm(true)}
            className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-6 text-sm font-medium text-muted-foreground transition-all hover:border-foreground hover:text-foreground"
          >
            <Plus size={18} /> Add Chapter
          </button>
        )}
      </main>
    </div>
  );
};

export default AdminMovieDetail;
