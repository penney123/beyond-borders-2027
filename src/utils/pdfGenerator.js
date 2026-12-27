import { jsPDF } from 'jspdf';
import { SLAMBOOK_QUESTIONS } from '../data/initialData';

export function generateTravelDiaryPDF({ destination, country, date, slambookAnswers }) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 56;

  // Header
  doc.setFillColor(11, 13, 16);
  doc.rect(0, 0, pageWidth, 110, 'F');

  doc.setTextColor(212, 163, 115);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('BEYOND BORDERS 2027 • PERSONAL TRAVEL DIARY', 44, 38);

  doc.setTextColor(244, 241, 234);
  doc.setFont('times', 'bold');
  doc.setFontSize(26);
  doc.text(`${destination}, ${country.name}`, 44, 70);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(180, 180, 180);
  doc.text(`Date of Virtual Exploration: ${date}   |   Chapter: ${country.chapter}`, 44, 92);

  y = 140;
  doc.setTextColor(24, 24, 27);

  // Overview
  doc.setFont('times', 'bold');
  doc.setFontSize(14);
  doc.text('Destination Overview', 44, y);
  y += 18;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  const overviewLines = doc.splitTextToSize(country.overview, pageWidth - 88);
  doc.text(overviewLines, 44, y);
  y += overviewLines.length * 14 + 16;

  // Key Facts & Attractions
  doc.setFont('times', 'bold');
  doc.setFontSize(14);
  doc.text('Researched City & Country Highlights', 44, y);
  y += 18;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Population & Languages: ${country.populationLanguages}`, 44, y);
  y += 15;
  doc.text(`Best Months to Visit: ${country.bestMonths}`, 44, y);
  y += 15;
  doc.text(`Top Attractions: ${country.attractions.join(', ')}`, 44, y);
  y += 22;

  // Monthly Weather Summary
  doc.setFont('times', 'bold');
  doc.setFontSize(14);
  doc.text('Monthly Temperature (°C) & Rainfall (mm)', 44, y);
  y += 16;
  doc.setFont('courier', 'normal');
  doc.setFontSize(8.5);
  const weatherRow = country.weather.map(w => `${w.month}:${w.tempC}°C`).join('  ');
  doc.text(weatherRow, 44, y);
  y += 24;

  // Slambook Answers
  doc.setFont('times', 'bold');
  doc.setFontSize(14);
  doc.text('Personal Travel Slambook Reflections', 44, y);
  y += 18;

  SLAMBOOK_QUESTIONS.forEach((q, idx) => {
    if (y > 740) {
      doc.addPage();
      y = 50;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text(`${idx + 1}. ${q}`, 44, y);
    y += 14;
    doc.setFont('helvetica', 'normal');
    const ans = slambookAnswers?.[idx] || 'Not yet recorded.';
    const ansLines = doc.splitTextToSize(ans, pageWidth - 88);
    doc.text(ansLines, 44, y);
    y += ansLines.length * 13 + 10;
  });

  // References
  if (y > 740) {
    doc.addPage();
    y = 50;
  }
  y += 8;
  doc.setFont('times', 'bold');
  doc.setFontSize(12);
  doc.text('Verified Research References', 44, y);
  y += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  const refs = country.verifiedSources.map(s => `• ${s.name} (Verified ${s.date})`).join('   ');
  doc.text(refs, 44, y);

  doc.save(`Beyond-Borders-2027-${destination.replace(/\s+/g, '-')}-Diary.pdf`);
}
