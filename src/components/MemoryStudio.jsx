import React, { useState } from 'react';
import { Sparkles, Plus, Trash2 } from 'lucide-react';

const MEMORY_TYPES = [
  'Original Song',
  'AI Image Prompt',
  'Travel Poster',
  'Personal Story',
  'Inspirational Quote',
  'Monthly Memory Album'
];

export default function MemoryStudio({ memories, onUpdateMemories }) {
  const [filter, setFilter] = useState('All');
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Original Song');
  const [month, setMonth] = useState('January 2027');
  const [content, setContent] = useState('');

  const handleCreate = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onUpdateMemories([{ id: `mem-${Date.now()}`, type, title, month, content }, ...memories]);
    setTitle('');
    setContent('');
  };

  const handleDelete = (id) => {
    onUpdateMemories(memories.filter(m => m.id !== id));
  };

  const filtered = filter === 'All' ? memories : memories.filter(m => m.type === filter);

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <span className="badge badge-gold" style={{ marginBottom: 8 }}>MEMORY STUDIO • CREATIVE ARCHIVE</span>
        <h2 style={{ fontSize: '2.2rem' }}>Memory Studio</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Transform your virtual journeys and cinema reflections into original songs, AI image prompts, travel posters, stories, and quotes.
        </p>
      </div>

      <form onSubmit={handleCreate} className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: '1.25rem', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Sparkles size={18} color="var(--accent-gold)" /> Create New Memory Artifact
        </h3>
        <div className="grid-3" style={{ marginBottom: 12 }}>
          <div>
            <label className="form-label">Title</label>
            <input className="input" placeholder="e.g. Midnight in Montreal" value={title} onChange={e => setTitle(e.target.value)} required />
          </div>
          <div>
            <label className="form-label">Creation Type</label>
            <select className="select" value={type} onChange={e => setType(e.target.value)}>
              {MEMORY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="form-label">Month / Chapter</label>
            <input className="input" value={month} onChange={e => setMonth(e.target.value)} />
          </div>
        </div>
        <div style={{ marginBottom: 12 }}>
          <label className="form-label">Content / Lyrics / Prompt</label>
          <textarea className="textarea" placeholder="Write your lyrics, story, quote, or AI image prompt..." value={content} onChange={e => setContent(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-primary btn-sm">
          <Plus size={15} /> Save to Memory Studio
        </button>
      </form>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        {['All', ...MEMORY_TYPES].map(t => (
          <button key={t} className={`btn btn-sm ${filter === t ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFilter(t)}>
            {t}
          </button>
        ))}
      </div>

      <div className="grid-3">
        {filtered.map(mem => (
          <div key={mem.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span className="badge badge-gold">{mem.type}</span>
                <button className="btn btn-ghost btn-sm" onClick={() => handleDelete(mem.id)} title="Delete memory">
                  <Trash2 size={14} />
                </button>
              </div>
              <h4 style={{ fontSize: '1.25rem', marginBottom: 4 }}>{mem.title}</h4>
              <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 10 }}>{mem.month}</div>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', whiteSpace: 'pre-line' }}>{mem.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
