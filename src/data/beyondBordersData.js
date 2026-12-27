export const CINEMA_SLAMBOOK_QUESTIONS = [
  'Why did you choose to watch this?',
  'What were your first impressions?',
  'What was your favourite scene or moment?',
  'Which character resonated with you most and why?',
  'What life lesson or feeling will you carry from it?'
];

export const TRAVEL_SLAMBOOK_QUESTIONS = [
  'Why did you choose this destination?',
  'What were your first impressions?',
  'What was your favourite experience?',
  'What did you think about the atmosphere, culture and food?',
  'What would you do if you visited this place in real life?'
];

export const INITIAL_JOURNAL_DATA = {
  chapters: [
    { id: 'ch-1', type: 'cinema', name: 'Cinema Chapter 01: The Teen Era', month: 'January 2027' },
    { id: 'ch-2', type: 'travel', name: 'Road to 2027 — Special Chapter', month: 'December 2026' },
    { id: 'ch-3', type: 'travel', name: 'Travel Chapter 01: The Canadian Dream', month: 'January 2027' }
  ],
  cinemaMemories: [
    {
      id: 'cin-1',
      title: 'The Perks of Being a Wallflower',
      mediaType: 'Movie',
      chapter: 'Cinema Chapter 01: The Teen Era',
      dateWatched: '2026-12-27',
      rating: 9.2,
      posterImage: '/images/cinema-era.jpg',
      reflections: 'A deeply nostalgic portrait of growing up, finding your people, and realizing that even quiet moments can feel infinite.',
      notes: 'Watched on a quiet winter evening with warm tea.',
      slambook: [
        'I wanted a coming-of-age story that captures the quiet ache and beauty of teenage years.',
        'Warm, honest, and immediately empathetic.',
        'Driving through the tunnel with "Heroes" playing.',
        'Charlie — observant, gentle, and learning to participate in life.',
        'We accept the love we think we deserve, and finding true friends changes everything.'
      ],
      audioFiles: [],
      pdfFiles: [],
      photos: [],
      videos: []
    }
  ],
  travelMemories: [
    {
      id: 'trv-1',
      country: 'New Zealand',
      city: 'Queenstown',
      chapter: 'Road to 2027 — Special Chapter',
      dateExplored: '2026-12-27',
      coverImage: '/images/hero-queenstown.jpg',
      videoLink: 'https://www.youtube.com/results?search_query=Queenstown+New+Zealand+4K',
      reflections: 'Golden hour over Lake Wakatipu and the Southern Alps felt like standing at the edge of a new year.',
      notes: 'Grand Finale inspiration for the Road to 2027.',
      slambook: [
        'To close 2026 with alpine lakes and dramatic mountain light.',
        'Crisp air, calm water reflections, and pure stillness.',
        'Watching the sunset turn the Remarkables amber.',
        'Adventurous yet peaceful; warm cafés by the water.',
        'Take the TSS Earnslaw steamship across Lake Wakatipu and journal by the shore.'
      ],
      audioFiles: [],
      pdfFiles: [],
      photos: [],
      videos: []
    }
  ]
};
