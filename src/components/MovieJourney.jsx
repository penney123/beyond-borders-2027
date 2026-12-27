import React, { useState } from 'react';
import { Film, Star, ExternalLink, CheckCircle2, Circle, Plus, Trophy } from 'lucide-react';

export default function MovieJourney({ movies, onUpdateMovies }) {
  const [filter, setFilter] = useState('All');
  const [showAdd, setShowAdd] = useState(false);
  const [newMovie, setNewMovie] = useState({
    title: '',
    type: 'Movie',
    chapter: 'Cinema Chapter 01: The Teen Era',
    month: 'January 2027',
    year: 2024,
    episodesTotal: 1,
    rating: 8.5,
    favouriteCharacter: '',
    favouriteMoment: '',
    lesson: ''
  });

  const toggleComplete = (id) => {
    onUpdateMovies(movies.map(m => m.id === id ? { ...m, completed: !m.completed } : m));
  };

  const updateEpisodes = (id, delta) => {
    onUpdateMovies(movies.map(m => {
      if (m.id !== id) return m;
      const next = Math.max(0, Math.min(m.episodesTotal, m.episodesWatched + delta));
      return { ...m, episodesWatched: next, completed: next === m.episodesTotal };
    }));
  };

  const updateRating = (id, rating) => {
    onUpdateMovies(movies.map(m => m.id === id ? { ...m, rating: Number(rating) } : m));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newMovie.title.trim()) return;
    onUpdateMovies([
      ...movies,
      {
        ...newMovie,
        id: `mov-${Date.now()}`,
        trailerUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(newMovie.title + ' official trailer')}`,
        episodesWatched: 0,
        completed: false,
        isGrandFinale: false
      }
    ]);
    setNewMovie({ ...newMovie, title: '', favouriteCharacter: '', favouriteMoment: '', lesson: '' });
    setShowAdd(false);
  };

  const filtered = movies.filter(m => {
    if (filter === 'Completed') return m.completed;
    if (filter === 'Grand Finale') return m.isGrandFinale;
    if (filter === 'TV Series') return m.type === 'TV Series';
    return true;
  });

  return (
    <div>
      <div className="hero-banner" style={{ minHeight: 240 }}>
        <img src="/images/cinema-era.jpg" alt="Cinema Era" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="badge badge-gold">CINEMA CHAPTER 01 • JANUARY 2027</span>
          <h2>The Teen Era</h2>
          <p style={{ color: '#d1d5db' }}>
            Curated coming-of-age films & series with episode tracking, ratings, favourite moments, and personal lessons.
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['All', 'TV Series', 'Completed', 'Grand Finale'].map(tab => (
            <button key={tab} className={`btn btn-sm ${filter === tab ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFilter(tab)}>
              {tab}
            </button>
          ))}
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => setShowAdd(!showAdd)}>
          <Plus size={15} /> Add Movie / Series
        </button>
      </div>

      {showAdd && (
        <form onSubmit={handleAdd} className="card" style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: 12 }}>Add to Cinema Library</h3>
          <div className="grid-3" style={{ marginBottom: 12 }}>
            <div>
              <label className="form-label">Title</label>
              <input className="input" value={newMovie.title} onChange={e => setNewMovie({ ...newMovie, title: e.target.value })} required />
            </div>
            <div>
              <label className="form-label">Type</label>
              <select className="select" value={newMovie.type} onChange={e => setNewMovie({ ...newMovie, type: e.target.value, episodesTotal: e.target.value === 'TV Series' ? 8 : 1 })}>
                <option value="Movie">Movie</option>
                <option value="TV Series">TV Series</option>
              </select>
            </div>
            <div>
              <label className="form-label">Episodes</label>
              <input type="number" min="1" className="input" value={newMovie.episodesTotal} onChange={e => setNewMovie({ ...newMovie, episodesTotal: Number(e.target.value) })} />
            </div>
          </div>
          <div className="grid-2" style={{ marginBottom: 12 }}>
            <div>
              <label className="form-label">Favourite Character</label>
              <input className="input" value={newMovie.favouriteCharacter} onChange={e => setNewMovie({ ...newMovie, favouriteCharacter: e.target.value })} />
            </div>
            <div>
              <label className="form-label">Personal Lesson</label>
              <input className="input" value={newMovie.lesson} onChange={e => setNewMovie({ ...newMovie, lesson: e.target.value })} />
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-sm">Save to Library</button>
        </form>
      )}

      <div className="grid-2">
        {filtered.map(movie => (
          <div key={movie.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span className="badge badge-muted">{movie.type} • {movie.year}</span>
                  {movie.isGrandFinale && <span className="badge badge-gold"><Trophy size={11} /> Grand Finale</span>}
                </div>
                <button onClick={() => toggleComplete(movie.id)} title="Toggle completion">
                  {movie.completed ? <CheckCircle2 size={20} color="var(--accent-sage)" /> : <Circle size={20} color="var(--text-muted)" />}
                </button>
              </div>

              <h3 style={{ fontSize: '1.5rem', marginBottom: 4 }}>{movie.title}</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--accent-gold)', marginBottom: 12 }}>{movie.chapter}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.84rem', marginBottom: 14 }}>
                <div><strong>Favourite Character:</strong> <span style={{ color: 'var(--text-secondary)' }}>{movie.favouriteCharacter || '—'}</span></div>
                <div><strong>Favourite Moment:</strong> <span style={{ color: 'var(--text-secondary)' }}>{movie.favouriteMoment || '—'}</span></div>
                <div><strong>Personal Lesson:</strong> <span style={{ color: 'var(--text-secondary)' }}>{movie.lesson || '—'}</span></div>
              </div>

              {movie.type === 'TV Series' && (
                <div style={{ background: 'var(--bg-secondary)', padding: '10px 12px', borderRadius: 8, marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.82rem' }}>Episodes: <strong>{movie.episodesWatched} / {movie.episodesTotal}</strong></span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => updateEpisodes(movie.id, -1)}>-</button>
                    <button className="btn btn-primary btn-sm" onClick={() => updateEpisodes(movie.id, 1)}>+</button>
                  </div>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Star size={15} color="var(--accent-gold)" fill="var(--accent-gold)" />
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="10"
                  value={movie.rating}
                  onChange={e => updateRating(movie.id, e.target.value)}
                  style={{ width: 54, background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', borderRadius: 6, padding: '3px 6px', fontSize: '0.82rem' }}
                />
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>/ 10</span>
              </div>

              <a href={movie.trailerUrl} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                <Film size={14} /> Official Trailer <ExternalLink size={12} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
