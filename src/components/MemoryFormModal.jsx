import React, { useState } from 'react';
import { X, Save } from 'lucide-react';
import { CINEMA_SLAMBOOK_QUESTIONS, TRAVEL_SLAMBOOK_QUESTIONS } from '../data/beyondBordersData';
import { fileToDataUrl } from '../utils/storage';
import UniversalUploader from './UniversalUploader';

export default function MemoryFormModal({ type, initialMemory, chapters, onSave, onClose }) {
  const isCinema = type === 'cinema';
  const questions = isCinema ? CINEMA_SLAMBOOK_QUESTIONS : TRAVEL_SLAMBOOK_QUESTIONS;
  const availableChapters = chapters.filter(c => c.type === type);

  const [form, setForm] = useState(() => {
    if (initialMemory) return { ...initialMemory };
    return isCinema
      ? {
          id: `cin-${Date.now()}`,
          title: '',
          mediaType: 'Movie',
          chapter: availableChapters[0]?.name || 'Cinema Chapter 01',
          dateWatched: new Date().toISOString().slice(0, 10),
          rating: 8.5,
          posterImage: '/images/cinema-era.jpg',
          reflections: '',
          notes: '',
          slambook: ['', '', '', '', ''],
          attachments: [],
          externalLinks: []
        }
      : {
          id: `trv-${Date.now()}`,
          country: '',
          city: '',
          chapter: availableChapters[0]?.name || 'Travel Chapter 01',
          dateExplored: new Date().toISOString().slice(0, 10),
          coverImage: '/images/hero-queenstown.jpg',
          videoLink: '',
          reflections: '',
          notes: '',
          slambook: ['', '', '', '', ''],
          attachments: [],
          externalLinks: []
        };
  });

  const handleCoverUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await fileToDataUrl(file);
    setForm(prev => ({
      ...prev,
      [isCinema ? 'posterImage' : 'coverImage']: res.dataUrl
    }));
  };

  const handleSlambookChange = (idx, val) => {
    const next = [...(form.slambook || ['', '', '', '', ''])];
    next[idx] = val;
    setForm(prev => ({ ...prev, slambook: next }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 110,
        background: 'rgba(0, 0, 0, 0.78)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        overflowY: 'auto',
        padding: '28px 16px'
      }}
    >
      <form onSubmit={handleSubmit} className="card" style={{ maxWidth: 820, width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 style={{ fontSize: '1.8rem' }}>
            {initialMemory ? 'Edit' : 'Add'} {isCinema ? 'Cinema Memory' : 'Travel Memory'}
          </h2>
          <button type="button" onClick={onClose} className="btn btn-ghost btn-sm"><X size={18} /></button>
        </div>

        <div className="grid-2" style={{ marginBottom: 14 }}>
          {isCinema ? (
            <>
              <div>
                <label className="form-label">Movie or Series Name</label>
                <input className="input" required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
              </div>
              <div>
                <label className="form-label">Date Watched</label>
                <input type="date" className="input" value={form.dateWatched} onChange={e => setForm({ ...form, dateWatched: e.target.value })} />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="form-label">Country</label>
                <input className="input" required value={form.country} onChange={e => setForm({ ...form, country: e.target.value })} />
              </div>
              <div>
                <label className="form-label">City / Destination</label>
                <input className="input" required value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
              </div>
            </>
          )}
        </div>

        <div className="grid-3" style={{ marginBottom: 14 }}>
          <div>
            <label className="form-label">Chapter / Era</label>
            <select className="select" value={form.chapter} onChange={e => setForm({ ...form, chapter: e.target.value })}>
              {availableChapters.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
          </div>
          {isCinema ? (
            <div>
              <label className="form-label">Personal Rating (0–10)</label>
              <input type="number" step="0.1" min="0" max="10" className="input" value={form.rating} onChange={e => setForm({ ...form, rating: Number(e.target.value) })} />
            </div>
          ) : (
            <div>
              <label className="form-label">Date Explored</label>
              <input type="date" className="input" value={form.dateExplored} onChange={e => setForm({ ...form, dateExplored: e.target.value })} />
            </div>
          )}
          <div>
            <label className="form-label">{isCinema ? 'Poster Image' : 'Cover Photograph'}</label>
            <label className="btn btn-secondary btn-sm" style={{ width: '100%', cursor: 'pointer' }}>
              Upload Image
              <input type="file" accept="image/*" onChange={handleCoverUpload} style={{ display: 'none' }} />
            </label>
          </div>
        </div>

        {!isCinema && (
          <div style={{ marginBottom: 14 }}>
            <label className="form-label">Virtual Travel Video Link</label>
            <input className="input" placeholder="https://youtube.com/..." value={form.videoLink} onChange={e => setForm({ ...form, videoLink: e.target.value })} />
          </div>
        )}

        <div className="grid-2" style={{ marginBottom: 16 }}>
          <div>
            <label className="form-label">Personal Reflections & Life Lessons</label>
            <textarea className="textarea" value={form.reflections} onChange={e => setForm({ ...form, reflections: e.target.value })} />
          </div>
          <div>
            <label className="form-label">Additional Notes</label>
            <textarea className="textarea" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
          </div>
        </div>

        <div style={{ marginBottom: 18 }}>
          <label className="form-label">Slambook Questions & Answers</label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {questions.map((q, idx) => (
              <div key={idx}>
                <div style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', marginBottom: 4 }}>{idx + 1}. {q}</div>
                <input className="input" value={form.slambook?.[idx] || ''} onChange={e => handleSlambookChange(idx, e.target.value)} />
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <label className="form-label">Universal Memory Uploads (Audio, Video, PDF, Photos, Docs, Links)</label>
          <UniversalUploader
            attachments={form.attachments || []}
            externalLinks={form.externalLinks || []}
            onChangeAttachments={(attachments) => setForm(prev => ({ ...prev, attachments }))}
            onChangeLinks={(externalLinks) => setForm(prev => ({ ...prev, externalLinks }))}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary"><Save size={15} /> Save Memory</button>
        </div>
      </form>
    </div>
  );
}
