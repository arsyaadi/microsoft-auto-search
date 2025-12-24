// Random search terms to use for Microsoft Rewards automation
export const SEARCH_TERMS = [
  // Technology
  "artificial intelligence news",
  "latest smartphone technology",
  "cloud computing trends",
  "cybersecurity updates",
  "software development",
  "machine learning applications",
  "web development frameworks",
  "blockchain technology",
  "quantum computing",
  "5G technology",
  
  // News & Current Events
  "world news today",
  "breaking news",
  "technology news",
  "business news",
  "science discoveries",
  "space exploration",
  "climate change updates",
  "political developments",
  "economic forecast",
  "health news",
  
  // Entertainment
  "new movies 2024",
  "popular tv shows",
  "music releases",
  "gaming news",
  "streaming services",
  "celebrity news",
  "sports updates",
  "upcoming concerts",
  "book recommendations",
  "podcast trends",
  
  // Lifestyle
  "healthy recipes",
  "fitness tips",
  "travel destinations",
  "home improvement ideas",
  "fashion trends",
  "cooking techniques",
  "meditation benefits",
  "productivity hacks",
  "sustainable living",
  "interior design",
  
  // Education & Learning
  "online courses",
  "learning programming",
  "language learning apps",
  "educational resources",
  "study techniques",
  "career development",
  "skill building",
  "professional certifications",
  "free tutorials",
  "knowledge sharing",
  
  // General Interest
  "weather forecast",
  "stock market updates",
  "cryptocurrency prices",
  "real estate trends",
  "automotive news",
  "environmental issues",
  "social media trends",
  "digital marketing",
  "e-commerce growth",
  "remote work tips",
  
  // Science & Nature
  "wildlife conservation",
  "ocean exploration",
  "astronomy discoveries",
  "medical breakthroughs",
  "renewable energy",
  "scientific research",
  "biology findings",
  "chemistry innovations",
  "physics theories",
  "environmental protection",
  
  // Hobbies & Interests
  "photography tips",
  "gardening advice",
  "DIY projects",
  "arts and crafts",
  "outdoor activities",
  "pet care tips",
  "woodworking ideas",
  "camping gear",
  "fishing techniques",
  "hiking trails"
];

// Get a random search term
export function getRandomSearchTerm() {
  const randomIndex = Math.floor(Math.random() * SEARCH_TERMS.length);
  return SEARCH_TERMS[randomIndex];
}

// Get a random variation of a search term
export function getSearchTermVariation(baseTerm) {
  const variations = [
    baseTerm,
    `${baseTerm} 2024`,
    `${baseTerm} latest`,
    `${baseTerm} news`,
    `what is ${baseTerm}`,
    `best ${baseTerm}`,
    `how to ${baseTerm}`,
    `${baseTerm} guide`,
    `${baseTerm} tips`,
    `${baseTerm} trends`
  ];
  
  const randomIndex = Math.floor(Math.random() * variations.length);
  return variations[randomIndex];
}

// Get unique random search terms
export function getUniqueSearchTerms(count) {
  const shuffled = [...SEARCH_TERMS].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, SEARCH_TERMS.length));
}
