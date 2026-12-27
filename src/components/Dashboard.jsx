import React, { useEffect, useState } from 'react';
import { Film, Compass, Calendar, Award, Sparkles, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { ANNUAL_GOALS } from '../data/initialData';

export default function Dashboard({ data, onNavigate }) {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const update = () => {
      const target = new Date('2027-01-01T00:00:00').getTime();
      const now = Date.now();
      const diff = Math.max(0, target - now);
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / (1000 * 60)) % 60),
        secs: Math.floor((diff / 1000) % 60)
      });
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const completedDestinations = data.countries.reduce(
    (sum, c) => sum + c.destinations.filter(d => d.completed).length,
    0
  );
  const completedMovies =
    data.movies.filter(m => m.completed).length +
    data.roadTo2027.filter(r => r.movieCompleted).length;

  const todayStop = data.roadTo2027.find(r => r.date === 'Dec 27') || data.roadTo2027[0];

  const monthlyProgress = [
    { label: 'Dec 26', pct: 35 },
    { label: 'Jan', pct: 10 },
    { label: 'Feb', pct: 0 },
    { label: 'Mar', pct: 0 },
    { label: 'Apr', pct: 0 },
    { label: 'May', pct: 0 },
    { label: 'Jun', pct: 0 },
    { label: 'Jul', pct: 0 },
    { label: 'Aug', pct: 0 },
    { label: 'Sep', pct: 0 },
    { label: 'Oct', pct: 0 },
    { label: 'Nov', pct: 0 },
    { label: 'Dec', pct: 0 }
  ];

  return (
    <div>
      {/* Hero Banner */}
      <section className="hero-banner">
        <img src="/images/hero-queenstown.jpg" alt="Queenstown New Zealand" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="badge badge-gold">CURRENT CHAPTER • {data.profile.currentChapter}</span>
          <h2>{data.profile.currentEra}</h2>
          <p style={{ color: '#d1d5db', maxWidth: 620, marginBottom: 20 }}>
            {data.profile.motto}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <button className="btn btn-primary" onClick={() => onNavigate('road-to-2027')}>
              Explore Road to 2027 <ArrowRight size={16} />
            </button>
            <button className="btn btn-secondary" onClick={() => onNavigate('slambook')}>
              Open Travel Slambook
            </button>
          </div>
        </div>
      </section>

      {/* Countdown + Today's Highlights */}
      <div className="grid-3" style={{ marginBottom: 24 }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span className="badge badge-gold"><Clock size={12} /> NEXT CHAPTER COUNTDOWN</span>
          </div>
          <h3 style={{ fontSize: '1.35rem', marginBottom: 6 }}>Jan 2027: The Canadian Dream</h3>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
            Cinema Chapter 01: The Teen Era begins in:
          </p>
          <div className="grid-4" style={{ gap: 8, textAlign: 'center' }}>
            {[
              { val: countdown.days, lbl: 'Days' },
              { val: countdown.hours, lbl: 'Hrs' },
              { val: countdown.mins, lbl: 'Min' },
              { val: countdown.secs, lbl: 'Sec' }
            ].map((item) => (
              <div key={item.lbl} style={{ background: 'var(--bg-secondary)', padding: '10px 6px', borderRadius: 8 }}>
                <div className="font-mono" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-gold)' }}>
                  {String(item.val).padStart(2, '0')}
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.lbl}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span className="badge badge-sage"><Compass size={12} /> TODAY'S DESTINATION</span>
            <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{todayStop.date}</span>
          </div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: 6 }}>{todayStop.destination}</h3>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: 14 }}>
            {todayStop.subtitle} — {todayStop.notes}
          </p>
          <button className="btn btn-secondary btn-sm" onClick={() => onNavigate('world')}>
            View New Zealand Guide <ArrowRight size={14} />
          </button>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span className="badge badge-gold"><Film size={12} /> TODAY'S MOVIE</span>
            <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{todayStop.movieYear}</span>
          </div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: 6 }}>{todayStop.movieTitle}</h3>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: 14 }}>
            Paired with {todayStop.destination} for the Road to 2027 Special Chapter.
          </p>
          <button className="btn btn-secondary btn-sm" onClick={() => onNavigate('movies')}>
            Open Cinema Library <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="card">
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: 6 }}>COMPLETED DESTINATIONS</div>
          <div className="font-serif" style={{ fontSize: '2.1rem', fontWeight: 700 }}>
            {completedDestinations} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/ {ANNUAL_GOALS.destinations}</span>
          </div>
          <div className="progress-track" style={{ marginTop: 10 }}>
            <div className="progress-fill" style={{ width: `${Math.min(100, (completedDestinations / ANNUAL_GOALS.destinations) * 100)}%` }} />
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: 6 }}>COMPLETED MOVIES & SERIES</div>
          <div className="font-serif" style={{ fontSize: '2.1rem', fontWeight: 700 }}>
            {completedMovies} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>watched</span>
          </div>
          <div className="progress-track" style={{ marginTop: 10 }}>
            <div className="progress-fill" style={{ width: `${Math.min(100, completedMovies * 8)}%` }} />
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: 6 }}>PDF TRAVEL DIARIES</div>
          <div className="font-serif" style={{ fontSize: '2.1rem', fontWeight: 700 }}>
            {data.diaries.length} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/ {ANNUAL_GOALS.travelDiaries}</span>
          </div>
          <div className="progress-track" style={{ marginTop: 10 }}>
            <div className="progress-fill" style={{ width: `${Math.min(100, (data.diaries.length / ANNUAL_GOALS.travelDiaries) * 100)}%` }} />
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: 6 }}>MEMORY STUDIO CREATIONS</div>
          <div className="font-serif" style={{ fontSize: '2.1rem', fontWeight: 700 }}>
            {data.memories.length} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>artifacts</span>
          </div>
          <div className="progress-track" style={{ marginTop: 10 }}>
            <div className="progress-fill" style={{ width: `${Math.min(100, data.memories.length * 10)}%` }} />
          </div>
        </div>
      </div>

      {/* Annual Progress Graph + Upcoming Schedule */}
      <div className="grid-2">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <div>
              <h3 style={{ fontSize: '1.35rem' }}>Annual Progress Graph</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Monthly exploration & cinema momentum</p>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('progress')}>Full Analytics</button>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 150, paddingTop: 16 }}>
            {monthlyProgress.map((m) => (
              <div key={m.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, height: '100%', justifyContent: 'flex-end' }}>
                <div
                  style={{
                    width: '100%',
                    height: `${Math.max(8, m.pct)}%`,
                    background: m.pct > 0 ? 'var(--accent-gold)' : 'var(--bg-secondary)',
                    borderRadius: '6px 6px 2px 2px',
                    transition: 'height 0.4s ease'
                  }}
                  title={`${m.label}: ${m.pct}%`}
                />
                <span className="font-mono" style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div>
              <h3 style={{ fontSize: '1.35rem' }}>Upcoming Schedule</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Road to 2027 & January Chapters</p>
            </div>
            <Calendar size={18} color="var(--accent-gold)" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {data.roadTo2027.slice(1, 5).map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 12px',
                  background: 'var(--bg-secondary)',
                  borderRadius: 8
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                    <span className="font-mono" style={{ color: 'var(--accent-gold)', marginRight: 8 }}>{item.date}</span>
                    {item.destination}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Film: {item.movieTitle}</div>
                </div>
                {item.completed ? (
                  <span className="badge badge-sage"><CheckCircle2 size={12} /> Done</span>
                ) : (
                  <span className="badge badge-muted">Upcoming</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Personal Memories & Achievements */}
      <div className="card" style={{ marginTop: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Award size={20} color="var(--accent-gold)" />
            <h3 style={{ fontSize: '1.35rem' }}>Recent Memories & Achievements</h3>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('memory-studio')}>
            <Sparkles size={14} /> Open Memory Studio
          </button>
        </div>
        <div className="grid-3">
          {data.memories.slice(0, 3).map((mem) => (
            <div key={mem.id} style={{ background: 'var(--bg-secondary)', padding: 16, borderRadius: 10 }}>
              <span className="badge badge-gold" style={{ marginBottom: 8 }}>{mem.type}</span>
              <h4 style={{ fontSize: '1.1rem', marginBottom: 6 }}>{mem.title}</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', whiteSpace: 'pre-line' }}>
                {mem.content.slice(0, 120)}{mem.content.length > 120 ? '...' : ''}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
