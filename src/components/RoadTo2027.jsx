import React, { useState } from 'react';
import { CheckCircle2, Circle, Edit3, Film, Plus, ExternalLink, Sparkles } from 'lucide-react';

export default function RoadTo2027({ items, onUpdateItems, onOpenSlambook }) {
  const [editingId, setEditingId] = useState(null);
  const [editMovie, setEditMovie] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newStop, setNewStop] = useState({ date: 'Dec 31', destination: '', movieTitle: '', notes: '' });

  const toggleDestination = (id) => {
    onUpdateItems(items.map(it => it.id === id ? { ...it, completed: !it.completed } : it));
  };

  const toggleMovie = (id) => {
    onUpdateItems(items.map(it => it.id === id ? { ...it, movieCompleted: !it.movieCompleted } : it));
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditMovie(item.movieTitle);
    setEditNotes(item.notes);
  };

  const saveEdit = (id) => {
    onUpdateItems(items.map(it => it.id === id ? { ...it, movieTitle: editMovie, notes: editNotes } : it));
    setEditingId(null);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newStop.destination.trim()) return;
    const created = {
      id: `rt27-${Date.now()}`,
      date: newStop.date,
      destination: newStop.destination,
      countryId: 'nz',
      subtitle: 'Custom Road to 2027 Stop',
      movieTitle: newStop.movieTitle || 'TBD',
      movieYear: 2026,
      trailerUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent((newStop.movieTitle || newStop.destination) + ' trailer')}`,
      completed: false,
      movieCompleted: false,
      notes: newStop.notes
    };
    onUpdateItems([...items, created]);
    setNewStop({ date: 'Dec 31', destination: '', movieTitle: '', notes: '' });
    setShowAdd(false);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
        <div>
          <span className="badge badge-gold" style={{ marginBottom: 8 }}>SPECIAL CHAPTER • DEC 26 – DEC 31, 2026</span>
          <h2 style={{ fontSize: '2.2rem' }}>Road to 2027 — New Zealand</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 640 }}>
            A 6-day countdown across Aotearoa leading to the Queenstown Grand Finale. Add, edit, and complete your daily destinations and paired films.
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(!showAdd)}>
          <Plus size={16} /> Add Custom Stop
        </button>
      </div>

      {showAdd && (
        <form onSubmit={handleAdd} className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: 14 }}>Add Road to 2027 Stop</h3>
          <div className="grid-3" style={{ marginBottom: 12 }}>
            <div>
              <label className="form-label">Date</label>
              <input className="input" value={newStop.date} onChange={e => setNewStop({ ...newStop, date: e.target.value })} />
            </div>
            <div>
              <label className="form-label">Destination</label>
              <input className="input" placeholder="e.g. Milford Sound" value={newStop.destination} onChange={e => setNewStop({ ...newStop, destination: e.target.value })} required />
            </div>
            <div>
              <label className="form-label">Daily Movie</label>
              <input className="input" placeholder="e.g. The Piano" value={newStop.movieTitle} onChange={e => setNewStop({ ...newStop, movieTitle: e.target.value })} />
            </div>
          </div>
          <div style={{ marginBottom: 12 }}>
            <label className="form-label">Notes</label>
            <input className="input" placeholder="Exploration highlights..." value={newStop.notes} onChange={e => setNewStop({ ...newStop, notes: e.target.value })} />
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="submit" className="btn btn-primary btn-sm">Save Stop</button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowAdd(false)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="grid-2">
        {items.map((item) => (
          <div key={item.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span className="badge badge-gold">{item.date}</span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => startEdit(item)} title="Edit movie & notes">
                    <Edit3 size={14} /> Edit
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={() => onOpenSlambook(item.destination, 'New Zealand')}>
                    <Sparkles size={14} /> Slambook
                  </button>
                </div>
              </div>

              <h3 style={{ fontSize: '1.55rem', marginBottom: 4 }}>{item.destination}</h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--accent-gold)', marginBottom: 8 }}>{item.subtitle}</p>

              {editingId === item.id ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
                  <div>
                    <label className="form-label">Daily Movie</label>
                    <input className="input" value={editMovie} onChange={e => setEditMovie(e.target.value)} />
                  </div>
                  <div>
                    <label className="form-label">Notes</label>
                    <textarea className="textarea" value={editNotes} onChange={e => setEditNotes(e.target.value)} />
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-primary btn-sm" onClick={() => saveEdit(item.id)}>Save</button>
                    <button className="btn btn-ghost btn-sm" onClick={() => setEditingId(null)}>Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: 14 }}>{item.notes}</p>
                  <div style={{ background: 'var(--bg-secondary)', padding: '12px 14px', borderRadius: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Film size={16} color="var(--accent-gold)" />
                      <div>
                        <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>{item.movieTitle}</div>
                        <a href={item.trailerUrl} target="_blank" rel="noreferrer" style={{ fontSize: '0.75rem', color: 'var(--accent-sage)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          Watch Authorized Trailer <ExternalLink size={11} />
                        </a>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div style={{ display: 'flex', gap: 10, paddingTop: 10, borderTop: '1px solid var(--border-subtle)' }}>
              <button
                className={`btn btn-sm ${item.completed ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => toggleDestination(item.id)}
                style={{ flex: 1 }}
              >
                {item.completed ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                {item.completed ? 'Tour Completed' : 'Complete Tour'}
              </button>
              <button
                className={`btn btn-sm ${item.movieCompleted ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => toggleMovie(item.id)}
                style={{ flex: 1 }}
              >
                {item.movieCompleted ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                {item.movieCompleted ? 'Movie Watched' : 'Mark Movie Done'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
