import React, { useState } from 'react';
import { Download, Upload, RotateCcw, Plus } from 'lucide-react';

export default function AdminDashboard({ data, onImportData, onResetData, onAddDestination }) {
  const [countryId, setCountryId] = useState(data.countries[0]?.id || 'ca');
  const [destName, setDestName] = useState('');
  const [destHighlights, setDestHighlights] = useState('');

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `beyond-borders-2027-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        onImportData(parsed);
        alert('Backup restored successfully!');
      } catch {
        alert('Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
  };

  const handleAddDest = (e) => {
    e.preventDefault();
    if (!destName.trim()) return;
    onAddDestination(countryId, {
      id: `${countryId}-${Date.now()}`,
      name: destName,
      completed: false,
      highlights: destHighlights || 'Custom destination'
    });
    setDestName('');
    setDestHighlights('');
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <span className="badge badge-gold" style={{ marginBottom: 8 }}>ADMIN & BACKUP STUDIO</span>
        <h2 style={{ fontSize: '2.2rem' }}>Manage & Backup Data</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Add destinations, manage your digital museum, and export or restore full JSON backups of your personal memories.
        </p>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ fontSize: '1.3rem', marginBottom: 14 }}>Backup & Restore Personal Memories</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
            All changes are automatically persisted in your browser. Download a JSON backup anytime to keep your memories safe.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button className="btn btn-primary btn-sm" onClick={handleExportBackup}>
              <Download size={14} /> Export JSON Backup
            </button>
            <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
              <Upload size={14} /> Restore Backup
              <input type="file" accept="application/json" onChange={handleImportFile} style={{ display: 'none' }} />
            </label>
            <button className="btn btn-ghost btn-sm" onClick={onResetData}>
              <RotateCcw size={14} /> Reset to Default
            </button>
          </div>
        </div>

        <form onSubmit={handleAddDest} className="card">
          <h3 style={{ fontSize: '1.3rem', marginBottom: 14 }}>Add Destination to Country</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div>
              <label className="form-label">Country</label>
              <select className="select" value={countryId} onChange={e => setCountryId(e.target.value)}>
                {data.countries.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="form-label">Destination Name</label>
              <input className="input" placeholder="e.g. Banff" value={destName} onChange={e => setDestName(e.target.value)} required />
            </div>
            <div>
              <label className="form-label">Highlights</label>
              <input className="input" placeholder="Key landmarks..." value={destHighlights} onChange={e => setDestHighlights(e.target.value)} />
            </div>
            <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>
              <Plus size={14} /> Add Destination
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
