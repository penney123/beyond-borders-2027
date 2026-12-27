import React from 'react';
import { BookOpen, Download } from 'lucide-react';
import { generateTravelDiaryPDF } from '../utils/pdfGenerator';

export default function TravelDiaries({ diaries, countries, slambookEntries }) {
  const handleDownload = (diary) => {
    const countryObj = countries.find(c => c.name === diary.country) || countries[0];
    const slam = slambookEntries.find(s => s.destination.toLowerCase() === diary.destination.toLowerCase());
    generateTravelDiaryPDF({
      destination: diary.destination,
      country: countryObj,
      date: diary.date,
      slambookAnswers: slam?.answers || []
    });
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <span className="badge badge-gold" style={{ marginBottom: 8 }}>DIGITAL BOOKSHELF • PDF TRAVEL DIARIES</span>
        <h2 style={{ fontSize: '2.2rem' }}>Personal Travel Diaries</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Your curated bookshelf of completed virtual explorations, weather tables, researched city guides, and slambook reflections.
        </p>
      </div>

      <div className="grid-3">
        {diaries.map(diary => (
          <div key={diary.id} className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ height: 180, position: 'relative' }}>
              <img src={diary.coverImage || '/images/diary-cover.jpg'} alt={diary.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <span className="badge badge-gold" style={{ position: 'absolute', top: 12, left: 12 }}>{diary.country}</span>
            </div>
            <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
              <div>
                <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                  <BookOpen size={12} style={{ display: 'inline', marginRight: 6 }} />
                  {diary.date}
                </div>
                <h3 style={{ fontSize: '1.35rem', marginBottom: 8 }}>{diary.title}</h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{diary.summary}</p>
              </div>
              <button className="btn btn-primary btn-sm" onClick={() => handleDownload(diary)}>
                <Download size={14} /> Download PDF Diary
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
