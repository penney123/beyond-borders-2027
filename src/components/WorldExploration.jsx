import React, { useState } from 'react';
import { MapPin, ExternalLink, CheckCircle2, Circle, ShieldCheck, Thermometer, CloudRain, Sparkles } from 'lucide-react';

export default function WorldExploration({ countries, onToggleDestination, onOpenSlambook }) {
  const [selectedId, setSelectedId] = useState(countries[1]?.id || countries[0]?.id);
  const country = countries.find(c => c.id === selectedId) || countries[0];

  const maxTemp = Math.max(...country.weather.map(w => Math.abs(w.tempC)), 30);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
        <div>
          <span className="badge badge-sage" style={{ marginBottom: 8 }}>WORLD EXPLORATION • 12 COUNTRIES</span>
          <h2 style={{ fontSize: '2.2rem' }}>{country.name}</h2>
          <p style={{ color: 'var(--text-secondary)' }}>{country.chapter} • {country.month}</p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {countries.map(c => (
            <button
              key={c.id}
              className={`btn btn-sm ${c.id === country.id ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setSelectedId(c.id)}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Country Hero + Interactive Map */}
      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card" style={{ padding: 0, overflow: 'hidden', position: 'relative', minHeight: 280 }}>
          <img src={country.heroImage} alt={country.name} style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: 280 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 30%, rgba(11,13,16,0.9) 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 24, color: '#f4f1ea' }}>
            <p style={{ fontSize: '0.92rem', marginBottom: 12 }}>{country.overview}</p>
            <a href={country.videoUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>
              Watch Virtual Travel Documentary <ExternalLink size={14} />
            </a>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 style={{ fontSize: '1.3rem' }}>Interactive World Pin</h3>
            <span className="badge badge-muted">{country.region}</span>
          </div>
          <div style={{ background: 'var(--bg-secondary)', borderRadius: 12, padding: 16, position: 'relative', height: 220, overflow: 'hidden' }}>
            <svg viewBox="0 0 100 60" style={{ width: '100%', height: '100%', opacity: 0.35 }}>
              <path d="M10,18 Q18,10 28,16 T40,22 Q32,32 25,28 T10,18 Z" fill="var(--text-muted)" />
              <path d="M24,33 Q32,33 35,44 T28,55 Q22,48 24,33 Z" fill="var(--text-muted)" />
              <path d="M46,14 Q58,10 72,14 T86,24 Q78,34 64,32 T46,24 Z" fill="var(--text-muted)" />
              <path d="M48,27 Q56,27 58,38 T50,50 Q45,42 48,27 Z" fill="var(--text-muted)" />
              <path d="M76,38 Q84,36 88,44 T80,50 Q74,45 76,38 Z" fill="var(--text-muted)" />
            </svg>
            {countries.map(c => (
              <button
                key={c.id}
                onClick={() => setSelectedId(c.id)}
                title={c.name}
                style={{
                  position: 'absolute',
                  left: `${c.coordinates.x}%`,
                  top: `${c.coordinates.y}%`,
                  transform: 'translate(-50%, -50%)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  padding: '4px 8px',
                  borderRadius: 999,
                  background: c.id === country.id ? 'var(--accent-gold)' : 'var(--bg-card)',
                  color: c.id === country.id ? '#0b0d10' : 'var(--text-primary)',
                  border: '1px solid var(--border-strong)',
                  fontSize: '0.72rem',
                  fontWeight: 600
                }}
              >
                <MapPin size={12} /> {c.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Destination Cards */}
      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: '1.45rem', marginBottom: 6 }}>Destinations in {country.name} ({country.destinations.length})</h3>
        <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
          Complete a virtual tour and record your 5-question Travel Slambook reflection.
        </p>
        <div className="grid-3">
          {country.destinations.map(dest => (
            <div key={dest.id} style={{ background: 'var(--bg-secondary)', padding: 16, borderRadius: 10, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <h4 style={{ fontSize: '1.15rem' }}>{dest.name}</h4>
                  <button onClick={() => onToggleDestination(country.id, dest.id)} title="Toggle completion">
                    {dest.completed ? <CheckCircle2 size={18} color="var(--accent-sage)" /> : <Circle size={18} color="var(--text-muted)" />}
                  </button>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{dest.highlights}</p>
              </div>
              <button className="btn btn-secondary btn-sm" onClick={() => onOpenSlambook(dest.name, country.name)}>
                <Sparkles size={13} /> Travel Slambook
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Country Dossier */}
      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <h3 style={{ fontSize: '1.3rem', marginBottom: 14 }}>Culture, History & Living</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.86rem' }}>
            <div><strong>History & Geography:</strong> <span style={{ color: 'var(--text-secondary)' }}>{country.historyGeography}</span></div>
            <div><strong>Population & Languages:</strong> <span style={{ color: 'var(--text-secondary)' }}>{country.populationLanguages}</span></div>
            <div><strong>Culture & Traditions:</strong> <span style={{ color: 'var(--text-secondary)' }}>{country.cultureTraditions}</span></div>
            <div><strong>Local Food:</strong> <span style={{ color: 'var(--text-secondary)' }}>{country.localFood.join(' • ')}</span></div>
            <div><strong>Architecture & Landmarks:</strong> <span style={{ color: 'var(--text-secondary)' }}>{country.architectureLandmarks.join(' • ')}</span></div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.3rem', marginBottom: 14 }}>Practical Guide & Facts</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.86rem' }}>
            <div><strong>Cost of Living:</strong> <span style={{ color: 'var(--text-secondary)' }}>{country.costOfLiving}</span></div>
            <div><strong>Education & Employment:</strong> <span style={{ color: 'var(--text-secondary)' }}>{country.educationEmployment}</span></div>
            <div><strong>Transportation:</strong> <span style={{ color: 'var(--text-secondary)' }}>{country.transportation}</span></div>
            <div>
              <strong>Interesting Facts:</strong>
              <ul style={{ paddingLeft: 18, marginTop: 4, color: 'var(--text-secondary)' }}>
                {country.facts.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Temperature Graph & Seasonal Calendar */}
      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h3 style={{ fontSize: '1.3rem' }}>Monthly Temperature (°C) & Rainfall</h3>
            <div style={{ display: 'flex', gap: 10, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Thermometer size={13} color="var(--accent-gold)" /> °C</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><CloudRain size={13} color="var(--accent-sage)" /> mm</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 150, paddingTop: 12 }}>
            {country.weather.map(w => (
              <div key={w.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: 4 }}>
                <span className="font-mono" style={{ fontSize: '0.65rem', color: 'var(--accent-gold)' }}>{w.tempC}°</span>
                <div
                  style={{
                    width: '100%',
                    height: `${Math.max(12, (Math.abs(w.tempC) / maxTemp) * 85)}%`,
                    background: w.tempC < 0 ? 'var(--accent-sage)' : 'var(--accent-gold)',
                    borderRadius: '4px 4px 2px 2px'
                  }}
                  title={`${w.month}: ${w.tempC}°C, ${w.rainMm}mm rain`}
                />
                <span className="font-mono" style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{w.month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h3 style={{ fontSize: '1.3rem' }}>Four Seasons & Best Months</h3>
            <span className="badge badge-gold">Best: {country.bestMonths}</span>
          </div>
          <div className="grid-2" style={{ gap: 10 }}>
            {country.seasons.map(s => (
              <div key={s.name} style={{ background: 'var(--bg-secondary)', padding: 12, borderRadius: 8 }}>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{s.name}</div>
                <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--accent-gold)', marginBottom: 4 }}>{s.months}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{s.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Verified Sources */}
      <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <ShieldCheck size={18} color="var(--accent-sage)" />
          <span style={{ fontSize: '0.86rem', fontWeight: 600 }}>Verified Research Sources:</span>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {country.verifiedSources.map((src, i) => (
            <span key={i} className="badge badge-sage">{src.name} • {src.date}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
