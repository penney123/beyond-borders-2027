import React from 'react';
import { X, Download, Edit3, Trash2, ExternalLink, Star, Calendar } from 'lucide-react';
import { CINEMA_SLAMBOOK_QUESTIONS, TRAVEL_SLAMBOOK_QUESTIONS } from '../data/beyondBordersData';
import { getCategoryIcon } from './UniversalUploader';

export default function MemoryDetailModal({ memory, type, onClose, onEdit, onDelete }) {
  if (!memory) return null;

  const isCinema = type === 'cinema';
  const questions = isCinema ? CINEMA_SLAMBOOK_QUESTIONS : TRAVEL_SLAMBOOK_QUESTIONS;
  const cover = isCinema ? memory.posterImage : memory.coverImage;
  const attachments = memory.attachments || [];
  const audioFiles = attachments.filter(a => a.category === 'Audio');
  const videoFiles = attachments.filter(a => a.category === 'Video');
  const imageFiles = attachments.filter(a => a.category === 'Image');
  const pdfFiles = attachments.filter(a => a.category === 'PDF');
  const otherDocs = attachments.filter(a => ['Presentation', 'Document', 'Spreadsheet', 'Other'].includes(a.category));

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: 'rgba(0, 0, 0, 0.78)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        overflowY: 'auto',
        padding: '28px 16px'
      }}
    >
      <div className="card" style={{ maxWidth: 920, width: '100%', padding: 0, overflow: 'hidden' }}>
        {/* Hero Header */}
        <div style={{ position: 'relative', minHeight: 240, display: 'flex', alignItems: 'flex-end', padding: 28 }}>
          <img
            src={cover || (isCinema ? '/images/cinema-era.jpg' : '/images/hero-queenstown.jpg')}
            alt={isCinema ? memory.title : memory.city}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,13,16,0.2) 0%, rgba(11,13,16,0.92) 100%)' }} />
          <button
            onClick={onClose}
            style={{ position: 'absolute', top: 16, right: 16, zIndex: 3, background: 'rgba(0,0,0,0.6)', color: '#fff', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <X size={18} />
          </button>
          <div style={{ position: 'relative', zIndex: 2, color: '#f4f1ea', width: '100%' }}>
            <span className="badge badge-gold" style={{ marginBottom: 8 }}>{memory.chapter}</span>
            <h2 style={{ fontSize: '2.2rem', marginBottom: 6 }}>
              {isCinema ? memory.title : `${memory.city}, ${memory.country}`}
            </h2>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: '0.84rem', color: '#d1d5db' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Calendar size={14} /> {isCinema ? memory.dateWatched : memory.dateExplored}
              </span>
              {isCinema && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Star size={14} color="var(--accent-gold)" fill="var(--accent-gold)" /> {memory.rating} / 10
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-secondary btn-sm" onClick={() => onEdit(memory)}>
                <Edit3 size={14} /> Edit Memory
              </button>
              <button className="btn btn-ghost btn-sm" onClick={() => onDelete(memory.id)} style={{ color: 'var(--accent-crimson)' }}>
                <Trash2 size={14} /> Delete
              </button>
            </div>
            {!isCinema && memory.videoLink && (
              <a href={memory.videoLink} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                Watch Virtual Travel Video <ExternalLink size={14} />
              </a>
            )}
          </div>

          {/* Reflections & Notes */}
          <div className="grid-2">
            <div style={{ background: 'var(--bg-secondary)', padding: 18, borderRadius: 10 }}>
              <h4 style={{ fontSize: '1.1rem', marginBottom: 8 }}>Personal Reflections & Life Lessons</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', whiteSpace: 'pre-line' }}>
                {memory.reflections || 'No reflections recorded yet.'}
              </p>
            </div>
            <div style={{ background: 'var(--bg-secondary)', padding: 18, borderRadius: 10 }}>
              <h4 style={{ fontSize: '1.1rem', marginBottom: 8 }}>Additional Notes</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', whiteSpace: 'pre-line' }}>
                {memory.notes || 'No additional notes.'}
              </p>
            </div>
          </div>

          {/* Complete Slambook */}
          <div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: 14 }}>Personal Slambook</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {questions.map((q, idx) => (
                <div key={idx} style={{ background: 'var(--bg-secondary)', padding: '12px 16px', borderRadius: 10 }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent-gold)', marginBottom: 4 }}>
                    {idx + 1}. {q}
                  </div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                    {memory.slambook?.[idx] || '—'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Audio Player */}
          {audioFiles.length > 0 && (
            <div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: 10 }}>Audio & Songs</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {audioFiles.map(a => (
                  <div key={a.id} style={{ background: 'var(--bg-secondary)', padding: 12, borderRadius: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.84rem' }}>
                      <strong>{a.name}</strong>
                      <a href={a.dataUrl} download={a.name} className="btn btn-ghost btn-sm"><Download size={13} /> Download</a>
                    </div>
                    <audio controls src={a.dataUrl} style={{ width: '100%' }} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Video Player */}
          {videoFiles.length > 0 && (
            <div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: 10 }}>Videos</h3>
              <div className="grid-2">
                {videoFiles.map(v => (
                  <div key={v.id} style={{ background: 'var(--bg-secondary)', padding: 12, borderRadius: 10 }}>
                    <video controls src={v.dataUrl} style={{ width: '100%', borderRadius: 8, marginBottom: 8 }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem' }}>
                      <span>{v.name}</span>
                      <a href={v.dataUrl} download={v.name} className="btn btn-ghost btn-sm"><Download size={13} /></a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Image Gallery */}
          {imageFiles.length > 0 && (
            <div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: 10 }}>Photo Gallery</h3>
              <div className="grid-3">
                {imageFiles.map(img => (
                  <div key={img.id} style={{ background: 'var(--bg-secondary)', borderRadius: 10, overflow: 'hidden' }}>
                    <img src={img.dataUrl} alt={img.name} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
                    <div style={{ padding: '8px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem' }}>
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{img.name}</span>
                      <a href={img.dataUrl} download={img.name}><Download size={13} /></a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PDF Reader */}
          {pdfFiles.length > 0 && (
            <div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: 10 }}>PDF Diaries & Documents</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {pdfFiles.map(pdf => (
                  <div key={pdf.id} style={{ background: 'var(--bg-secondary)', padding: 12, borderRadius: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <strong style={{ fontSize: '0.88rem' }}>{pdf.name}</strong>
                      <a href={pdf.dataUrl} download={pdf.name} className="btn btn-primary btn-sm"><Download size={13} /> Download PDF</a>
                    </div>
                    <iframe src={pdf.dataUrl} title={pdf.name} style={{ width: '100%', height: 340, border: 'none', borderRadius: 8 }} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Presentations, Docs, Spreadsheets & Other Attachments */}
          {otherDocs.length > 0 && (
            <div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: 10 }}>Documents, Presentations & Attachments</h3>
              <div className="grid-2">
                {otherDocs.map(doc => (
                  <div key={doc.id} style={{ background: 'var(--bg-secondary)', padding: 12, borderRadius: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                      {getCategoryIcon(doc.category)}
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: '0.84rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{doc.name}</div>
                        <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{doc.category}</div>
                      </div>
                    </div>
                    <a href={doc.dataUrl} download={doc.name} className="btn btn-secondary btn-sm"><Download size={13} /> Download</a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* External Links */}
          {(memory.externalLinks || []).length > 0 && (
            <div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: 10 }}>External Links</h3>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {memory.externalLinks.map(lnk => (
                  <a key={lnk.id} href={lnk.url} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                    {lnk.title} <ExternalLink size={13} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
