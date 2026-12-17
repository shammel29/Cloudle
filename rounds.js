// Cloudle round data. Every number here is in FACTS.md with its source and date.
// type "log": answer spans powers of 10, slider is logarithmic.
// type "pct": answer is a percent, slider is 0 to max.

const INTRO_CARDS = {
  dataCenter: {
    kicker: "Before we start",
    title: "Where is the cloud?",
    body: [
      "The cloud isn't in the sky. It's in buildings like the one in Miller Library.",
      "The cloud lives in data centers. They are buildings full of computers called servers, stacked in racks, with the power and cooling to run them 24/7.",
      "These servers do the work for your phone and laptop. They store your photos, stream your shows, and answer your searches."
    ],
    source: "Definition based on IEA, Energy and AI (Apr 2025)."
  },
  ai: {
    kicker: "Quick definition",
    title: "What actually is AI?",
    body: [
      "AI is software that learns patterns from examples, then uses them to make predictions, recommendations, or new content.",
      "It figures out its own answers from data instead of following step-by-step rules that a person wrote.",
      "Large language models like ChatGPT are one kind. So is your spam filter, your TikTok feed, and Google Maps guessing traffic."
    ],
    source: "Definition based on the OECD definition of an AI system (updated 2023, explanatory memo Mar 2024)."
  }
};

