const SITE_DATA = {
  // ==========================================
  // 1. GOOGLE WORKSPACE LINKS (Paste URLs here)
  // ==========================================
  googleLinks: {
    // In Google Sheets: File -> Share -> Publish to web -> Embed -> copy the src URL
    financeSheetEmbedUrl: "https://docs.google.com/spreadsheets/d/e/YOUR_SHEET_ID/pubhtml?widget=true&headers=false",
    financeSheetDirectUrl: "https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit",
    sharedDriveUrl: "https://drive.google.com/drive/folders/YOUR_FOLDER_ID",
    generalJoinFormUrl: "https://docs.google.com/forms/d/e/YOUR_JOIN_FORM_ID/viewform?embedded=true",
    suggestionFormUrl: "https://docs.google.com/forms/d/e/YOUR_SUGGESTION_FORM_ID/viewform?embedded=true"
  },

  // ==========================================
  // 2. FINANCE & BUDGET OVERVIEW
  // ==========================================
  finance: {
    academicYear: "2026–2027",
    currentSemester: "Fall 2026",
    yearTotalBudget: "$4,500",
    semesterBudget: "$2,250",
    spentToDate: "$1,180",
    allocations: [
      { category: "Community Garden & Composting", amount: "$850", percentage: 38, color: "#688E26" },
      { category: "Minerva Spring Thrift & Swaps", amount: "$600", percentage: 27, color: "#FAA613" },
      { category: "Rotation Drive & Logistics", amount: "$500", percentage: 22, color: "#F44708" },
      { category: "Workshops, Speakers & Vegan Tastings", amount: "$300", percentage: 13, color: "#E5A4CB" }
    ]
  },

  // ==========================================
  // 3. ABOUT US: TEAM, PAST WORK & CONTACTS
  // ==========================================
  team: [
    {
      name: "Ayu Tseng",
      role: "Co-Lead & Operations",
      city: "San Francisco",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
      shortBio: "Coordinates cross-city initiatives, budget transparency, and student engagement.",
      fullBio: "Passionate about circular campus economies and urban sustainability. Leads the Rotation Drive and works with residential teams to streamline waste sorting across Minerva cities."
    },
    {
      name: "Jade (M23) & Nele (M23)",
      role: "Carbon & Travel Research Leads",
      city: "Berlin / Global",
      photo: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&q=80",
      shortBio: "Researches flight emissions, Atmosfair rankings, and low-carbon student travel.",
      fullBio: "Compiled Minerva's flight footprint benchmarks and Atmosfair offset guides to help students cut aviation emissions during global rotations."
    },
    {
      name: "Ariane, Fju & Tessa",
      role: "Education & Media Curators",
      city: "Global",
      photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80",
      shortBio: "Curates climate literature, documentaries, and systems-thinking resources.",
      fullBio: "Curates the Collective's reading lists, film screenings, and NS50-aligned food systems guides to empower Minervans with actionable climate science."
    }
  ],

  pastExperiences: [
    {
      title: "Berlin–SF Aviation Footprint Audit",
      date: "2025",
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80",
      description: "Calculated that a single student's rotation flights emit ~26.75 tons of CO2—nearly double the annual US per-capita average—sparking our low-carbon flight booking guide."
    },
    {
      title: "Zero-Waste Rotation Kickoff",
      date: "Spring 2026",
      image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&q=80",
      description: "Recovered over 140 kg of kitchenware, bedding, and winter coats from graduating cohorts in San Francisco and Berlin for incoming students."
    },
    {
      title: "Plant-Based Rotation Potluck",
      date: "Fall 2026",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
      description: "Hosted a student-led vegan cooking night showcasing affordable local ingredients in San Francisco and Tokyo."
    }
  ],

  contacts: [
    {
      department: "General Inquiries & Partnerships",
      person: "Collective Leadership",
      email: "sustainability@minerva.edu",
      reason: "Collaborations, external speakers, and cross-university climate network."
    },
    {
      department: "Low-Carbon Travel & Offset Database",
      person: "Fade & Nele (Travel Working Group)",
      email: "jade@minerva.kgi.edu / nele.merholz@minerva.kgi.edu",
      reason: "Suggesting verified offset organizations or route-planning tips."
    },
    {
      department: "Plant-Based Transition & Cultural Support",
      person: "Plant-Based Peer Mentor",
      email: "tnp_ha@minerva.kgi.edu",
      reason: "Advice on transitioning to vegan/vegetarian diets, nutrition, or navigating family conversations."
    }
  ],

  // ==========================================
  // 4. ACTIVITIES (Carousel + Deep-Dive Pages)
  // ==========================================
  pastActivitySlides: [
    {
      title: "San Francisco Rooftop Herb & Compost Workshop",
      caption: "Students built modular planter boxes and set up residence-hall compost caddies.",
      image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=1000&q=80"
    },
    {
      title: "Berlin Clothes Swap & Mending Night",
      caption: "Over 95 garments swapped and repaired instead of bought new.",
      image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1000&q=80"
    },
    {
      title: "Tokyo Urban Foraging & Zero-Waste Bento Walk",
      caption: "Exploring local package-free grocers and seasonal plant-based street food.",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1000&q=80"
    }
  ],

  currentActivities: [
    {
      id: "community-garden",
      title: "Community Garden",
      status: "Ongoing",
      location: "SF Residence Courtyard & Partner Urban Plot",
      time: "Saturdays, 10:00 AM – 12:30 PM",
      duration: "2.5 Hours (Weekly)",
      budget: "$850 / semester",
      goal: "Grow 50+ lbs of fresh herbs and leafy greens for student communal dinners while diverting 100% of residence food scraps into nutrient-rich compost.",
      description: "Hands-on urban gardening sessions where Minervans learn soil health, companion planting, and closed-loop composting.",
      prepared: [
        "Organic heirloom seeds, soil & cedar planter beds",
        "Gardening gloves, trowels, and watering cans",
        "Vegan iced matcha & freshly baked oat bars for volunteers"
      ],
      formEmbedUrl: "https://docs.google.com/forms/d/e/YOUR_GARDEN_FORM_ID/viewform?embedded=true",
      formDirectUrl: "https://docs.google.com/forms/d/YOUR_GARDEN_FORM_ID/viewform"
    },
    {
      id: "minerva-spring-thrift",
      title: "Minerva Spring Thrift",
      status: "Planned (Spring 2027)",
      location: "Main Residence Hall Lounge (SF & Berlin)",
      time: "April 18, 2027 • 1:00 PM – 5:00 PM",
      duration: "4 Hours",
      budget: "$600",
      goal: "Keep 300+ clothing items and accessories in circulation among students and raise funds for local climate justice nonprofits.",
      description: "A curated pop-up thrift market and clothing swap featuring student-donated outfits, live upcycling/sewing stations, and zero-cost swap tokens.",
      prepared: [
        "Clothing racks, hangers, full-length mirrors & garment steamer",
        "DIY sashiko mending & patching station",
        "Plant-based snacks & sparkling teas"
      ],
      formEmbedUrl: "https://docs.google.com/forms/d/e/YOUR_THRIFT_FORM_ID/viewform?embedded=true",
      formDirectUrl: "https://docs.google.com/forms/d/YOUR_THRIFT_FORM_ID/viewform"
    },
    {
      id: "rotation-drive",
      title: "Rotation Drive",
      status: "Active End-of-Term",
      location: "All Rotation Residence Halls (SF, Tokyo, Buenos Aires, Berlin)",
      time: "Final Week of Each Semester",
      duration: "5-Day Collection & Handoff Window",
      budget: "$500",
      goal: "Eliminate end-of-semester move-out waste by passing appliances, hangers, kitchenware, and adapters directly to the incoming cohort.",
      description: "Before flying to your next rotation city, drop off clean, reusable household items at designated hall stations. Incoming students claim items free of charge.",
      prepared: [
        "Labeled sorting bins (Kitchenware, Bedding, Electronics, Stationery)",
        "Digital inventory Google Sheet updated live by volunteers",
        "Sanitizing wipes & storage totes"
      ],
      formEmbedUrl: "https://docs.google.com/forms/d/e/YOUR_ROTATION_FORM_ID/viewform?embedded=true",
      formDirectUrl: "https://docs.google.com/forms/d/YOUR_ROTATION_FORM_ID/viewform"
    }
  ],

  // ==========================================
  // 5. SUSTAINABILITY BEYOND MINERVA (Journal)
  // ==========================================
  journalArticles: [
    {
      id: "climate-news-hub",
      category: "Climate News",
      tag: "Rolling Updates",
      date: "Updated Dec 2026",
      title: "How Minervans Can Stay Informed Without Doomscrolling",
      summary: "Curated global climate journalism—from subaltern activist voices on Democracy Now! to rigorous data briefings from Carbon Brief and Nature.",
      content: `
        <h4>Top Curated Climate News Outlets</h4>
        <ul>
          <li><strong>Democracy Now!:</strong> Daily independent journalism highlighting frontline activists and global climate justice perspectives (10-minute daily headlines available).</li>
          <li><strong>Carbon Brief:</strong> Deep-dive, data-driven briefings and newsletters on climate science and energy policy.</li>
          <li><strong>Nature & NASA Global Climate Change:</strong> Peer-reviewed research and real-time planetary vital signs.</li>
          <li><strong>Deutsche Welle (DW) & Weltspiegel:</strong> High-quality European and international environmental reporting (English & German).</li>
          <li><strong>BBC Africa & BBC Earth:</strong> Regional climate impacts across Africa and global biodiversity coverage.</li>
        </ul>
      `
    },
    {
      id: "careers-sustainability",
      category: "Careers in Sustainability",
      tag: "Career & Alumni",
      date: "Updated Dec 2026",
      title: "Breaking Into Climate Careers (Or Making Any Career Climate-Positive)",
      summary: "Job boards, incubators like Youth Sustainable Impacts, and how engineers, designers, and policymakers drive climate solutions.",
      content: `
        <h4>Climate Job Boards & Newsletters</h4>
        <ul>
          <li><strong>Climate.careers:</strong> Roles aligned with Project Drawdown solutions (strong Bay Area & global listings + events tab).</li>
          <li><strong>Ed's Clean Energy & Sustainability Jobs List & Green Jobs Network:</strong> Premier curations for clean energy, ESG, and policy roles.</li>
          <li><strong>Sustainable Career Pathways:</strong> Comprehensive directory for networking, conferences, and education.</li>
          <li><strong>Josh's Water Jobs:</strong> Dedicated global water-security and hydrology careers.</li>
          <li><strong>Jobverde & Nachhaltige Jobs:</strong> Top German-language boards for your Berlin rotation.</li>
        </ul>
        <h4>Incubators & Fellowships</h4>
        <ul>
          <li><strong>Youth Sustainable Impacts (YSI Global):</strong> Climate startup incubator (Apply by January).</li>
          <li><strong>Youth Climate Leaders & Amazon Summer School:</strong> Applied leadership and green innovation programs.</li>
          <li><strong>Communities:</strong> Join <em>Earthpreneurs</em> and <em>Effective Environmentalism</em> to connect entrepreneurship and high-impact altruism with climate action.</li>
        </ul>
      `
    },
    {
      id: "daily-life-tips",
      category: "Daily Life Tips",
      tag: "Practical Habits",
      date: "Updated Dec 2026",
      title: "Digital, Banking & Tech Upgrades for Intentional Student Living",
      summary: "Switch your search engine to Ecosia, evaluate ethical banking beyond mega-banks, and extend the lifespan of your laptop.",
      content: `
        <h4>1. Browsing & Conscious Online Habits</h4>
        <ul>
          <li><strong>Ecosia:</strong> Uses ad revenue to plant trees worldwide (whitelist it on your AdBlocker so clicks fund reforestation).</li>
          <li><strong>Tab for a Cause:</strong> Turns every new browser tab into micro-donations for vetted environmental charities.</li>
        </ul>
        <h4>2. Ethical Banking</h4>
        <p>Many students default to large commercial banks that heavily finance fossil fuels. Explore the <strong>Global Alliance for Banking on Values (GABV)</strong> map or sustainability-focused banks like <strong>Aspiration</strong> when opening accounts.</p>
        <h4>3. Sustainable Tech (Buying Less & Repairing More)</h4>
        <ul>
          <li><strong>Rule #1:</strong> The most sustainable laptop is the one you already own—keep devices running as long as possible.</li>
          <li><strong>Repairability & Ethics:</strong> Check <strong>Fairphone</strong> (modular, conflict-free), <strong>System76</strong> (Linux-ready, easy to repair), <strong>HP Elite Dragonfly</strong> (high repairability + ocean-bound plastics), and <strong>Apple</strong> (100% renewable operations goal, though monitor supply-chain labor reports).</li>
        </ul>
      `
    },
    {
      id: "vegan-vegetarian-guide",
      category: "Vegan & Vegetarian Diets",
      tag: "Food & Rotation Cities",
      date: "Updated Dec 2026",
      title: "Plant-Based Eating Across Rotation Cities: Benefits, Tips & Local Gems",
      summary: "Why shifting away from meat fights climate change and world hunger, essential supplements (B12, D3, Iron), and city-by-city dining.",
      content: `
        <h4>Why Cut Down on Meat?</h4>
        <p>As covered in Minerva's <strong>NS50 (Lesson 3.1)</strong>, shifting crops from feeding livestock to feeding people directly is one of the highest-impact ways to combat world hunger, slash agricultural water footprints, and cut greenhouse gases. Even being <strong>flexitarian</strong> (plant-based 5 days a week) makes a measurable difference.</p>
        <h4>Health & Transition Essentials</h4>
        <ul>
          <li><strong>Non-Negotiable Supplements:</strong> Take <strong>Vitamin B12, D3, and Iron</strong> if eating fully plant-based.</li>
          <li><strong>Go Slow & Prioritize Wellbeing:</strong> Transition gradually, avoid restrictive raw diets, and never compromise recovery if you have a history of disordered eating.</li>
          <li><strong>Creators to Follow:</strong> <em>Pick Up Limes</em> (registered dietitian), <em>Cheap Lazy Vegan</em>, <em>Healthy Crazy Cool</em>, <em>Mina Rome</em> (Berlin), and <em>Loud Noodles</em> (Seoul).</li>
        </ul>
        <h4>Recommended Spots: Rotation Cities & Global</h4>
        <ul>
          <li><strong>San Francisco:</strong> Wildseed (Mission), Gracias Madre, Shizen (vegan sushi), and Alemany Farmers' Market for cheap produce.</li>
          <li><strong>Tokyo:</strong> T's TanTan (Tokyo Station vegan ramen), Ain Soph. Ripple (Shinjuku), and traditional <em>Shojin Ryori</em> Buddhist temple cuisine.</li>
          <li><strong>Buenos Aires:</strong> Artemisia (Palermo), Buenos Aires Verde, and traditional <em>empanadas de humita</em> (corn) or <em>fugazzeta</em> (vegetarian).</li>
          <li><strong>Berlin:</strong> Brammibal's Donuts, 1990 Vegan Living (Friedrichshain), and local Turkish markets for fresh falafel and hummus.</li>
          <li><strong>Global Staples:</strong> Indian <em>Dal Tadka & Chana Masala</em>, Ethiopian <em>Misir Wot</em>, Mediterranean <em>Mujadara</em>, and Mexican black bean tacos.</li>
        </ul>
      `
    },
    {
      id: "recommended-readings",
      category: "Recommended Readings",
      tag: "Library & Media",
      date: "Updated Dec 2026",
      title: "The Collective's Essential Books, Papers, Documentaries & Talks",
      summary: "Member-curated library covering climate science, systemic solutions, economics, and environmental justice.",
      content: `
        <h4>Books on the Crisis & Solutions</h4>
        <ul>
          <li><strong>Project Drawdown (Paul Hawken):</strong> The most comprehensive ranked plan of real-world solutions to reverse global warming.</li>
          <li><strong>Sustainable Energy – Without the Hot Air (David MacKay):</strong> Free online quantitative breakdown of renewable energy math.</li>
          <li><strong>The Sixth Extinction (Elizabeth Kolbert) & Silent Spring (Rachel Carson):</strong> Foundational ecological classics.</li>
          <li><strong>The Uninhabitable Earth (David Wallace-Wells) & No One Is Too Small to Make a Difference (Greta Thunberg).</strong></li>
        </ul>
        <h4>Research Papers & Reports</h4>
        <ul>
          <li><strong>IPCC Special Reports:</strong> The gold-standard scientific consensus on 1.5°C warming pathways.</li>
          <li><strong>What a Waste 2.0 (World Bank):</strong> Global urban solid waste projections through 2050.</li>
          <li><strong>Psychology of Meat Consumption:</strong> Research on the "4 Ns" of the meat paradox (Nice, Normal, Natural, Necessary).</li>
        </ul>
        <h4>Documentaries, Talks & Podcasts</h4>
        <ul>
          <li><strong>Films:</strong> <em>Chasing Ice</em>, <em>Chasing Coral</em>, <em>Before the Flood</em>, <em>Ice on Fire</em>, <em>Forks Over Knives</em>, <em>Food, Inc.</em>, <em>Okja</em>, and <em>The Corporation</em>.</li>
          <li><strong>Talks:</strong> Jan Gehl (<em>Cities for People</em>), Carolyn Steel (<em>How Food Shapes Our Cities</em>), Majora Carter (<em>Greening the Ghetto</em>), and William Nordhaus on climate economics.</li>
        </ul>
      `
    }
  ]
};
