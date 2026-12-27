import React, { useState } from 'react';
import { Upload, Trash2, Edit3, Plus, Link as LinkIcon, FileText, Music, Video, Image as ImageIcon, FileSpreadsheet, Presentation, File } from 'lucide-react';
import { fileToDataUrl } from '../utils/storage';

export function detectCategory(fileName, mimeType = '') {
  const ext = fileName.split('.').pop()?.toLowerCase() || '';
  if (mimeType.startsWith('audio/') || ['mp3', 'wav', 'm4a'].includes(ext)) return 'Audio';
  if (mimeType.startsWith('video/') || ['mp4', 'mov', 'webm'].includes(ext)) return 'Video';
  if (mimeType.startsWith('image/') || ['jpg', 'jpeg', 'png', 'webp'].includes(ext)) return 'Image';
  if (ext === 'pdf' || mimeType === 'application/pdf') return 'PDF';
  if (['ppt', 'pptx'].includes(ext)) return 'Presentation';
  if (['doc', 'docx', 'txt'].includes(ext)) return 'Document';
  if (['xlsx', 'csv'].includes(ext)) return 'Spreadsheet';
  return 'Other';
}

export function getCategoryIcon(category) {
  switch (category) {
    case 'Audio': return <Music size={15} color="var(--accent-gold)" />;
    case 'Video': return <Video size={15} color="var(--accent-gold)" />;
    case 'Image': return <ImageIcon size={15} color="var(--accent-sage)" />;
    case 'PDF': return <FileText size={15} color="var(--accent-crimson)" />;
    case 'Presentation': return <Presentation size={15} color="var(--accent-gold)" />;
    case 'Spreadsheet': return <FileSpreadsheet size={15} color="var(--accent-sage)" />;
    default: return <File size={15} color="var(--text-secondary)" />;
  }
}

export default function UniversalUploader({ attachments = [], externalLinks = [], onChangeAttachments, onChangeLinks }) {
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [renamingId, setRenamingId] = useState(null);
  const [renameVal, setRenameVal] = useState('');
  const [linkTitle, setLinkTitle] = useState('');
  const [linkUrl, setLinkUrl] = useState('');

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    setProgress(10);
    const added = [];
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      const converted = await fileToDataUrl(f);
      added.push({
        id: `att-${Date.now()}-${i}`,
        name: converted.name,
        type: converted.type,
        size: f.size,
        category: detectCategory(converted.name, converted.type),
        dataUrl: converted.dataUrl
      });
      setProgress(Math.round(((i + 1) / files.length) * 100));
    }
    onChangeAttachments([...attachments, ...added]);
    setTimeout(() => setProgress(0), 600);
  };

  const handleReplace = async (id, fileList) => {
    const f = fileList?.[0];
    if (!f) return;
    const converted = await fileToDataUrl(f);
    onChangeAttachments(
      attachments.map(a =>
        a.id === id
          ? { ...a, name: converted.name, type: converted.type, size: f.size, category: detectCategory(converted.name, converted.type), dataUrl: converted.dataUrl }
          : a
      )
    );
  };

  const handleSaveRename = (id) => {
    if (renameVal.trim()) {
      onChangeAttachments(attachments.map(a => (a.id === id ? { ...a, name: renameVal.trim() } : a)));
    }
    setRenamingId(null);
  };

  const handleAddLink = () => {
    if (!linkUrl.trim()) return;
    onChangeLinks([...externalLinks, { id: `lnk-${Date.now()}`, title: linkTitle.trim() || linkUrl.trim(), url: linkUrl.trim() }]);
    setLinkTitle('');
    setLinkUrl('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        style={{
          border: `2px dashed ${dragging ? 'var(--accent-gold)' : 'var(--border-strong)'}`,
          borderRadius: 12,
          padding: 20,
          textAlign: 'center',
          background: dragging ? 'var(--accent-gold-soft)' : 'var(--bg-secondary)',
          transition: 'all 0.2s ease'
        }}
      >
        <Upload size={22} color="var(--accent-gold)" style={{ margin: '0 auto 8px' }} />
        <div style={{ fontSize: '0.88rem', fontWeight: 600, marginBottom: 4 }}>
          Drag & drop any files here
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: 12 }}>
          Audio (MP3, WAV, M4A) • Video (MP4, MOV, WebM) • Images • PDFs • PPT/PPTX • DOC/DOCX/TXT • XLSX/CSV
        </div>
        <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
          Choose Files
          <input type="file" multiple onChange={(e) => handleFiles(e.target.files)} style={{ display: 'none' }} />
        </label>
        {progress > 0 && (
          <div style={{ marginTop: 12 }}>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-gold)' }}>Saving {progress}%...</span>
          </div>
        )}
      </div>

      {attachments.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {attachments.map(att => (
            <div key={att.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '8px 12px', background: 'var(--bg-secondary)', borderRadius: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: 1 }}>
                {getCategoryIcon(att.category)}
                {renamingId === att.id ? (
                  <div style={{ display: 'flex', gap: 6, flex: 1 }}>
                    <input className="input" style={{ padding: '4px 8px' }} value={renameVal} onChange={e => setRenameVal(e.target.value)} />
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => handleSaveRename(att.id)}>Save</button>
                  </div>
                ) : (
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '0.84rem', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{att.name}</div>
                    <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{att.category}</div>
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setRenamingId(att.id); setRenameVal(att.name); }} title="Rename">
                  <Edit3 size={13} />
                </button>
                <label className="btn btn-ghost btn-sm" style={{ cursor: 'pointer' }} title="Replace file">
                  Replace
                  <input type="file" onChange={(e) => handleReplace(att.id, e.target.files)} style={{ display: 'none' }} />
                </label>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => onChangeAttachments(attachments.filter(a => a.id !== att.id))} title="Delete">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* External Links */}
      <div style={{ background: 'var(--bg-secondary)', padding: 12, borderRadius: 10 }}>
        <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
          <LinkIcon size={13} /> External Links (YouTube, Websites, Cloud Storage)
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
          <input className="input" style={{ flex: 1, minWidth: 140 }} placeholder="Label (e.g. Trailer / Vlog)" value={linkTitle} onChange={e => setLinkTitle(e.target.value)} />
          <input className="input" style={{ flex: 2, minWidth: 180 }} placeholder="https://..." value={linkUrl} onChange={e => setLinkUrl(e.target.value)} />
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleAddLink}><Plus size={14} /> Add</button>
        </div>
        {externalLinks.map(lnk => (
          <div key={lnk.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', padding: '4px 0' }}>
            <a href={lnk.url} target="_blank" rel="noreferrer" style={{ color: 'var(--accent-gold)' }}>{lnk.title}</a>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => onChangeLinks(externalLinks.filter(l => l.id !== lnk.id))}><Trash2 size={12} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