const ROUNDS = [
  {
    stop: "You",
    where: ["📱 Your device", "📡 The network", "🏢 The data center"],
    question: "One hour of streaming video uses about the same electricity as how many AI prompts?",
    type: "log", min: 1, max: 100000, answer: 320, unit: "AI prompts",
    learn: [
      "Every click has three parts: your device, the network that carries the data, and the data center that sends it.",
      "For streaming, the IEA found that most of the electricity goes to your screen and the network, not the data center. Bigger screens and higher resolution use more.",
      "One AI text prompt is small. An hour of Netflix is a lot of prompts."
    ],
    math: "1 hour of streaming ≈ 77 Wh. 1 Gemini text prompt (median) ≈ 0.24 Wh. 77 ÷ 0.24 ≈ 320.",
    assumptions: "Streaming estimate uses 2019 data and varies a lot by device (a phone on Wi-Fi is closer to 37 Wh). Prompt energy is Google's measured median for Gemini text prompts; other models and long or image prompts use more.",
    sources: [
      "IEA, \"The carbon footprint of streaming video: fact-checking the headlines\" (2020, updated)",
      "Elsworth et al., \"Measuring the environmental impact of delivering AI at Google Scale,\" Google, arXiv 2508.15734 (Aug 2025)"
    ]
  },
  {
    stop: "The rack",
    where: ["🏢 The data center"],
    question: "What percent of a data center's electricity goes to the servers themselves?",
    type: "pct", min: 0, max: 100, answer: 60, unit: "%",
    learn: [
      "A server is the block that slides into a rack. Inside it are the same basic parts as your laptop: processors, memory, and storage. Just far more of them, running nonstop.",
      "The rest of the electricity goes to storage systems (~5%), networking (up to ~5%), and cooling, which ranges from ~7% in the most efficient buildings to over 30% in older ones.",
      "Efficient buildings spend more of their power on actual computing instead of on keeping the computers cool."
    ],
    math: "IEA estimate for modern data centers, 2024: servers ≈ 60% on average.",
    assumptions: "This is an average. The split varies a lot by building type and age.",
    sources: ["IEA, Energy and AI, \"Energy demand from AI\" chapter (Apr 2025)"]
  },
  {
    stop: "Cooling",
    where: ["🏢 The data center", "💧 Local water"],
    question: "In 2023, US data centers used water for cooling. How many Olympic swimming pools is that?",
    type: "log", min: 10, max: 10000000, answer: 22000, unit: "Olympic pools",
    learn: [
      "Servers turn electricity into heat. Many data centers cool down by letting water evaporate, and that water doesn't come back.",
      "There's also hidden water: power plants use water to make the electricity data centers run on. That's about 12 times more than the cooling water.",
      "For scale: Americans use nearly 8 billion gallons a day watering lawns and gardens. That's about two days to match a whole year of data center cooling water. The local impact still matters, because data centers are packed into a few places."
    ],
    math: "US data centers used ~17.4 billion gallons directly in 2023 ≈ over 22,000 Olympic pools (EPRI's conversion). Lawns: 17.4 billion ÷ ~8 billion per day ≈ 2 days.",
    assumptions: "Direct (cooling) water only. Including the water used to make their electricity (~211 billion gallons), the total is about 13 times bigger. Pool size assumptions vary, so treat the pool count as rough.",
    sources: [
      "Shehabi et al., 2024 United States Data Center Energy Usage Report, Lawrence Berkeley National Laboratory (Dec 2024)",
      "EPRI, data center water brief citing LBNL (2024)",
      "US EPA WaterSense, outdoor water use facts"
    ]
  },
  {
    stop: "What's running",
    intro: "ai",
    where: ["🏢 The data center"],
    question: "What percent of all data center electricity went to AI in 2024?",
    type: "pct", min: 0, max: 100, answer: 15, unit: "%",
    learn: [
      "<b>The other ~85%</b> is the internet you already use: streaming, photo backup, email, search, online banking and shopping, school systems, games, and social media.",
      "<b>AI you didn't know was AI:</b> Europe's main weather center now runs an AI forecast model that uses about 1,000 times less energy per forecast. The FDA lists over 1,700 AI medical devices, mostly for reading scans, and as of September 2026 none of them used chatbot-style AI (large language models). AlphaFold predicted the shapes of ~200 million proteins and won the 2024 Nobel Prize in Chemistry.",
      "Even Krillion uses AI, to help rate how rare every answer is."
    ],
    math: "IEA: AI servers were ~15% of total data center energy in 2024. AI is the fastest-growing part, though.",
    assumptions: "Estimates of AI's share vary by source and are rising quickly. EPRI estimated 10-20% in 2024 and 15-25% in its 2026 update.",
    sources: [
      "IEA, Energy and AI (Apr 2025)",
      "ECMWF, \"ECMWF's AI forecasts become operational\" (Feb 2025)",
      "US FDA, AI-Enabled Medical Device List (Sept 2026 data, via Nemko, Dec 2026; LLM note via The Medical Futurist, 2026)",
      "Nobel Prize in Chemistry 2024 press release (Oct 9, 2024)"
    ]
  },
  {
    stop: "Your life",
    where: ["🚗 The road", "⚡ The grid"],
    question: "Driving from Colby to just outside Boston (~170 miles) puts out as much CO₂ as how many AI prompts?",
    type: "log", min: 100, max: 100000000, answer: 760000, unit: "AI prompts",
    learn: [
      "One drive home is worth hundreds of thousands of AI prompts in carbon.",
      "That doesn't mean AI is free. It means the useful question is how much, and compared to what.",
      "Where and when the electricity is made matters too. The same prompt is cleaner on a grid with more wind, solar, hydro, or nuclear."
    ],
    math: "Car: 170 mi × ~400 g CO₂/mile ≈ 68 kg. Prompt: 0.24 Wh × 0.373 kg CO₂/kWh (US-average grid, 823.1 lb/MWh) ≈ 0.09 g. 68,000 g ÷ 0.0896 g ≈ 760,000.",
    assumptions: "Average gas car (~22 mpg), tailpipe only. Uses the US-average grid for the prompt. Google's own reported number (0.03 g, counting its clean-energy purchases) would make it ~2.3 million. Distance is approximate.",
    sources: [
      "US EPA, \"Greenhouse Gas Emissions from a Typical Passenger Vehicle\" (Jun 2023)",
      "US EPA, Power Profiler terms, calculations and data sources (rev. Jan 6, 2025), US-average 823.1 lb CO₂/MWh",
      "Elsworth et al., Google (Aug 2025)"
    ]
  },
  {
    stop: "Your life",
    where: ["🌾 The farm", "💧 Water"],
    question: "One hamburger takes as much water to make as how many AI prompts?",
    type: "log", min: 100, max: 100000000, answer: 9600000, unit: "AI prompts",
    learn: [
      "Food is one of the biggest ways any of us use water.",
      "But this isn't a perfect comparison. Most of a burger's water is rain that falls on pasture and crops. Data center water is usually tap or ground water, which a town might need for other things.",
      "Both numbers are real. Knowing the difference is what makes the comparison fair."
    ],
    math: "1 hamburger ≈ 660 gallons ≈ 2,500,000 mL. 1 Gemini prompt ≈ 0.26 mL. 2,500,000 ÷ 0.26 ≈ 9.6 million.",
    assumptions: "Burger figure is a global average including rainwater (\"green water\"). Prompt water is Google's on-site cooling water only.",
    sources: [
      "Water Footprint Calculator, using Water Footprint Network data",
      "Elsworth et al., Google (Aug 2025)"
    ]
  },
  {
    stop: "The grid",
    where: ["⚡ The grid", "🏘️ Your town"],
    question: "One typical AI-focused data center uses as much electricity as how many homes?",
    type: "log", min: 10, max: 10000000, answer: 100000, unit: "homes",
    learn: [
      "This is where it stops being small. One building can use as much power as a small city.",
      "The largest ones under construction will use about 20 times that, as much as 2 million homes.",
      "They cluster in a few places. Nearly half of US data center capacity is in five regional clusters, so local grids, water, and electric bills feel it most."
    ],
    math: "IEA: a typical AI-focused data center (100 MW or more) ≈ 100,000 households.",
    assumptions: "\"Typical\" is the IEA's framing; real facilities range widely.",
    sources: ["IEA, Energy and AI, executive summary (Apr 2025)"]
  },
  {
    stop: "Getting better",
    where: ["🏢 The data center", "💻 The chips"],
    question: "In one year, Google cut the energy used by its median AI text prompt by how many times?",
    type: "log", min: 1, max: 1000, answer: 33, unit: "times less",
    learn: [
      "Chips, software, and buildings keep getting more efficient. That's real progress.",
      "But total use keeps going up anyway, because we keep finding new things to do with computing. Economists call this a rebound.",
      "Efficiency alone won't shrink the footprint. What we choose to build and use matters too."
    ],
    math: "Google reports a 33x drop in energy per median Gemini text prompt (and 44x in carbon) over 12 months, to May 2025.",
    assumptions: "Company-measured and not independently audited. Covers Google's Gemini app text prompts only.",
    sources: ["Elsworth et al., Google, arXiv 2508.15734 (Aug 2025)"]
  },
  {
    stop: "The future",
    where: ["⚡ The grid", "🌎 Everyone"],
    question: "US data centers used 4.4% of all US electricity in 2023. What percent could they use by 2028 (high estimate)?",
    type: "pct", min: 0, max: 30, answer: 12, unit: "%",
    learn: [
      "US data centers could use 6.7% to 12% of the country's electricity by 2028. Worldwide, data center use is expected to more than double by 2030, to about what all of Japan uses today.",
      "That growth is why people argue about data centers, and also why companies invest: the same computing runs weather forecasts, medical scans, science, and the apps you use every day.",
      "The future isn't decided yet. Where they're built, what powers them, how they're cooled, and what we use them for are choices people are making right now. Knowing how it works is how you get a say."
    ],
    math: "LBNL: 4.4% (~176 TWh) in 2023 → 6.7-12% in 2028. IEA: ~415 TWh worldwide in 2024 → ~945 TWh in 2030.",
    assumptions: "Projections, not measurements. The range is wide because nobody knows how fast AI use will grow or how efficient it will get.",
    sources: [
      "Shehabi et al., LBNL 2024 US Data Center Energy Usage Report (Dec 2024)",
      "IEA, Energy and AI (Apr 2025)"
    ]
  }
];

const TIERS = [
  { min: 720, emoji: "🧠", name: "Cloud Expert" },
  { min: 540, emoji: "🗄️", name: "In the Server Room" },
  { min: 360, emoji: "🏢", name: "Found the Building" },
  { min: 180, emoji: "🌥️", name: "Breaking Through" },
  { min: 0,   emoji: "☁️", name: "Head in the Clouds" }
];
