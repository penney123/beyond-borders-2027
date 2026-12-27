import React from 'react';
import { ANNUAL_GOALS } from '../data/initialData';
import { MapPin, CheckCircle2 } from 'lucide-react';

export default function AnnualProgress({ data }) {
  const completedCountries = data.countries.filter(c => c.destinations.some(d => d.completed)).length;
  const completedDestinations = data.countries.reduce((s, c) => s + c.destinations.filter(d => d.completed).length, 0);
  const completedMovies = data.movies.filter(m => m.completed).length + data.roadTo2027.filter(r => r.movieCompleted).length;

  const goals = [
    { label: 'Countries Explored', current: completedCountries, target: ANNUAL_GOALS.countries },
    { label: 'Destinations Visited', current: completedDestinations, target: ANNUAL_GOALS.destinations },
    { label: 'Cinematic Eras', current: 1, target: ANNUAL_GOALS.cinematicEras },
    { label: 'Personal Travel Diaries', current: data.diaries.length, target: ANNUAL_GOALS.travelDiaries },
    { label: 'Monthly Reflection Albums', current: 1, target: ANNUAL_GOALS.memoryAlbums }
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <span className="badge badge-sage" style={{ marginBottom: 8 }}>2027 ANNUAL GOALS & ANALYTICS</span>
        <h2 style={{ fontSize: '2.2rem' }}>Annual Progress</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Track your 2027 milestones: 12 countries, 120 destinations, 12 cinematic eras, 120 travel diaries, and 12 monthly albums.
        </p>
      </div>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        {goals.map(g => {
          const pct = Math.min(100, Math.round((g.current / g.target) * 100));
          return (
            <div key={g.label} className="card">
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 6 }}>{g.label}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
                <span className="font-serif" style={{ fontSize: '2rem', fontWeight: 700 }}>{g.current}</span>
                <span className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Goal: {g.target} ({pct}%)</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${Math.max(4, pct)}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Completed Destinations Map</h3>
          <div style={{ background: 'var(--bg-secondary)', borderRadius: 12, padding: 16, position: 'relative', height: 240 }}>
            <svg viewBox="0 0 100 60" style={{ width: '100%', height: '100%', opacity: 0.3 }}>
              <path d="M10,18 Q18,10 28,16 T40,22 Q32,32 25,28 T10,18 Z" fill="var(--text-muted)" />
              <path d="M46,14 Q58,10 72,14 T86,24 Q78,34 64,32 T46,24 Z" fill="var(--text-muted)" />
              <path d="M76,38 Q84,36 88,44 T80,50 Q74,45 76,38 Z" fill="var(--text-muted)" />
            </svg>
            {data.countries.map(c => {
              const done = c.destinations.filter(d => d.completed).length;
              return (
                <div
                  key={c.id}
                  style={{
                    position: 'absolute',
                    left: `${c.coordinates.x}%`,
                    top: `${c.coordinates.y}%`,
                    transform: 'translate(-50%, -50%)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    padding: '4px 9px',
                    borderRadius: 999,
                    background: done > 0 ? 'var(--accent-sage)' : 'var(--bg-card)',
                    color: done > 0 ? '#fff' : 'var(--text-primary)',
                    border: '1px solid var(--border-strong)',
                    fontSize: '0.72rem',
                    fontWeight: 600
                  }}
                >
                  <MapPin size={12} /> {c.name} ({done}/{c.destinations.length})
                </div>
              );
            })}
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Annual Memory Timeline</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {data.slambookEntries.map(s => (
              <div key={s.id} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', background: 'var(--bg-secondary)', padding: 12, borderRadius: 8 }}>
                <CheckCircle2 size={18} color="var(--accent-sage)" style={{ marginTop: 2 }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{s.destination}, {s.country}</div>
                  <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{s.date} • Slambook & Diary</div>
                </div>
              </div>
            ))}
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', paddingTop: 6 }}>
              Total Movies & Episodes Completed: <strong>{completedMovies}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
