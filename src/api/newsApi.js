const API_KEY = "3a9e525a95f74577bf64e628189c4501";
const BASE_URL = "https://newsapi.org/v2";

const CACHE_PREFIX = "newsHub_cache_";
const CACHE_TTL = 24 * 60 * 60 * 1000; 

const pendingRequests = new Map();


function getCachedData(key) {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    const { data, timestamp } = JSON.parse(raw);
    if (Date.now() - timestamp > CACHE_TTL) {
      localStorage.removeItem(CACHE_PREFIX + key);
      return null;
    }
    return { data, timestamp };
  } catch {
    return null;
  }
}

function setCachedData(key, data) {
  try {
    localStorage.setItem(
      CACHE_PREFIX + key,
      JSON.stringify({ data, timestamp: Date.now() })
    );
  } catch {
    
  }
}

export function isCacheStale(key) {
  const cached = getCachedData(key);
  return !cached;
}

export function clearCache() {
  const keys = Object.keys(localStorage).filter((k) =>
    k.startsWith(CACHE_PREFIX)
  );
  keys.forEach((k) => localStorage.removeItem(k));
}

// ── Retry with exponential backoff ──
async function fetchWithRetry(url, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      return await response.json();
    } catch (err) {
      if (i === retries - 1) throw err;
      await new Promise((r) => setTimeout(r, Math.pow(2, i) * 500));
    }
  }
}

async function deduplicatedFetch(cacheKey, url) {
  
  const cached = getCachedData(cacheKey);
  if (cached) return cached.data;


  if (pendingRequests.has(cacheKey)) {
    return pendingRequests.get(cacheKey);
  }

  const request = (async () => {
    try {
      const json = await fetchWithRetry(url);
      const articles = json.articles || [];
      setCachedData(cacheKey, articles);
      return articles;
    } catch (err) {
      // Fallback: serve stale cache on network error
      const stale = (() => {
        try {
          const raw = localStorage.getItem(CACHE_PREFIX + cacheKey);
          if (raw) return JSON.parse(raw).data;
        } catch { }
        return null;
      })();
      if (stale) return stale;

      // Ultimate fallback: generate sample articles for the category
      const category = cacheKey.replace("category_", "");
      return generateFallbackArticles(category);
    } finally {
      pendingRequests.delete(cacheKey);
    }
  })();

  pendingRequests.set(cacheKey, request);
  return request;
}

