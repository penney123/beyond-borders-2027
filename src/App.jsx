import React, { useEffect, useState } from 'react';
import {
  Compass, Film, BookOpen, Sparkles, BarChart3, Settings,
  Sun, Moon, Search, Menu, X, CalendarHeart, PenTool, LayoutDashboard
} from 'lucide-react';
import { INITIAL_DATA } from './data/initialData';
import Dashboard from './components/Dashboard';
import RoadTo2027 from './components/RoadTo2027';
import WorldExploration from './components/WorldExploration';
import TravelSlambook from './components/TravelSlambook';
import MovieJourney from './components/MovieJourney';
import TravelDiaries from './components/TravelDiaries';
import MemoryStudio from './components/MemoryStudio';
import AnnualProgress from './components/AnnualProgress';
import AdminDashboard from './components/AdminDashboard';

const STORAGE_KEY = 'beyond-borders-2027-v1';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'road-to-2027', label: 'Road to 2027', icon: CalendarHeart },
  { id: 'world', label: 'World Exploration', icon: Compass },
  { id: 'slambook', label: 'Travel Slambook', icon: PenTool },
  { id: 'movies', label: 'Cinema Journey', icon: Film },
  { id: 'diaries', label: 'PDF Travel Diaries', icon: BookOpen },
  { id: 'memory-studio', label: 'Memory Studio', icon: Sparkles },
  { id: 'progress', label: 'Annual Progress', icon: BarChart3 },
  { id: 'admin', label: 'Admin & Backup', icon: Settings }
];

export default function App() {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_DATA;
    } catch {
      return INITIAL_DATA;
    }
  });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [theme, setTheme] = useState(() => localStorage.getItem('bb2027-theme') || 'dark');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [slambookTarget, setSlambookTarget] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('bb2027-theme', theme);
  }, [theme]);

  const navigate = (tab) => {
    setActiveTab(tab);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSlambookFor = (destination, country) => {
    setSlambookTarget({ destination, country });
    navigate('slambook');
  };

  const handleToggleDestination = (countryId, destId) => {
    setData(prev => ({
      ...prev,
      countries: prev.countries.map(c =>
        c.id !== countryId
          ? c
          : {
              ...c,
              destinations: c.destinations.map(d =>
                d.id === destId ? { ...d, completed: !d.completed } : d
              )
            }
      )
    }));
  };

  const handleSaveSlambook = (entry) => {
    setData(prev => ({
      ...prev,
      slambookEntries: [entry, ...prev.slambookEntries],
      diaries: [
        {
          id: `diary-${Date.now()}`,
          title: `${entry.destination} — Personal Diary`,
          destination: entry.destination,
          country: entry.country,
          date: entry.date,
          coverImage: '/images/diary-cover.jpg',
          summary: entry.answers[0] || `Virtual exploration of ${entry.destination}, ${entry.country}.`
        },
        ...prev.diaries
      ]
    }));
  };

  const handleAddDestination = (countryId, newDest) => {
    setData(prev => ({
      ...prev,
      countries: prev.countries.map(c =>
        c.id === countryId ? { ...c, destinations: [...c.destinations, newDest] } : c
      )
    }));
  };

  // Search results dropdown
  const q = searchQuery.trim().toLowerCase();
  const searchResults = q
    ? [
        ...data.countries
          .filter(c => c.name.toLowerCase().includes(q))
          .map(c => ({ label: `${c.name} (Country)`, tab: 'world' })),
        ...data.movies
          .filter(m => m.title.toLowerCase().includes(q))
          .map(m => ({ label: `${m.title} (Cinema)`, tab: 'movies' })),
        ...data.roadTo2027
          .filter(r => r.destination.toLowerCase().includes(q))
          .map(r => ({ label: `${r.destination} (Road to 2027)`, tab: 'road-to-2027' }))
      ].slice(0, 6)
    : [];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1>Beyond Borders</h1>
            <button className="mobile-menu-btn" onClick={() => setMobileOpen(false)}>
              <X size={20} />
            </button>
          </div>
          <span>2027 • Digital Museum</span>
        </div>

        <nav className="nav-list">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => navigate(item.id)}
              >
                <Icon size={17} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            {theme === 'dark' ? 'Light Editorial Mode' : 'Dark Cinema Mode'}
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1 }}>
            <button className="mobile-menu-btn btn btn-ghost btn-sm" onClick={() => setMobileOpen(true)}>
              <Menu size={20} />
            </button>
            <div style={{ position: 'relative', width: '100%', maxWidth: 380 }}>
              <div className="topbar-search">
                <Search size={15} color="var(--text-muted)" />
                <input
                  placeholder="Search countries, destinations, movies..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
              {searchResults.length > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    top: '110%',
                    left: 0,
                    right: 0,
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: 10,
                    padding: 6,
                    zIndex: 50,
                    boxShadow: 'var(--shadow-card)'
                  }}
                >
                  {searchResults.map((res, idx) => (
                    <button
                      key={idx}
                      className="nav-item"
                      onClick={() => {
                        navigate(res.tab);
                        setSearchQuery('');
                      }}
                    >
                      {res.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="topbar-actions">
            <span className="badge badge-gold">Dec 27, 2026 • Auckland</span>
          </div>
        </header>

        <div className="page-container">
          {activeTab === 'dashboard' && <Dashboard data={data} onNavigate={navigate} />}
          {activeTab === 'road-to-2027' && (
            <RoadTo2027
              items={data.roadTo2027}
              onUpdateItems={(roadTo2027) => setData(prev => ({ ...prev, roadTo2027 }))}
              onOpenSlambook={openSlambookFor}
            />
          )}
          {activeTab === 'world' && (
            <WorldExploration
              countries={data.countries}
              onToggleDestination={handleToggleDestination}
              onOpenSlambook={openSlambookFor}
            />
          )}
          {activeTab === 'slambook' && (
            <TravelSlambook
              countries={data.countries}
              entries={data.slambookEntries}
              initialTarget={slambookTarget}
              onSaveEntry={handleSaveSlambook}
            />
          )}
          {activeTab === 'movies' && (
            <MovieJourney
              movies={data.movies}
              onUpdateMovies={(movies) => setData(prev => ({ ...prev, movies }))}
            />
          )}
          {activeTab === 'diaries' && (
            <TravelDiaries
              diaries={data.diaries}
              countries={data.countries}
              slambookEntries={data.slambookEntries}
            />
          )}
          {activeTab === 'memory-studio' && (
            <MemoryStudio
              memories={data.memories}
              onUpdateMemories={(memories) => setData(prev => ({ ...prev, memories }))}
            />
          )}
          {activeTab === 'progress' && <AnnualProgress data={data} />}
          {activeTab === 'admin' && (
            <AdminDashboard
              data={data}
              onImportData={setData}
              onResetData={() => setData(INITIAL_DATA)}
              onAddDestination={handleAddDestination}
            />
          )}
        </div>
      </main>
    </div>
  );
}
