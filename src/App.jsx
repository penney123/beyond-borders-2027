import React, { useEffect, useState } from 'react';
import {
  Film, Compass, Plus, Search, Sun, Moon, Download, Upload,
  Star, Calendar, FolderPlus, Home
} from 'lucide-react';
import { INITIAL_JOURNAL_DATA } from './data/beyondBordersData';
import { loadJournalData, saveJournalData } from './utils/storage';
import MemoryDetailModal from './components/MemoryDetailModal';
import MemoryFormModal from './components/MemoryFormModal';

export default function App() {
  const [data, setData] = useState(INITIAL_JOURNAL_DATA);
  const [loaded, setLoaded] = useState(false);
  const [view, setView] = useState('home'); // 'home' | 'cinema' | 'travel'
  const [theme, setTheme] = useState(() => localStorage.getItem('bb-theme') || 'dark');
  const [search, setSearch] = useState('');
  const [filterChapter, setFilterChapter] = useState('All');
  const [filterYear, setFilterYear] = useState('All');
  const [filterCountry, setFilterCountry] = useState('All');

  const [detailTarget, setDetailTarget] = useState(null); // { type, memory }
  const [formTarget, setFormTarget] = useState(null); // { type, memory | null }
  const [showNewChapter, setShowNewChapter] = useState(false);
  const [newChapter, setNewChapter] = useState({ type: 'cinema', name: '', month: 'February 2027' });

  useEffect(() => {
    loadJournalData(INITIAL_JOURNAL_DATA).then((saved) => {
      setData(saved);
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) saveJournalData(data);
  }, [data, loaded]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('bb-theme', theme);
  }, [theme]);

  const handleSaveMemory = (type, memory) => {
    setData(prev => {
      const key = type === 'cinema' ? 'cinemaMemories' : 'travelMemories';
      const exists = prev[key].some(m => m.id === memory.id);
      return {
        ...prev,
        [key]: exists ? prev[key].map(m => (m.id === memory.id ? memory : m)) : [memory, ...prev[key]]
      };
    });
    setFormTarget(null);
    setDetailTarget({ type, memory });
  };

  const handleDeleteMemory = (type, id) => {
    setData(prev => {
      const key = type === 'cinema' ? 'cinemaMemories' : 'travelMemories';
      return { ...prev, [key]: prev[key].filter(m => m.id !== id) };
    });
    setDetailTarget(null);
  };

  const handleAddChapter = (e) => {
    e.preventDefault();
    if (!newChapter.name.trim()) return;
    setData(prev => ({
      ...prev,
      chapters: [...prev.chapters, { id: `ch-${Date.now()}`, ...newChapter }]
    }));
    setNewChapter({ type: 'cinema', name: '', month: 'February 2027' });
    setShowNewChapter(false);
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `beyond-borders-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        setData(parsed);
        alert('Memories restored successfully!');
      } catch {
        alert('Invalid backup file.');
      }
    };
    reader.readAsText(file);
  };

  const q = search.trim().toLowerCase();
  const filteredCinema = data.cinemaMemories.filter(m => {
    const matchSearch = !q || m.title.toLowerCase().includes(q) || m.chapter.toLowerCase().includes(q);
    const matchChapter = filterChapter === 'All' || m.chapter === filterChapter;
    const matchYear = filterYear === 'All' || (m.dateWatched || '').startsWith(filterYear);
    return matchSearch && matchChapter && matchYear;
  });

  const filteredTravel = data.travelMemories.filter(m => {
    const matchSearch = !q || m.city.toLowerCase().includes(q) || m.country.toLowerCase().includes(q) || m.chapter.toLowerCase().includes(q);
    const matchChapter = filterChapter === 'All' || m.chapter === filterChapter;
    const matchYear = filterYear === 'All' || (m.dateExplored || '').startsWith(filterYear);
    const matchCountry = filterCountry === 'All' || m.country === filterCountry;
    return matchSearch && matchChapter && matchYear && matchCountry;
  });

  const countriesList = ['All', ...Array.from(new Set(data.travelMemories.map(m => m.country).filter(Boolean)))];
  const yearsList = ['All', '2026', '2027'];

  const timeline = [
    ...data.cinemaMemories.map(m => ({ id: m.id, type: 'cinema', title: m.title, sub: m.chapter, date: m.dateWatched, raw: m })),
    ...data.travelMemories.map(m => ({ id: m.id, type: 'travel', title: `${m.city}, ${m.country}`, sub: m.chapter, date: m.dateExplored, raw: m }))
  ].sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Navigation */}
      <header className="topbar" style={{ padding: '14px 28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <button onClick={() => setView('home')} style={{ textAlign: 'left' }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Beyond Borders</h1>
          </button>
          <nav style={{ display: 'flex', gap: 6 }}>
            <button className={`btn btn-sm ${view === 'home' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setView('home')}>
              <Home size={14} /> Home
            </button>
            <button className={`btn btn-sm ${view === 'cinema' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setView('cinema')}>
              <Film size={14} /> Cinema Memories
            </button>
            <button className={`btn btn-sm ${view === 'travel' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setView('travel')}>
              <Compass size={14} /> Travel Memories
            </button>
          </nav>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className="topbar-search" style={{ maxWidth: 240 }}>
            <Search size={14} color="var(--text-muted)" />
            <input placeholder="Search memories..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <button className="btn btn-secondary btn-sm" onClick={handleExportBackup} title="Export JSON Backup">
            <Download size={14} /> Backup
          </button>
          <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }} title="Restore JSON Backup">
            <Upload size={14} /> Restore
            <input type="file" accept="application/json" onChange={handleImportBackup} style={{ display: 'none' }} />
          </label>
          <button className="btn btn-ghost btn-sm" onClick={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}>
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </header>

      <main className="page-container" style={{ flex: 1 }}>
        {/* HOME PAGE */}
        {view === 'home' && (
          <div>
            <section className="hero-banner" style={{ minHeight: 300 }}>
              <img src="/images/hero-queenstown.jpg" alt="Beyond Borders" />
              <div className="hero-overlay" />
              <div className="hero-content">
                <span className="badge badge-gold">PERSONAL MEMORY JOURNAL</span>
                <h2>Beyond Borders</h2>
                <p style={{ color: '#d1d5db', maxWidth: 580, marginBottom: 18 }}>
                  A quiet, private sanctuary to save, organize, and revisit your favourite cinema eras and travel journeys for years to come.
                </p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <button className="btn btn-primary" onClick={() => setFormTarget({ type: 'cinema', memory: null })}>
                    <Plus size={16} /> Add Cinema Memory
                  </button>
                  <button className="btn btn-secondary" onClick={() => setFormTarget({ type: 'travel', memory: null })}>
                    <Plus size={16} /> Add Travel Memory
                  </button>
                </div>
              </div>
            </section>

            {/* Total Completed Journeys */}
            <div className="grid-3" style={{ marginBottom: 28 }}>
              <div className="card">
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>TOTAL COMPLETED JOURNEYS</div>
                <div className="font-serif" style={{ fontSize: '2.4rem', fontWeight: 700, color: 'var(--accent-gold)' }}>
                  {data.cinemaMemories.length + data.travelMemories.length}
                </div>
              </div>
              <div className="card">
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>CINEMA MEMORIES</div>
                <div className="font-serif" style={{ fontSize: '2.4rem', fontWeight: 700 }}>{data.cinemaMemories.length}</div>
              </div>
              <div className="card">
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>TRAVEL MEMORIES</div>
                <div className="font-serif" style={{ fontSize: '2.4rem', fontWeight: 700 }}>{data.travelMemories.length}</div>
              </div>
            </div>

            {/* Two Beautiful Sections: Cinema Memories & Travel Memories */}
            <div className="grid-2" style={{ marginBottom: 28 }}>
              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <h3 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Film size={18} color="var(--accent-gold)" /> Cinema Memories
                  </h3>
                  <button className="btn btn-ghost btn-sm" onClick={() => setView('cinema')}>View All</button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {filteredCinema.slice(0, 3).map(m => (
                    <div
                      key={m.id}
                      onClick={() => setDetailTarget({ type: 'cinema', memory: m })}
                      style={{ display: 'flex', gap: 14, alignItems: 'center', background: 'var(--bg-secondary)', padding: 10, borderRadius: 10, cursor: 'pointer' }}
                    >
                      <img src={m.posterImage || '/images/cinema-era.jpg'} alt={m.title} style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 8 }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600 }}>{m.title}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{m.chapter}</div>
                        <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--accent-gold)' }}>★ {m.rating}/10 • {m.dateWatched}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <h3 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Compass size={18} color="var(--accent-sage)" /> Travel Memories
                  </h3>
                  <button className="btn btn-ghost btn-sm" onClick={() => setView('travel')}>View All</button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {filteredTravel.slice(0, 3).map(m => (
                    <div
                      key={m.id}
                      onClick={() => setDetailTarget({ type: 'travel', memory: m })}
                      style={{ display: 'flex', gap: 14, alignItems: 'center', background: 'var(--bg-secondary)', padding: 10, borderRadius: 10, cursor: 'pointer' }}
                    >
                      <img src={m.coverImage || '/images/hero-queenstown.jpg'} alt={m.city} style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 8 }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600 }}>{m.city}, {m.country}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{m.chapter}</div>
                        <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--accent-sage)' }}>{m.dateExplored}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="card">
              <h3 style={{ fontSize: '1.4rem', marginBottom: 16 }}>Memory Timeline</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {timeline.map(item => (
                  <div
                    key={item.id}
                    onClick={() => setDetailTarget({ type: item.type, memory: item.raw })}
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: 'var(--bg-secondary)', borderRadius: 8, cursor: 'pointer' }}
                  >
                    <div>
                      <span className={`badge ${item.type === 'cinema' ? 'badge-gold' : 'badge-sage'}`} style={{ marginRight: 10 }}>
                        {item.type === 'cinema' ? 'Cinema' : 'Travel'}
                      </span>
                      <strong>{item.title}</strong>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginLeft: 10 }}>{item.sub}</span>
                    </div>
                    <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CINEMA & TRAVEL LIST VIEWS */}
        {(view === 'cinema' || view === 'travel') && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 14, marginBottom: 20 }}>
              <div>
                <h2 style={{ fontSize: '2.2rem' }}>{view === 'cinema' ? 'Cinema Memories' : 'Travel Memories'}</h2>
                <p style={{ color: 'var(--text-secondary)' }}>
                  {view === 'cinema' ? 'Movies & TV series organized into monthly eras and chapters.' : 'Destinations organized by country, city, and chapter.'}
                </p>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-secondary btn-sm" onClick={() => setShowNewChapter(!showNewChapter)}>
                  <FolderPlus size={14} /> New Chapter / Era
                </button>
                <button className="btn btn-primary btn-sm" onClick={() => setFormTarget({ type: view, memory: null })}>
                  <Plus size={14} /> Add {view === 'cinema' ? 'Cinema' : 'Travel'} Memory
                </button>
              </div>
            </div>

            {showNewChapter && (
              <form onSubmit={handleAddChapter} className="card" style={{ marginBottom: 20 }}>
                <div className="grid-3" style={{ gap: 10, alignItems: 'end' }}>
                  <div>
                    <label className="form-label">Type</label>
                    <select className="select" value={newChapter.type} onChange={e => setNewChapter({ ...newChapter, type: e.target.value })}>
                      <option value="cinema">Cinema Era</option>
                      <option value="travel">Travel Chapter</option>
                    </select>
                  </div>
                  <div>
                    <label className="form-label">Chapter / Era Name</label>
                    <input className="input" placeholder="e.g. Cinema Chapter 02: Sci-Fi Dreams" value={newChapter.name} onChange={e => setNewChapter({ ...newChapter, name: e.target.value })} required />
                  </div>
                  <button type="submit" className="btn btn-primary btn-sm">Create Chapter</button>
                </div>
              </form>
            )}

            {/* Filters */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 }}>
              <select className="select" style={{ width: 'auto' }} value={filterChapter} onChange={e => setFilterChapter(e.target.value)}>
                <option value="All">All Chapters / Eras</option>
                {data.chapters.filter(c => c.type === view).map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
              <select className="select" style={{ width: 'auto' }} value={filterYear} onChange={e => setFilterYear(e.target.value)}>
                {yearsList.map(y => <option key={y} value={y}>{y === 'All' ? 'All Years' : y}</option>)}
              </select>
              {view === 'travel' && (
                <select className="select" style={{ width: 'auto' }} value={filterCountry} onChange={e => setFilterCountry(e.target.value)}>
                  {countriesList.map(c => <option key={c} value={c}>{c === 'All' ? 'All Countries' : c}</option>)}
                </select>
              )}
            </div>

            <div className="grid-3">
              {(view === 'cinema' ? filteredCinema : filteredTravel).map(m => (
                <div
                  key={m.id}
                  className="card"
                  style={{ padding: 0, overflow: 'hidden', cursor: 'pointer' }}
                  onClick={() => setDetailTarget({ type: view, memory: m })}
                >
                  <img
                    src={(view === 'cinema' ? m.posterImage : m.coverImage) || (view === 'cinema' ? '/images/cinema-era.jpg' : '/images/hero-queenstown.jpg')}
                    alt={view === 'cinema' ? m.title : m.city}
                    style={{ width: '100%', height: 190, objectFit: 'cover' }}
                  />
                  <div style={{ padding: 18 }}>
                    <span className="badge badge-gold" style={{ marginBottom: 8 }}>{m.chapter}</span>
                    <h3 style={{ fontSize: '1.35rem', marginBottom: 6 }}>
                      {view === 'cinema' ? m.title : `${m.city}, ${m.country}`}
                    </h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Calendar size={12} /> {view === 'cinema' ? m.dateWatched : m.dateExplored}
                      </span>
                      {view === 'cinema' && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          <Star size={12} color="var(--accent-gold)" fill="var(--accent-gold)" /> {m.rating}/10
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {detailTarget && (
        <MemoryDetailModal
          memory={detailTarget.memory}
          type={detailTarget.type}
          onClose={() => setDetailTarget(null)}
          onEdit={(mem) => {
            setDetailTarget(null);
            setFormTarget({ type: detailTarget.type, memory: mem });
          }}
          onDelete={(id) => handleDeleteMemory(detailTarget.type, id)}
        />
      )}

      {formTarget && (
        <MemoryFormModal
          type={formTarget.type}
          initialMemory={formTarget.memory}
          chapters={data.chapters}
          onSave={(mem) => handleSaveMemory(formTarget.type, mem)}
          onClose={() => setFormTarget(null)}
        />
      )}
    </div>
  );
}