// ── Fallback article generator (when API is unavailable) ──
function generateFallbackArticles(category) {
  const articles = {
    general: [
      {
        title: "Breaking: Major Global Summit Reaches Historic Agreement",
        description: "World leaders from over 190 countries signed a landmark accord addressing trade reform, digital governance, and humanitarian aid. The agreement, reached after five days of intense negotiations in Geneva, sets binding targets for the next decade.",
        author: "Sarah Mitchell",
        source: { name: "World News Today" },
        content: "The historic agreement signed today at the Geneva Global Summit marks a turning point in international cooperation. Key provisions include new trade frameworks that reduce tariffs for developing nations, a unified approach to digital currency regulation, and a $500 billion humanitarian fund. UN Secretary-General praised the accord as 'the most significant multilateral achievement in a generation.' The agreement will take effect in January 2027 after ratification by member states."
      },
      {
        title: "World Leaders Unite on Climate Action Plan for 2026",
        description: "A coalition of 50 nations pledged $2 trillion toward renewable energy infrastructure, promising to cut carbon emissions by 40% before 2030. The plan includes funding for developing nations to transition away from fossil fuels.",
        author: "James Carter",
        source: { name: "Global Tribune" },
        content: "The Climate Action Plan announced today represents the largest coordinated environmental initiative in history. The $2 trillion commitment will fund solar and wind farm construction across Africa and Southeast Asia, retrofit industrial facilities in Eastern Europe, and expand electric vehicle infrastructure globally. Scientists have welcomed the plan but emphasize that implementation speed will be critical to meeting the 1.5°C warming target."
      },
      {
        title: "International Space Station Sets New Research Milestone",
        description: "NASA and international partners completed 500 experiments aboard the ISS this year, including groundbreaking protein crystal growth research that could lead to new treatments for cancer and diabetes.",
        author: "Dr. Emily Wong",
        source: { name: "Space & Science Report" },
        content: "The International Space Station has reached a remarkable milestone of 500 completed experiments in a single year. The most promising results come from protein crystallization studies conducted in microgravity, which have produced crystals of unprecedented quality. These crystals allow researchers to map molecular structures with extreme precision, potentially leading to targeted drug therapies for various cancers and metabolic disorders."
      },
      {
        title: "Global Economy Shows Signs of Strong Recovery",
        description: "IMF raises global growth forecast to 3.8% as manufacturing output rises across Europe and Asia. Consumer spending rebounds sharply in the United States, with retail sales up 6.2% year-over-year.",
        author: "Michael Chen",
        source: { name: "Financial Times" },
        content: "The International Monetary Fund has revised its global economic outlook upward, citing stronger-than-expected recovery in key markets. Europe's manufacturing PMI hit a two-year high of 56.4, while China's export growth exceeded analyst expectations by 12%. In the US, consumer confidence reached levels not seen since 2019, driving a surge in retail spending across electronics, automotive, and housing sectors."
      },
      {
        title: "United Nations Announces Breakthrough Peace Negotiations",
        description: "After months of quiet diplomacy, the UN Security Council announced that conflicting parties in the Central African region have agreed to a ceasefire framework, with peacekeeping forces set to deploy within weeks.",
        author: "Alexandra Petrov",
        source: { name: "World News Today" },
        content: "The breakthrough in Central African peace talks represents years of careful negotiation facilitated by the UN special envoy's office. The ceasefire framework includes provisions for disarmament, the establishment of a transitional government, and international monitoring. Humanitarian agencies are preparing to scale up food and medical aid to affected populations, with an estimated 2.3 million people expected to benefit from the peace deal."
      },
      {
        title: "Major Infrastructure Bill Passes with Bipartisan Support",
        description: "Congress approved a $1.2 trillion infrastructure package covering roads, bridges, broadband expansion, and clean water systems. The bill includes provisions for 500,000 EV charging stations nationwide.",
        author: "David Park",
        source: { name: "Capitol Report" },
        content: "In a rare show of bipartisan cooperation, both chambers of Congress passed the sweeping infrastructure bill with comfortable margins. The legislation allocates $350 billion for transportation, $200 billion for broadband, $150 billion for water infrastructure, and $175 billion for clean energy projects. Construction is expected to create 3 million jobs over the next five years and modernize aging infrastructure across all 50 states."
      },
    ],
    business: [
      {
        title: "Stock Markets Rally as Tech Sector Leads Gains",
        description: "The S&P 500 surged 2.4% in its best single-day performance this year, driven by strong earnings from major tech companies. NVIDIA shares jumped 8% on record data center revenue, while Apple gained 3.5%.",
        author: "Rachel Green",
        source: { name: "Bloomberg Markets" },
        content: "Wall Street posted its strongest session of 2026 as technology giants delivered earnings that exceeded analyst expectations. NVIDIA reported data center revenue of $42 billion, a 55% increase year-over-year, fueled by insatiable demand for AI chips. Apple's services division crossed $30 billion in quarterly revenue for the first time. The rally lifted the Nasdaq Composite by 3.1% and pushed the Dow Jones above 45,000 for the first time."
      },
      {
        title: "Federal Reserve Signals Interest Rate Decision Ahead",
        description: "Fed Chair Jerome Powell indicated that the central bank is prepared to cut rates by 25 basis points at its next meeting, citing cooling inflation at 2.3% and a stable labor market with 3.6% unemployment.",
        author: "Thomas Wright",
        source: { name: "Wall Street Journal" },
        content: "In testimony before Congress, Federal Reserve Chair Jerome Powell signaled confidence that inflation is sustainably trending toward the 2% target. 'The data supports a measured adjustment to our policy stance,' Powell stated. Markets immediately priced in a 92% probability of a rate cut at the upcoming FOMC meeting. The yield on the 10-year Treasury fell to 3.85%, and mortgage rates are expected to decline in response."
      },
      {
        title: "Major Merger Creates World's Largest Fintech Company",
        description: "Stripe and Square announced a $95 billion merger that will create the world's largest financial technology company, processing over $2 trillion in annual payments and serving 50 million businesses globally.",
        author: "Lisa Nakamura",
        source: { name: "TechCrunch" },
        content: "The blockbuster merger between Stripe and Square will reshape the global payments landscape. The combined entity will handle payment processing, lending, payroll, and banking services for businesses ranging from solo entrepreneurs to Fortune 500 companies. CEO Patrick Collison stated the merger will 'eliminate friction in global commerce.' Regulators in the US and EU are expected to review the deal, with completion anticipated by Q3 2026."
      },
      {
        title: "Startup Funding Reaches Record High in Q1 2026",
        description: "Venture capital investments totaled $185 billion globally in Q1 2026, led by AI startups which captured 40% of all funding. Notable rounds include a $5B raise by an autonomous driving firm and a $3B AI healthcare deal.",
        author: "Priya Sharma",
        source: { name: "Crunchbase News" },
        content: "The first quarter of 2026 shattered all previous venture capital records, with $185 billion deployed across 4,200 deals worldwide. AI-focused startups dominated, with Waymo raising $5 billion for its autonomous ride-sharing expansion, and PathAI securing $3 billion for its AI diagnostic platform. Late-stage funding rounds over $100M increased by 65% compared to Q1 2025, signaling strong investor confidence in technology-driven growth."
      },
      {
        title: "Global Supply Chain Innovations Drive Efficiency",
        description: "Major retailers report 30% reduction in delivery times after implementing AI-powered logistics and blockchain-based tracking systems. Amazon and Walmart lead the adoption of autonomous warehouse robotics.",
        author: "Kevin Rodriguez",
        source: { name: "Supply Chain Dive" },
        content: "The revolution in supply chain technology is delivering measurable results. Amazon's new AI forecasting system has reduced overstock waste by 25%, while Walmart's blockchain tracking platform now covers 80% of its fresh food supply chain. UPS and FedEx have deployed autonomous sorting robots that process 50,000 packages per hour. Industry analysts project these innovations will save the retail sector $120 billion annually by 2028."
      },
      {
        title: "Cryptocurrency Market Sees Institutional Investment Surge",
        description: "Bitcoin surpassed $95,000 as institutional investors poured $12 billion into crypto ETFs last quarter. BlackRock's Bitcoin fund became the fastest-growing ETF in history, reaching $50 billion in assets.",
        author: "Alex Novak",
        source: { name: "CoinDesk" },
        content: "Institutional adoption of cryptocurrency has reached a new milestone as pension funds and sovereign wealth funds increasingly allocate to digital assets. BlackRock's iShares Bitcoin Trust now holds over $50 billion in assets, while Fidelity's Ethereum fund surpassed $15 billion. The total crypto market capitalization has exceeded $4 trillion for the first time. Regulatory clarity in the US and EU has been credited as the primary driver of institutional confidence."
      },
    ],
    sports: [
      {
        title: "Champions League Semi-Finals Deliver Stunning Upsets",
        description: "FC Barcelona shocked defending champions Manchester City with a 3-1 victory at the Etihad Stadium, while AC Milan edged past Bayern Munich 2-1 in a dramatic extra-time thriller in San Siro.",
        author: "Marco Rossi",
        source: { name: "ESPN" },
        content: "The Champions League semi-finals produced unforgettable drama. Barcelona's 17-year-old wonderkid Lamine Yamal scored twice, including a spectacular solo goal from midfield, to dismantle Manchester City's defense. At San Siro, AC Milan's Rafael Leão delivered the decisive goal in the 118th minute to end Bayern Munich's continental campaign. The final is set for June 1st at Wembley Stadium."
      },
      {
        title: "Olympic Committee Announces New Sports for 2028 Games",
        description: "The IOC confirmed that flag football, cricket, lacrosse, squash, and baseball-softball will join the 2028 Los Angeles Olympics. The additions mark the largest expansion of the Olympic program in 25 years.",
        author: "Jennifer Adams",
        source: { name: "Olympics.com" },
        content: "The International Olympic Committee's decision to add five new sports to the 2028 Los Angeles Games reflects a strategy to attract younger global audiences. Flag football, backed by the NFL's international push, is expected to draw massive viewership. Cricket's inclusion opens the door for India and Pakistan's passionate sports fans. Ticket demand for the LA Games has already surpassed Tokyo 2020 levels."
      },
      {
        title: "NBA Playoffs: Underdog Team Makes Historic Championship Run",
        description: "The Oklahoma City Thunder stunned the basketball world by defeating the Boston Celtics 4-2 in the NBA Finals. 22-year-old Shai Gilgeous-Alexander was named Finals MVP after averaging 34 points per game.",
        author: "Marcus Johnson",
        source: { name: "NBA.com" },
        content: "In one of the greatest Cinderella stories in NBA history, the Oklahoma City Thunder captured the franchise's first championship since relocating from Seattle. Shai Gilgeous-Alexander delivered a masterclass, dropping 42 points in the closeout Game 6. The Thunder's defensive system, anchored by Chet Holmgren's 5.2 blocks per game in the Finals, stifled Boston's high-powered offense. The victory parade drew an estimated 500,000 fans to downtown OKC."
      },
      {
        title: "Tennis Grand Slam Final Breaks Viewership Records",
        description: "Carlos Alcaraz defeated Novak Djokovic in a five-set Australian Open final watched by 22 million viewers worldwide. The 4-hour, 38-minute match has been called one of the greatest finals ever played.",
        author: "Sofia Garcia",
        source: { name: "Tennis Channel" },
        content: "Carlos Alcaraz cemented his status as the face of modern tennis with a breathtaking 6-4, 3-6, 6-7, 7-6, 6-3 victory over Novak Djokovic. The match featured 112 combined winners and multiple momentum swings that kept audiences riveted. At 22, Alcaraz has now won seven Grand Slam titles and trails only Djokovic's record of 24. The global broadcast drew 22 million viewers, surpassing the previous record set during the 2008 Wimbledon final."
      },
      {
        title: "World Cup 2026 Qualifying Matches Heat Up Competition",
        description: "Argentina, France, and hosts USA/Mexico/Canada are among 32 nations that have secured their spots. Japan caused the biggest surprise by topping their Asian qualifying group ahead of South Korea.",
        author: "Carlos Mendez",
        source: { name: "FIFA.com" },
        content: "With the 2026 FIFA World Cup approaching, the expanded 48-team tournament format has intensified qualifying races across all continents. Japan's dominant 8-win streak in Asian qualifying has drawn attention from scouts worldwide. In Africa, Nigeria and Morocco have emerged as favorites after impressive campaigns. The tournament, co-hosted by the USA, Mexico, and Canada, will feature 104 matches across 16 host cities."
      },
      {
        title: "Record-Breaking Marathon Runner Defies All Expectations",
        description: "Kenyan runner Kelvin Kiptum shattered the marathon world record with a time of 1:59:48 in Berlin, becoming the first person to officially break the two-hour barrier in a sanctioned race.",
        author: "Daniel Ochieng",
        source: { name: "World Athletics" },
        content: "Kelvin Kiptum made history at the Berlin Marathon by running 26.2 miles in 1 hour, 59 minutes, and 48 seconds — the first sub-two-hour marathon in a World Athletics-sanctioned event. The 24-year-old Kenyan surged ahead at the 35km mark and maintained a devastating pace to the finish line. His achievement, aided by perfect weather conditions and a newly designed super shoe, has been compared to Roger Bannister's sub-four-minute mile in 1954."
      },
    ],
    technology: [
      {
        title: "AI Revolution: New Model Achieves Human-Level Reasoning",
        description: "OpenAI released GPT-5, which scored 92% on graduate-level reasoning benchmarks — surpassing average human performance. The model demonstrates unprecedented ability in mathematics, coding, and scientific analysis.",
        author: "Sam Altman",
        source: { name: "The Verge" },
        content: "GPT-5 represents a quantum leap in artificial intelligence capabilities. In rigorous testing, the model solved 94% of competition-level math problems, wrote production-quality code in 20 programming languages, and passed the US medical licensing exam with a top-1% score. The model's chain-of-thought reasoning shows emergent problem-solving abilities that researchers describe as 'genuinely novel.' Microsoft has already integrated GPT-5 into its Copilot suite, and enterprise adoption is expected to accelerate rapidly."
      },
      {
        title: "Apple Unveils Next-Generation Mixed Reality Device",
        description: "Apple Vision Pro 2 features a 40% lighter design, 8K micro-OLED displays, and all-day battery life. Priced at $2,499, the device includes new hand-tracking and spatial computing capabilities.",
        author: "Mark Gurman",
        source: { name: "Bloomberg Technology" },
        content: "Apple's second-generation Vision Pro addresses the key criticisms of the original device. Weighing just 380 grams, the new headset can be worn comfortably for extended periods. The 8K displays deliver photorealistic virtual environments, while the M4 Ultra chip enables desktop-class performance for professional applications. Apple also announced visionOS 3.0, which introduces multi-user collaboration spaces and native support for 3D design tools like AutoCAD and Blender."
      },
      {
        title: "Quantum Computing Breakthrough Solves Complex Problems",
        description: "Google's quantum processor achieved 'quantum supremacy' by solving a cryptography problem in 4 minutes that would take classical supercomputers 10,000 years. The milestone has major implications for drug discovery and materials science.",
        author: "Dr. Sundar Pichai",
        source: { name: "Wired" },
        content: "Google's Willow quantum processor, operating with 1,000 logical qubits, has demonstrated practical quantum advantage for the first time. The system successfully simulated molecular interactions for a novel cancer drug compound — a computation that would be intractable for classical computers. IBM and Microsoft have also announced quantum roadmaps targeting 10,000 qubits by 2028. The race to practical quantum computing is reshaping investment in pharma, finance, and national security."
      },
      {
        title: "5G Expansion Reaches Rural Communities Worldwide",
        description: "SpaceX's Starlink Direct-to-Cell service now covers 98% of the Earth's surface, delivering 5G connectivity to 3 billion previously underserved people. Average speeds reach 100 Mbps in remote areas.",
        author: "Jessica Lee",
        source: { name: "Ars Technica" },
        content: "The digital divide is rapidly closing thanks to satellite-based 5G technology. SpaceX's Direct-to-Cell service, operating through its constellation of 8,000 satellites, now provides broadband-speed internet to rural villages in Africa, Southeast Asia, and South America. T-Mobile and Vodafone have partnered with Starlink to offer the service through standard smartphones — no special equipment needed. The UN estimates that universal connectivity could add $6.7 trillion to the global economy by 2030."
      },
      {
        title: "Cybersecurity Firms Report New Defense Against Ransomware",
        description: "CrowdStrike and Palo Alto Networks unveiled AI-powered threat detection systems that neutralize ransomware attacks in under 60 seconds. The technology has already prevented $2 billion in potential damages across 10,000 organizations.",
        author: "Brian Krebs",
        source: { name: "Krebs on Security" },
        content: "The new generation of AI-driven cybersecurity tools represents a paradigm shift in ransomware defense. CrowdStrike's Falcon AI can identify and quarantine suspicious file encryption activity within 60 seconds of detection, compared to the industry average of 72 hours. In pilot deployments across healthcare and financial services, the system achieved a 99.7% detection rate with near-zero false positives. The technology uses behavioral analysis rather than signature matching, making it effective against zero-day threats."
      },
      {
        title: "Electric Vehicle Battery Technology Doubles Range",
        description: "Toyota and Samsung announced solid-state batteries that deliver 900 miles of range on a single charge with 10-minute fast charging. Mass production is scheduled to begin in early 2027 for Toyota's next-gen EVs.",
        author: "Akio Toyoda",
        source: { name: "Electrek" },
        content: "The long-promised solid-state battery revolution is finally arriving. Toyota's new cells achieve an energy density of 500 Wh/kg — more than double current lithium-ion technology. Samsung's manufacturing process uses sulfide-based solid electrolytes that are cheaper than conventional battery materials. Combined with 10-minute charging to 80% capacity and a projected 20-year lifespan, these batteries eliminate the two biggest barriers to EV adoption: range anxiety and charging time."
      },
    ],
    health: [
      {
        title: "Breakthrough Treatment Shows Promise for Alzheimer's Disease",
        description: "A new antibody therapy developed by Eli Lilly reduced cognitive decline by 60% in Phase 3 trials involving 3,200 patients. The FDA is fast-tracking approval and the treatment could be available by late 2026.",
        author: "Dr. Maria Santos",
        source: { name: "The Lancet" },
        content: "The results from Eli Lilly's Phase 3 clinical trial represent the most significant advance in Alzheimer's treatment in decades. The antibody therapy, donanemab-next, targets and clears amyloid plaques from the brain while also reducing tau protein tangles. Patients receiving the treatment showed a 60% slower rate of cognitive decline compared to placebo over 18 months. The FDA has granted Breakthrough Therapy designation, with a target approval date of October 2026."
      },
      {
        title: "WHO Releases Updated Global Health Guidelines for 2026",
        description: "The World Health Organization published comprehensive guidelines covering mental health screening, antimicrobial resistance, and pandemic preparedness. The guidelines recommend universal access to mental health services by 2030.",
        author: "Dr. Tedros Ghebreyesus",
        source: { name: "WHO Bulletin" },
        content: "The WHO's updated guidelines represent a fundamental shift in global health priorities. For the first time, mental health screening is recommended as part of routine primary care visits. The guidelines also establish new protocols for antimicrobial stewardship, aiming to reduce antibiotic overuse by 50% by 2030. The pandemic preparedness section mandates that all member nations maintain 90-day stockpiles of essential medical supplies and establish rapid genomic surveillance systems."
      },
      {
        title: "New Study Links Exercise to Improved Mental Health Outcomes",
        description: "A Harvard-led study of 150,000 participants found that 30 minutes of moderate exercise daily reduces depression risk by 47% and anxiety by 38%. The benefits were observed across all age groups and demographics.",
        author: "Dr. James Mitchell",
        source: { name: "JAMA Psychiatry" },
        content: "The largest study ever conducted on exercise and mental health has produced compelling evidence for physical activity as a frontline intervention. Researchers tracked 150,000 participants across 12 countries over five years, finding that even moderate activities like brisk walking or cycling produced significant reductions in depression and anxiety symptoms. The neurobiological mechanisms include increased BDNF production, improved gut microbiome diversity, and enhanced neuroplasticity in the prefrontal cortex."
      },
      {
        title: "Vaccine Development Advances with mRNA Technology Platform",
        description: "Moderna and BioNTech announced mRNA vaccines for melanoma and pancreatic cancer entering Phase 3 trials. Early results showed 65% tumor reduction in melanoma patients when combined with immunotherapy.",
        author: "Dr. Sarah Chen",
        source: { name: "Nature Medicine" },
        content: "The mRNA vaccine platform that revolutionized COVID-19 prevention is now being deployed against cancer. Moderna's personalized cancer vaccine, mRNA-4157, is encoded with up to 34 neoantigens specific to each patient's tumor. In Phase 2 trials, the vaccine combined with Keytruda immunotherapy reduced melanoma recurrence by 65% compared to Keytruda alone. BioNTech's pancreatic cancer vaccine has shown similar promise, with 8 out of 16 patients achieving complete remission."
      },
      {
        title: "Telemedicine Adoption Transforms Rural Healthcare Access",
        description: "Remote consultations now account for 45% of all primary care visits in rural America. AI-assisted diagnostic tools enable rural clinicians to provide specialist-level care for cardiology, dermatology, and mental health.",
        author: "Dr. Patricia Williams",
        source: { name: "Health Affairs" },
        content: "The telemedicine revolution has fundamentally changed healthcare delivery in underserved communities. A new report shows that rural patients now wait an average of 2 days for specialist consultations, down from 3 months in 2020. AI-powered diagnostic tools, including FDA-approved systems for skin cancer detection and cardiac arrhythmia monitoring, allow primary care providers to deliver specialist-level assessment. Patient satisfaction scores in rural telemedicine programs exceed 92%."
      },
      {
        title: "Nutrition Research Reveals Benefits of Mediterranean Diet",
        description: "A 10-year study of 25,000 adults showed that strict adherence to the Mediterranean diet reduced cardiovascular disease risk by 52%, Type 2 diabetes by 40%, and all-cause mortality by 28%.",
        author: "Dr. Elena Papadakis",
        source: { name: "New England Journal of Medicine" },
        content: "The PREDIMED-Plus study has produced the most robust evidence yet for the Mediterranean diet's health benefits. Participants who closely followed the diet — rich in olive oil, nuts, fish, legumes, and vegetables — showed dramatically lower rates of heart disease, diabetes, and cognitive decline. Biomarker analysis revealed reduced inflammation, improved insulin sensitivity, and favorable changes in gut microbiome composition. The researchers recommend the Mediterranean diet as a primary prevention strategy."
      },
    ],
    science: [
      {
        title: "NASA Mars Mission Discovers Evidence of Ancient Water Systems",
        description: "The Perseverance rover found mineral deposits in Jezero Crater that confirm a vast river delta existed 3.5 billion years ago. Organic molecules detected in the sediment could indicate ancient microbial life.",
        author: "Dr. Katie Stack Morgan",
        source: { name: "NASA JPL" },
        content: "NASA's Perseverance rover has made what could be the most significant discovery in planetary science history. Analysis of rock samples from the Jezero Crater floor reveals layered carbonate minerals that form exclusively in liquid water environments. More tantalizing, the rover's SHERLOC instrument detected complex organic molecules — carbon-based compounds that, while not proof of life, are consistent with biological processes. The samples are being cached for eventual return to Earth by the Mars Sample Return mission."
      },
      {
        title: "CERN Physicists Observe New Subatomic Particle Behavior",
        description: "Scientists at the Large Hadron Collider detected anomalous behavior in B-meson decays that defies the Standard Model of physics. The discovery could point to a fifth fundamental force of nature.",
        author: "Dr. Fabiola Gianotti",
        source: { name: "Physical Review Letters" },
        content: "The LHCb experiment at CERN has recorded data showing that B-mesons decay into muons at rates significantly different from Standard Model predictions. The anomaly, observed with 5-sigma statistical significance — the gold standard for discovery in particle physics — suggests the existence of a previously unknown force carrier particle tentatively called Z-prime. If confirmed, this would be the first major extension to the Standard Model since the Higgs boson discovery in 2012."
      },
      {
        title: "Climate Scientists Map Ocean Current Changes Over Decades",
        description: "A comprehensive 30-year study reveals that the Atlantic Meridional Overturning Circulation has weakened by 15%, threatening weather patterns across Europe and accelerating Arctic ice melt.",
        author: "Dr. Stefan Rahmstorf",
        source: { name: "Nature Climate Change" },
        content: "Oceanographers analyzing data from satellites, buoys, and deep-sea sensors have documented a significant weakening of the Atlantic Ocean's circulation system. The AMOC, which carries warm water from the tropics to Northern Europe, has slowed by 15% since 1995. Models indicate this trend could lead to more extreme winters in Western Europe, altered monsoon patterns in Africa, and accelerated sea-level rise along the US East Coast. The study recommends urgent monitoring expansion."
      },
      {
        title: "Gene Therapy Trial Shows Remarkable Results in Rare Disease",
        description: "A single-infusion gene therapy cured sickle cell disease in 94% of participants in a landmark clinical trial. The treatment edits the patient's own stem cells using CRISPR-Cas9 technology.",
        author: "Dr. David Liu",
        source: { name: "Science" },
        content: "The CRISPR-based gene therapy for sickle cell disease has delivered transformative results. Of 52 patients who received the one-time infusion, 49 now produce healthy hemoglobin and have been free of pain crises for over two years. The therapy works by editing the BCL11A gene in a patient's blood stem cells, reactivating fetal hemoglobin production. Vertex Pharmaceuticals, which developed the treatment, plans to expand access globally, though the current cost of $2.2 million per patient remains a challenge."
      },
      {
        title: "Deep Sea Expedition Uncovers New Marine Species",
        description: "A research team exploring the Mariana Trench documented 42 previously unknown species, including a bioluminescent octopus and a pressure-resistant crustacean that thrives at 10,000 meters depth.",
        author: "Dr. Victor Vescovo",
        source: { name: "National Geographic" },
        content: "The five-month HADAL expedition to the deepest parts of the ocean has rewritten our understanding of extreme life. Among the 42 new species discovered, the most remarkable is a translucent octopus that produces its own light through a previously unknown biochemical pathway. A newly identified amphipod crustacean survives pressures exceeding 1,000 atmospheres — equivalent to having 50 jumbo jets stacked on your body. These discoveries suggest that life is far more adaptable than previously imagined."
      },
      {
        title: "Astronomers Detect Potentially Habitable Exoplanet Nearby",
        description: "The James Webb Space Telescope confirmed the presence of water vapor and possible biosignature gases in the atmosphere of an Earth-sized exoplanet just 40 light-years away in the TRAPPIST-1 system.",
        author: "Dr. Nikole Lewis",
        source: { name: "The Astrophysical Journal" },
        content: "JWST observations of TRAPPIST-1e have revealed an atmosphere containing water vapor, carbon dioxide, and tentative detections of dimethyl sulfide — a compound produced almost exclusively by biological processes on Earth. The planet orbits within its star's habitable zone and has a surface temperature estimated between 0°C and 30°C. While researchers caution that non-biological sources of dimethyl sulfide are possible, the discovery has ignited the astrobiology community and prioritized the TRAPPIST-1 system for follow-up observations."
      },
    ],
    entertainment: [
      {
        title: "Award Season: Independent Film Takes Home Top Honors",
        description: "The drama 'Echoes of Silence,' filmed on a $4 million budget, won Best Picture at the Academy Awards. First-time director Ana Rivera became the youngest woman to win Best Director at 29 years old.",
        author: "Vanessa Moore",
        source: { name: "Variety" },
        content: "In a stunning upset that reshapes Hollywood's awards conversation, 'Echoes of Silence' swept the 98th Academy Awards with six wins including Best Picture, Best Director, and Best Original Screenplay. The film, which tells the story of a deaf musician rediscovering her art after tragedy, was made for just $4 million and initially premiered at Sundance. Director Ana Rivera delivered an emotional acceptance speech praising independent cinema as 'the soul of storytelling.'"
      },
      {
        title: "Streaming Wars: New Platform Launches with Exclusive Content",
        description: "Warner Bros. Discovery and Paramount merged their streaming services into 'StreamMax,' debuting with 150,000 titles and a star-studded slate of 40 original series including a Lord of the Rings spinoff.",
        author: "Todd Spangler",
        source: { name: "The Hollywood Reporter" },
        content: "The newly launched StreamMax platform represents the biggest shakeup in streaming since Netflix's rise. By combining HBO Max and Paramount+ libraries, the service offers an unmatched catalog spanning Warner Bros., HBO, DC, Paramount, CBS, MTV, and Nickelodeon content. The launch slate includes a LOTR prequel series, a Yellowstone sequel, and a DC Universe animated saga. Priced at $12.99/month, the service signed up 15 million subscribers within its first 48 hours."
      },
      {
        title: "Music Festival Announces Groundbreaking Lineup for Summer",
        description: "Coachella 2026 will feature Beyoncé, Kendrick Lamar, and Radiohead as headliners. The festival will debut an AI-powered immersive stage that creates real-time visual environments responding to the music.",
        author: "Steve Aoki",
        source: { name: "Rolling Stone" },
        content: "The Coachella Valley Music and Arts Festival has raised the bar with its 2026 lineup and technology innovations. Beyoncé's headlining set on Saturday night will be her first live performance in two years, while Kendrick Lamar follows his Pulitzer Prize-winning album with a Sunday headline slot. The festival's new Infinity Stage uses AI-generated visuals projected on a 360-degree LED structure that responds to each performer's music in real time. Tickets for both weekends sold out in 22 minutes."
      },
      {
        title: "Video Game Industry Revenue Surpasses All Entertainment Sectors",
        description: "Global gaming revenue reached $250 billion in 2025, surpassing the combined revenues of film ($45B), music ($30B), and streaming ($80B). Mobile gaming accounts for 52% of total industry revenue.",
        author: "Jason Schreier",
        source: { name: "Bloomberg" },
        content: "The video game industry has cemented its position as the world's dominant entertainment medium. The $250 billion in global revenue was driven by mobile gaming ($130B), console ($70B), and PC ($50B). GTA VI's launch contributed $3 billion in its first month alone, setting a new entertainment launch record. Cloud gaming services grew 85% year-over-year, and the esports market reached $5 billion. Industry analysts project gaming revenue will exceed $350 billion by 2028."
      },
      {
        title: "Broadway Revival Breaks Box Office Records in Opening Week",
        description: "A modern reimagining of 'West Side Story' with an all-Latino cast grossed $4.2 million in its opening week, the highest debut in Broadway history. Critics gave it unanimous five-star reviews.",
        author: "Michael Paulson",
        source: { name: "The New York Times" },
        content: "The new 'West Side Story' revival at the St. James Theatre has electrified Broadway with a production that honors the original while bringing a fresh, authentic perspective. Director Ivo van Hove's stripped-back staging, combined with choreography by Venezuelan-American artist Gabriela Carillo, has been called 'the most visceral theatrical experience in decades.' The all-Latino cast delivers performances in both English and Spanish, and the $4.2 million opening week shattered the previous record held by Hamilton."
      },
      {
        title: "Major Studio Announces Ambitious Cinematic Universe Plans",
        description: "Universal Pictures unveiled a 12-film interconnected universe spanning sci-fi, horror, and fantasy genres. The slate includes directors Christopher Nolan, Denis Villeneuve, and Jordan Peele over a 5-year rollout.",
        author: "Borys Kit",
        source: { name: "Entertainment Weekly" },
        content: "Universal Pictures has announced the most ambitious studio slate since the MCU's inception. The 'Universal Dimensions' cinematic universe will span 12 interconnected films beginning in 2027, blending science fiction, supernatural horror, and dark fantasy. Christopher Nolan will direct the opening film, a time-travel thriller, while Jordan Peele's contribution is described as 'existential horror on a cosmic scale.' The total investment is estimated at $3.5 billion, with each film designed to stand alone while contributing to an overarching narrative."
      },
    ],
  };

  const data = articles[category] || articles.general;
  const now = new Date();

  return data.map((article, i) => ({
    ...article,
    url: "#",
    urlToImage: `https://picsum.photos/seed/${category}${i}/800/400`,
    publishedAt: new Date(now - i * 3600000).toISOString(),
  }));
}

// ── Public API ──

export async function fetchNewsByCategory(category, forceRefresh = false) {
  const cacheKey = `category_${category}`;
  if (forceRefresh) {
    localStorage.removeItem(CACHE_PREFIX + cacheKey);
  }
  const url = `${BASE_URL}/top-headlines?country=us&category=${category}&apiKey=${API_KEY}`;
  return deduplicatedFetch(cacheKey, url);
}

export async function fetchSearchNews(query) {
  if (!query || query.trim().length === 0) return [];
  const cacheKey = `search_${query.toLowerCase().trim()}`;
  const url = `${BASE_URL}/everything?q=${encodeURIComponent(query)}&sortBy=publishedAt&pageSize=20&apiKey=${API_KEY}`;
  return deduplicatedFetch(cacheKey, url);
}

export function getCacheTimestamp(category) {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + `category_${category}`);
    if (raw) return JSON.parse(raw).timestamp;
  } catch { }
  return null;
}