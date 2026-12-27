import React, { useState } from 'react';
import { SLAMBOOK_QUESTIONS } from '../data/initialData';
import { generateTravelDiaryPDF } from '../utils/pdfGenerator';
import { ArrowLeft, ArrowRight, Download, Save, CheckCircle2 } from 'lucide-react';

export default function TravelSlambook({ countries, entries, initialTarget, onSaveEntry }) {
  const [destination, setDestination] = useState(initialTarget?.destination || 'Auckland');
  const [countryName, setCountryName] = useState(initialTarget?.country || 'New Zealand');
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(['', '', '', '', '']);
  const [savedBanner, setSavedBanner] = useState(false);

  const handleAnswerChange = (val) => {
    const next = [...answers];
    next[step] = val;
    setAnswers(next);
  };

  const handleSave = () => {
    onSaveEntry({
      id: `slam-${Date.now()}`,
      destination,
      country: countryName,
      date: new Date().toISOString().slice(0, 10),
      answers
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  const handleDownloadPDF = () => {
    const countryObj = countries.find(c => c.name === countryName) || countries[0];
    generateTravelDiaryPDF({
      destination,
      country: countryObj,
      date: new Date().toISOString().slice(0, 10),
      slambookAnswers: answers
    });
  };

  const loadEntry = (entry) => {
    setDestination(entry.destination);
    setCountryName(entry.country);
    setAnswers([...entry.answers]);
    setStep(0);
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <span className="badge badge-gold" style={{ marginBottom: 8 }}>TRAVEL SLAMBOOK • 5 REFLECTIONS</span>
        <h2 style={{ fontSize: '2.2rem' }}>Personal Travel Slambook</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Answer five guided questions one at a time after completing a virtual tour, then save or export your Personal Travel Diary PDF.
        </p>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="grid-2" style={{ gap: 12, marginBottom: 20 }}>
            <div>
              <label className="form-label">Destination</label>
              <input className="input" value={destination} onChange={e => setDestination(e.target.value)} />
            </div>
            <div>
              <label className="form-label">Country</label>
              <select className="select" value={countryName} onChange={e => setCountryName(e.target.value)}>
                {countries.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </div>
          </div>

          <div style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span className="badge badge-sage">Question {step + 1} of {SLAMBOOK_QUESTIONS.length}</span>
              <div style={{ display: 'flex', gap: 6 }}>
                {SLAMBOOK_QUESTIONS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setStep(idx)}
                    style={{
                      width: 24,
                      height: 6,
                      borderRadius: 999,
                      background: idx === step ? 'var(--accent-gold)' : answers[idx] ? 'var(--accent-sage)' : 'var(--bg-secondary)'
                    }}
                  />
                ))}
              </div>
            </div>
            <h3 style={{ fontSize: '1.45rem', marginBottom: 12 }}>{SLAMBOOK_QUESTIONS[step]}</h3>
            <textarea
              className="textarea"
              style={{ minHeight: 140 }}
              placeholder="Write your personal reflection..."
              value={answers[step]}
              onChange={e => handleAnswerChange(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary btn-sm" disabled={step === 0} onClick={() => setStep(s => s - 1)}>
                <ArrowLeft size={14} /> Previous
              </button>
              <button className="btn btn-secondary btn-sm" disabled={step === SLAMBOOK_QUESTIONS.length - 1} onClick={() => setStep(s => s + 1)}>
                Next <ArrowRight size={14} />
              </button>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-primary btn-sm" onClick={handleSave}>
                <Save size={14} /> Save Answers
              </button>
              <button className="btn btn-secondary btn-sm" onClick={handleDownloadPDF}>
                <Download size={14} /> Download PDF
              </button>
            </div>
          </div>

          {savedBanner && (
            <div style={{ marginTop: 12, color: 'var(--accent-sage)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 6 }}>
              <CheckCircle2 size={16} /> Slambook saved & added to your Digital Bookshelf!
            </div>
          )}
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Saved Slambook Entries ({entries.length})</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {entries.map(entry => (
              <div key={entry.id} style={{ background: 'var(--bg-secondary)', padding: 14, borderRadius: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <strong>{entry.destination}, {entry.country}</strong>
                  <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{entry.date}</span>
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: 10 }}>
                  “{entry.answers[0] || 'No reflection yet.'}”
                </p>
                <button className="btn btn-ghost btn-sm" onClick={() => loadEntry(entry)}>Load & Edit</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
