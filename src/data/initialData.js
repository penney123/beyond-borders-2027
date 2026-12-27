export const SLAMBOOK_QUESTIONS = [
  "Why did you choose this destination?",
  "What were your first impressions?",
  "What was your favourite experience?",
  "What did you think about the atmosphere, culture and food?",
  "What would you do if you visited this place in real life?"
];

export const ANNUAL_GOALS = {
  countries: 12,
  destinations: 120,
  cinematicEras: 12,
  travelDiaries: 120,
  memoryAlbums: 12
};

export const INITIAL_DATA = {
  profile: {
    name: "Explorer",
    motto: "A personal digital museum of experiences, dreams, lessons, and unforgettable memories.",
    currentChapter: "Road to 2027 — Special Chapter",
    currentEra: "Prelude: Aotearoa & New Horizons",
    nextChapterDate: "2027-01-01T00:00:00"
  },
  roadTo2027: [
    {
      id: "rt27-1",
      date: "Dec 26",
      destination: "Dunedin",
      countryId: "nz",
      subtitle: "Edinburgh of the South & Otago Peninsula",
      movieTitle: "The Whale Rider",
      movieYear: 2002,
      trailerUrl: "https://www.youtube.com/results?search_query=Whale+Rider+official+trailer",
      completed: true,
      movieCompleted: true,
      notes: "Victorian architecture meets wild albatross colonies on the Otago Peninsula."
    },
    {
      id: "rt27-2",
      date: "Dec 27",
      destination: "Auckland",
      countryId: "nz",
      subtitle: "City of Sails & Volcanic Cones",
      movieTitle: "Hunt for the Wilderpeople",
      movieYear: 2016,
      trailerUrl: "https://www.youtube.com/results?search_query=Hunt+for+the+Wilderpeople+official+trailer",
      completed: false,
      movieCompleted: false,
      notes: "Today's exploration: Rangitoto Island ferry, Viaduct Harbour, and Mount Eden at sunset."
    },
    {
      id: "rt27-3",
      date: "Dec 28",
      destination: "Rotorua",
      countryId: "nz",
      subtitle: "Geothermal Wonders & Māori Heritage",
      movieTitle: "Boy",
      movieYear: 2010,
      trailerUrl: "https://www.youtube.com/results?search_query=Boy+Taika+Waititi+trailer",
      completed: false,
      movieCompleted: false,
      notes: "Steaming geysers at Te Puia, Redwoods Treewalk, and traditional hāngī feast."
    },
    {
      id: "rt27-4",
      date: "Dec 29",
      destination: "Wellington",
      countryId: "nz",
      subtitle: "Windy Capital & Wētā Workshop",
      movieTitle: "What We Do in the Shadows",
      movieYear: 2014,
      trailerUrl: "https://www.youtube.com/results?search_query=What+We+Do+in+the+Shadows+2014+trailer",
      completed: false,
      movieCompleted: false,
      notes: "Te Papa Tongarewa museum, Cuba Street coffee culture, and Zealandia sanctuary."
    },
    {
      id: "rt27-5",
      date: "Dec 30",
      destination: "Christchurch",
      countryId: "nz",
      subtitle: "Garden City & Avon River Punting",
      movieTitle: "Heavenly Creatures",
      movieYear: 1994,
      trailerUrl: "https://www.youtube.com/results?search_query=Heavenly+Creatures+trailer",
      completed: false,
      movieCompleted: false,
      notes: "Botanic Gardens, Cardboard Cathedral, and Port Hills gondola."
    },
    {
      id: "rt27-6",
      date: "Dec 31",
      destination: "Queenstown — Grand Finale",
      countryId: "nz",
      subtitle: "Southern Alps & Lake Wakatipu Countdown",
      movieTitle: "The Lord of the Rings: The Fellowship of the Ring",
      movieYear: 2001,
      trailerUrl: "https://www.youtube.com/results?search_query=Lord+of+the+Rings+Fellowship+trailer",
      completed: false,
      movieCompleted: false,
      notes: "Grand Finale of 2026: Skyline Gondola, Milford Sound flight, and New Year's Eve over Lake Wakatipu."
    }
  ],
  countries: [
    {
      id: "nz",
      name: "New Zealand",
      chapter: "Special Chapter: Road to 2027",
      month: "December 2026",
      region: "Oceania",
      coordinates: { x: 89, y: 78 },
      heroImage: "/images/hero-queenstown.jpg",
      overview: "Aotearoa — the Land of the Long White Cloud — blends dramatic alpine fjords, geothermal valleys, and deeply rooted Māori and Pacific Island heritage.",
      videoUrl: "https://www.youtube.com/results?search_query=New+Zealand+4K+travel+documentary",
      historyGeography: "Two main islands (North Island / Te Ika-a-Māui and South Island / Te Waipounamu) shaped by the Pacific Ring of Fire. Settled by Polynesian navigators around 1250–1300 CE.",
      populationLanguages: "5.3 million • English, Te Reo Māori, NZ Sign Language",
      attractions: ["Milford Sound", "Hobbiton", "Te Puia Geothermal Valley", "Aoraki / Mount Cook", "Abel Tasman National Park"],
      cultureTraditions: "Manaakitanga (hospitality), pōwhiri welcoming ceremonies, haka, and strong outdoor stewardship (kaitiakitanga).",
      localFood: ["Hāngī (earth-oven feast)", "Pavlova", "Green-lipped mussels", "Hokey pokey ice cream", "Flat white coffee"],
      architectureLandmarks: ["Sky Tower (Auckland)", "Te Papa (Wellington)", "Cardboard Cathedral (Christchurch)", "Larnach Castle (Dunedin)"],
      costOfLiving: "Moderate-high; ~NZD $2,800–$3,800/month for solo travelers/residents in major cities.",
      educationEmployment: "8 public universities (University of Auckland, Otago); strong tech, film/VFX, agriculture, and eco-tourism sectors.",
      transportation: "InterCity coaches, KiwiRail scenic trains (TranzAlpine), domestic flights, and Interislander ferries.",
      weather: [
        { month: "Jan", tempC: 20, rainMm: 65 }, { month: "Feb", tempC: 20, rainMm: 60 },
        { month: "Mar", tempC: 18, rainMm: 70 }, { month: "Apr", tempC: 15, rainMm: 75 },
        { month: "May", tempC: 12, rainMm: 85 }, { month: "Jun", tempC: 9, rainMm: 95 },
        { month: "Jul", tempC: 8, rainMm: 100 }, { month: "Aug", tempC: 10, rainMm: 90 },
        { month: "Sep", tempC: 12, rainMm: 80 }, { month: "Oct", tempC: 14, rainMm: 85 },
        { month: "Nov", tempC: 16, rainMm: 75 }, { month: "Dec", tempC: 18, rainMm: 70 }
      ],
      seasons: [
        { name: "Summer", months: "Dec – Feb", note: "Warmest, ideal for beaches & hiking" },
        { name: "Autumn", months: "Mar – May", note: "Golden foliage in Arrowtown & Otago" },
        { name: "Winter", months: "Jun – Aug", note: "Ski season in Queenstown & Wanaka" },
        { name: "Spring", months: "Sep – Nov", note: "Waterfalls & lupin blooms" }
      ],
      bestMonths: "December – March",
      facts: [
        "New Zealand was the first self-governing country to grant women the right to vote (1893).",
        "There are no native land snakes in New Zealand.",
        "Wellington is the southernmost capital city in the world."
      ],
      verifiedSources: [
        { name: "Stats NZ Tatauranga Aotearoa", date: "Dec 2026" },
        { name: "NIWA Climate Summaries", date: "Dec 2026" }
      ],
      destinations: [
        { id: "nz-dunedin", name: "Dunedin", completed: true, highlights: "Baldwin Street, Otago Peninsula, Larnach Castle" },
        { id: "nz-auckland", name: "Auckland", completed: false, highlights: "Rangitoto Island, Sky Tower, Waiheke Island" },
        { id: "nz-rotorua", name: "Rotorua", completed: false, highlights: "Wai-O-Tapu, Redwoods Treewalk, Te Puia" },
        { id: "nz-wellington", name: "Wellington", completed: false, highlights: "Te Papa, Wētā Cave, Mount Victoria" },
        { id: "nz-christchurch", name: "Christchurch", completed: false, highlights: "Botanic Gardens, Avon River, Port Hills" },
        { id: "nz-queenstown", name: "Queenstown", completed: false, highlights: "Lake Wakatipu, Skyline Gondola, Milford Sound" }
      ]
    },
    {
      id: "ca",
      name: "Canada",
      chapter: "Travel Chapter 01: The Canadian Dream",
      month: "January 2027",
      region: "North America",
      coordinates: { x: 22, y: 28 },
      heroImage: "/images/canada-rockies.jpg",
      overview: "From the jagged peaks of the Canadian Rockies to the French-cobblestone charm of Old Quebec, Canada is a vast tapestry of wilderness, multiculturalism, and resilient winter warmth.",
      videoUrl: "https://www.youtube.com/results?search_query=Canada+4K+travel+documentary",
      historyGeography: "Second-largest country by land area, spanning 6 time zones and 3 oceans. Shaped by Indigenous First Nations, Inuit, Métis, French, and British heritage.",
      populationLanguages: "41.3 million • English & French (official)",
      attractions: ["Banff & Lake Louise", "Old Quebec", "CN Tower", "Stanley Park", "Parliament Hill"],
      cultureTraditions: "Polite multiculturalism, winter carnivals, ice hockey, maple syrup tapping, and Indigenous storytelling.",
      localFood: ["Poutine", "Butter tarts", "Montreal smoked meat", "Nanaimo bars", "Maple taffy on snow"],
      architectureLandmarks: ["Château Frontenac", "CN Tower", "Parliament Buildings", "Habitat 67"],
      costOfLiving: "CAD $2,600–$3,900/month depending on city (Toronto/Vancouver higher; Winnipeg/Edmonton more affordable).",
      educationEmployment: "Top-ranked universities (U of T, UBC, McGill); thriving tech, clean energy, healthcare, and film production hubs.",
      transportation: "VIA Rail transcontinental trains, regional transit (TTC, SkyTrain, STM), and domestic air routes.",
      weather: [
        { month: "Jan", tempC: -8, rainMm: 55 }, { month: "Feb", tempC: -6, rainMm: 48 },
        { month: "Mar", tempC: 0, rainMm: 52 }, { month: "Apr", tempC: 7, rainMm: 60 },
        { month: "May", tempC: 14, rainMm: 72 }, { month: "Jun", tempC: 19, rainMm: 80 },
        { month: "Jul", tempC: 22, rainMm: 75 }, { month: "Aug", tempC: 21, rainMm: 74 },
        { month: "Sep", tempC: 16, rainMm: 68 }, { month: "Oct", tempC: 9, rainMm: 65 },
        { month: "Nov", tempC: 2, rainMm: 62 }, { month: "Dec", tempC: -5, rainMm: 58 }
      ],
      seasons: [
        { name: "Winter", months: "Dec – Feb", note: "Northern lights, skiing, frozen lakes" },
        { name: "Spring", months: "Mar – May", note: "Cherry blossoms in Vancouver & maple season" },
        { name: "Summer", months: "Jun – Aug", note: "Turquoise glacial lakes & festivals" },
        { name: "Autumn", months: "Sep – Nov", note: "Fiery maple foliage across Ontario & Quebec" }
      ],
      bestMonths: "June – October (or Jan–Feb for winter magic)",
      facts: [
        "Canada has more lakes than the rest of the world combined.",
        "The Trans-Canada Highway is one of the longest national highways in the world (~7,821 km).",
        "Quebec City is the only walled city north of Mexico."
      ],
      verifiedSources: [
        { name: "Statistics Canada", date: "Dec 2026" },
        { name: "Environment and Climate Change Canada", date: "Dec 2026" }
      ],
      destinations: [
        { id: "ca-calgary", name: "Calgary", completed: false, highlights: "Calgary Tower, Stampede Park, Peace Bridge" },
        { id: "ca-canmore", name: "Canmore", completed: false, highlights: "Three Sisters Peaks, Grassi Lakes, Bow Valley" },
        { id: "ca-vancouver", name: "Vancouver", completed: false, highlights: "Stanley Park, Granville Island, Capilano" },
        { id: "ca-victoria", name: "Victoria", completed: false, highlights: "Butchart Gardens, Inner Harbour, Beacon Hill" },
        { id: "ca-edmonton", name: "Edmonton", completed: false, highlights: "River Valley, West Edmonton Mall, Muttart Conservatory" },
        { id: "ca-winnipeg", name: "Winnipeg", completed: false, highlights: "The Forks, Canadian Museum for Human Rights" },
        { id: "ca-toronto", name: "Toronto", completed: false, highlights: "CN Tower, Distillery District, Toronto Islands" },
        { id: "ca-ottawa", name: "Ottawa", completed: false, highlights: "Parliament Hill, Rideau Canal, ByWard Market" },
        { id: "ca-montreal", name: "Montreal", completed: false, highlights: "Old Montreal, Mount Royal, Notre-Dame Basilica" },
        { id: "ca-quebec", name: "Quebec City", completed: false, highlights: "Château Frontenac, Petit-Champlain, Montmorency Falls" }
      ]
    },
    {
      id: "jp",
      name: "Japan",
      chapter: "Travel Chapter 02: Neon & Zen",
      month: "February 2027",
      region: "Asia",
      coordinates: { x: 82, y: 36 },
      heroImage: "/images/cinema-era.jpg",
      overview: "A timeless dialogue between ancient cedar shrines and hyper-modern neon avenues.",
      videoUrl: "https://www.youtube.com/results?search_query=Japan+4K+travel+documentary",
      historyGeography: "Archipelago of 14,125 islands along the Pacific coast of East Asia.",
      populationLanguages: "123.7 million • Japanese",
      attractions: ["Kyoto Arashiyama", "Tokyo Shibuya", "Mount Fuji", "Osaka Dotonbori"],
      cultureTraditions: "Tea ceremony (chanoyu), omotenashi hospitality, seasonal hanami.",
      localFood: ["Ramen", "Sushi", "Okonomiyaki", "Matcha wagashi"],
      architectureLandmarks: ["Fushimi Inari", "Tokyo Skytree", "Himeji Castle"],
      costOfLiving: "Moderate (~¥220,000–¥320,000/month).",
      educationEmployment: "World-leading robotics, design, engineering, and hospitality.",
      transportation: "Shinkansen bullet trains, IC cards (Suica/Pasmo).",
      weather: [
        { month: "Jan", tempC: 5, rainMm: 50 }, { month: "Feb", tempC: 6, rainMm: 60 },
        { month: "Mar", tempC: 9, rainMm: 110 }, { month: "Apr", tempC: 14, rainMm: 125 },
        { month: "May", tempC: 19, rainMm: 145 }, { month: "Jun", tempC: 22, rainMm: 165 },
        { month: "Jul", tempC: 26, rainMm: 155 }, { month: "Aug", tempC: 27, rainMm: 150 },
        { month: "Sep", tempC: 23, rainMm: 210 }, { month: "Oct", tempC: 18, rainMm: 195 },
        { month: "Nov", tempC: 12, rainMm: 95 }, { month: "Dec", tempC: 7, rainMm: 55 }
      ],
      seasons: [
        { name: "Spring", months: "Mar – May", note: "Cherry blossoms" },
        { name: "Summer", months: "Jun – Aug", note: "Festivals & fireworks" },
        { name: "Autumn", months: "Sep – Nov", note: "Momiji red maples" },
        { name: "Winter", months: "Dec – Feb", note: "Powder snow & onsen" }
      ],
      bestMonths: "March – May & October – November",
      facts: ["Japan has over 4 million vending machines.", "Shinkansen trains average less than 1 minute delay."],
      verifiedSources: [{ name: "Japan National Tourism Organization", date: "Dec 2026" }],
      destinations: [
        { id: "jp-tokyo", name: "Tokyo", completed: false, highlights: "Shibuya, Asakusa, Meiji Jingu" },
        { id: "jp-kyoto", name: "Kyoto", completed: false, highlights: "Fushimi Inari, Gion, Kinkaku-ji" }
      ]
    }
  ],
  movies: [
    {
      id: "mov-1",
      title: "The Perks of Being a Wallflower",
      type: "Movie",
      chapter: "Cinema Chapter 01: The Teen Era",
      month: "January 2027",
      year: 2012,
      trailerUrl: "https://www.youtube.com/results?search_query=Perks+of+Being+a+Wallflower+trailer",
      episodesTotal: 1,
      episodesWatched: 0,
      rating: 9.0,
      favouriteCharacter: "Charlie Kelmeckis",
      favouriteMoment: "The tunnel song scene — 'We are infinite.'",
      lesson: "We accept the love we think we deserve, and finding your people changes everything.",
      completed: false,
      isGrandFinale: false
    },
    {
      id: "mov-2",
      title: "Dead Poets Society",
      type: "Movie",
      chapter: "Cinema Chapter 01: The Teen Era",
      month: "January 2027",
      year: 1989,
      trailerUrl: "https://www.youtube.com/results?search_query=Dead+Poets+Society+trailer",
      episodesTotal: 1,
      episodesWatched: 0,
      rating: 9.5,
      favouriteCharacter: "John Keating",
      favouriteMoment: "Standing on the desks — 'O Captain! My Captain!'",
      lesson: "Seize the day (Carpe Diem) and never let conformity silence your own voice.",
      completed: false,
      isGrandFinale: false
    },
    {
      id: "mov-3",
      title: "Spider-Man: Into the Spider-Verse",
      type: "Movie",
      chapter: "Cinema Chapter 01: The Teen Era",
      month: "January 2027",
      year: 2018,
      trailerUrl: "https://www.youtube.com/results?search_query=Into+the+Spider-Verse+trailer",
      episodesTotal: 1,
      episodesWatched: 0,
      rating: 9.4,
      favouriteCharacter: "Miles Morales",
      favouriteMoment: "Leap of Faith with 'What's Up Danger' playing.",
      lesson: "Anyone can wear the mask; greatness is a leap of faith.",
      completed: false,
      isGrandFinale: true
    },
    {
      id: "mov-4",
      title: "Stranger Things (Season 1)",
      type: "TV Series",
      chapter: "Cinema Chapter 01: The Teen Era",
      month: "January 2027",
      year: 2016,
      trailerUrl: "https://www.youtube.com/results?search_query=Stranger+Things+Season+1+trailer",
      episodesTotal: 8,
      episodesWatched: 3,
      rating: 8.8,
      favouriteCharacter: "Eleven",
      favouriteMoment: "Christmas lights alphabet wall.",
      lesson: "Loyalty and curiosity can carry you through the darkest Upside Down.",
      completed: false,
      isGrandFinale: false
    }
  ],
  slambookEntries: [
    {
      id: "slam-1",
      destination: "Dunedin",
      country: "New Zealand",
      date: "2026-12-26",
      answers: [
        "I wanted to begin the Road to 2027 in a place where Scottish heritage meets untamed southern coastline.",
        "Crisp ocean air, steep Victorian streets, and an immediate sense of quiet academic charm.",
        "Watching royal albatrosses glide effortlessly over Taiaroa Head.",
        "Warm, unhurried, and deeply connected to nature; the local seafood chowder was unforgettable.",
        "I would rent a bike along the Otago Peninsula, visit Larnach Castle at dawn, and journal by the harbour."
      ]
    }
  ],
  diaries: [
    {
      id: "diary-1",
      title: "Dunedin — Southern Horizons",
      destination: "Dunedin",
      country: "New Zealand",
      date: "2026-12-26",
      coverImage: "/images/diary-cover.jpg",
      summary: "First stop on the Road to 2027: Otago Peninsula, Victorian stonework, and The Whale Rider."
    }
  ],
  memories: [
    {
      id: "mem-1",
      type: "Original Song",
      title: "Southern Lights Over Wakatipu",
      month: "December 2026",
      content: "Verse 1:\nPack the lens and leave the noise behind,\nSouthern Alps are etched against the sky.\nEvery mile a story yet to find,\nCounting down the moments passing by."
    },
    {
      id: "mem-2",
      type: "Inspirational Quote",
      title: "On Virtual Horizons",
      month: "December 2026",
      content: "“To travel in mind and cinema is to live a thousand lives before your boots even touch the tarmac.”"
    },
    {
      id: "mem-3",
      type: "AI Image Prompt",
      title: "Canmore Winter Dawn Poster",
      month: "January 2027",
      content: "Vintage 1960s Swiss-style travel poster of Canmore and the Three Sisters peaks in winter, muted teal and burnt amber palette, bold serif typography, grain texture."
    }
  ]
};
