const SITE_DATA = {
  googleLinks: {
    financeSheetEmbedUrl: "https://docs.google.com/spreadsheets/d/e/YOUR_SHEET_ID/pubhtml?widget=true&headers=false",
    financeSheetDirectUrl: "https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit",
    generalJoinFormUrl: "https://docs.google.com/forms/d/e/YOUR_JOIN_FORM_ID/viewform?embedded=true",
    suggestionFormUrl: "https://docs.google.com/forms/d/e/YOUR_SUGGESTION_FORM_ID/viewform?embedded=true"
  },

  finance: {
    academicYear: "2026–2027",
    currentSemester: "Fall 2026",
    yearTotalBudget: "$4,500",
    semesterBudget: "$2,250",
    spentToDate: "$1,180",
    allocations: [
      { category: "Community Garden & Composting", amount: "$850", percentage: 38, color: "#688E26" },
      { category: "Minerva Spring Thrift", amount: "$600", percentage: 27, color: "#FAA613" },
      { category: "Rotation Drive & Logistics", amount: "$500", percentage: 22, color: "#F44708" },
      { category: "Workshops & Vegan Tastings", amount: "$300", percentage: 13, color: "#E5A4CB" }
    ]
  },

  team: [
    {
      initials: "AT",
      name: "Ayu Tseng",
      role: "Co-Lead & Operations",
      city: "San Francisco",
      bio: "Coordinates cross-city initiatives, end-of-term rotation drives, and student engagement."
    },
    {
      initials: "M2",
      name: "Member 2 (Edit Name)",
      role: "Finance & Transparency Lead",
      city: "San Francisco",
      bio: "Manages semester budgets, expense tracking, and grant allocations across chapters."
    },
    {
      initials: "M3",
      name: "Member 3 (Edit Name)",
      role: "Community Garden Coordinator",
      city: "San Francisco",
      bio: "Leads weekly planting sessions, soil care, and residence hall composting systems."
    },
    {
      initials: "M4",
      name: "Member 4 (Edit Name)",
      role: "Thrift & Circularity Lead",
      city: "Berlin",
      bio: "Organizes Minerva Spring Thrift, visible mending workshops, and clothing swaps."
    },
    {
      initials: "M5",
      name: "Member 5 (Edit Name)",
      role: "Low-Carbon Travel Lead",
      city: "Buenos Aires",
      bio: "Researches low-emission flight routes, overland rail transit, and verified offsets."
    },
    {
      initials: "M6",
      name: "Member 6 (Edit Name)",
      role: "Plant-Based & Food Systems Lead",
      city: "Tokyo",
      bio: "Curates vegan/vegetarian city guides and hosts communal plant-based dinners."
    },
    {
      initials: "M7",
      name: "Member 7 (Edit Name)",
      role: "Journal & Outreach Editor",
      city: "Global",
      bio: "Edits Beyond Minerva articles, alumni career interviews, and curated reading lists."
    }
  ],

  pastExperiences: [
    {
      date: "2025",
      title: "Rotation Flight Footprint Audit",
      description: "Measured that a student’s rotation flights emit ~26.75 tons of CO₂—nearly double an average US citizen's annual emissions—creating our low-carbon flight booking guide."
    },
    {
      date: "Spring 2026",
      title: "Zero-Waste Rotation Kickoff",
      description: "Recovered over 140 kg of kitchenware, hangers, bedding, and winter coats from departing cohorts for incoming students."
    },
    {
      date: "Fall 2026",
      title: "Plant-Based Rotation Potluck",
      description: "Hosted student-led vegan cooking nights in San Francisco and Tokyo showcasing affordable, locally sourced ingredients."
    }
  ],

  contacts: [
    {
      topic: "General Inquiries & Partnerships",
      person: "Collective Leadership",
      email: "sustainability@minerva.edu",
      reason: "Collaborations, guest speakers, and cross-university student club partnerships."
    },
    {
      topic: "Low-Carbon Travel & Offsets",
      person: "Fade & Nele (Travel Working Group)",
      email: "jade@minerva.kgi.edu / nele.merholz@minerva.kgi.edu",
      reason: "Flight emission questions, route planning, or suggesting verified offset organizations."
    },
    {
      topic: "Plant-Based Diet & Cultural Support",
      person: "Plant-Based Peer Mentor",
      email: "tnp_ha@minerva.kgi.edu",
      reason: "Advice on transitioning to vegan/vegetarian diets, nutrition, or navigating family conversations."
    }
  ],

  pastActivitySlides: [
    {
      tag: "San Francisco",
      title: "Rooftop Herb & Compost Workshop",
      caption: "Students built modular cedar planter boxes and set up residence-hall compost caddies."
    },
    {
      tag: "Berlin",
      title: "Clothes Swap & Mending Night",
      caption: "Over 95 garments swapped and repaired instead of discarded."
    },
    {
      tag: "Tokyo",
      title: "Zero-Waste Bento & Market Walk",
      caption: "Explored package-free local grocers and seasonal plant-based street food."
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
      goal: "Grow 50+ lbs of fresh herbs and leafy greens for student communal dinners while composting 100% of residence food scraps.",
      description: "Weekly hands-on gardening sessions covering soil health, companion planting, and closed-loop residence composting.",
      prepared: [
        "Organic heirloom seeds, potting soil, and cedar planter beds",
        "Gardening gloves, trowels, and watering cans",
        "Vegan iced matcha and freshly baked oat bars for volunteers"
      ],
      formEmbedUrl: "https://docs.google.com/forms/d/e/YOUR_GARDEN_FORM_ID/viewform?embedded=true",
      formDirectUrl: "https://docs.google.com/forms/d/e/YOUR_GARDEN_FORM_ID/viewform"
    },
    {
      id: "minerva-spring-thrift",
      title: "Minerva Spring Thrift",
      status: "Planned (Spring 2027)",
      location: "Main Residence Lounge (SF & Berlin)",
      time: "April 18, 2027 • 1:00 PM – 5:00 PM",
      duration: "4 Hours",
      budget: "$600",
      goal: "Keep 300+ clothing items in student circulation and raise funds for local climate justice nonprofits.",
      description: "Pop-up campus thrift market and clothing swap with live mending/sewing stations and zero-cost swap tokens.",
      prepared: [
        "Clothing racks, hangers, mirrors, and garment steamer",
        "DIY sashiko mending and patching kits",
        "Plant-based snacks and iced herbal tea"
      ],
      formEmbedUrl: "https://docs.google.com/forms/d/e/YOUR_THRIFT_FORM_ID/viewform?embedded=true",
      formDirectUrl: "https://docs.google.com/forms/d/e/YOUR_THRIFT_FORM_ID/viewform"
    },
    {
      id: "rotation-drive",
      title: "Rotation Drive",
      status: "End-of-Semester",
      location: "All Rotation Halls (SF, Tokyo, Buenos Aires, Berlin)",
      time: "Final Week of Every Semester",
      duration: "5-Day Collection & Handoff",
      budget: "$500",
      goal: "Eliminate move-out waste by passing appliances, hangers, and cookware directly to the incoming cohort.",
      description: "Drop off clean, reusable household items at residence collection stations before flying to your next rotation city.",
      prepared: [
        "Labeled sorting bins (Kitchenware, Bedding, Electronics, Stationery)",
        "Live inventory spreadsheet maintained by student volunteers",
        "Sanitizing wipes and storage totes"
      ],
      formEmbedUrl: "https://docs.google.com/forms/d/e/YOUR_ROTATION_FORM_ID/viewform?embedded=true",
      formDirectUrl: "https://docs.google.com/forms/d/e/YOUR_ROTATION_FORM_ID/viewform"
    }
  ],

  journalArticles: [
    {
      category: "Climate News",
      date: "Rolling Updates",
      title: "Quality Climate Journalism Without Doomscrolling",
      summary: "Trusted global news outlets covering climate science, frontline activism, and energy policy.",
      content: `
        <h4>Recommended Outlets</h4>
        <ul>
          <li><strong>Democracy Now!:</strong> Independent daily reporting interviewing frontline climate activists (10-minute headline summaries available).</li>
          <li><strong>Carbon Brief:</strong> Data-driven briefings and newsletters on climate science and energy policy.</li>
          <li><strong>Nature & NASA Global Climate Change:</strong> Peer-reviewed findings and live planetary indicators.</li>
          <li><strong>Deutsche Welle (DW) & Weltspiegel:</strong> International environmental reporting in English and German.</li>
          <li><strong>BBC Africa & BBC Earth:</strong> Regional climate reporting and biodiversity stories.</li>
        </ul>
      `
    },
    {
      category: "Careers in Sustainability",
      date: "Career & Alumni",
      title: "Careers in Sustainability (And Making Any Role Climate-Positive)",
      summary: "Curated job boards, climate startup incubators, and fellowships for students across all majors.",
      content: `
        <h4>Job Boards & Newsletters</h4>
        <ul>
          <li><strong>Climate.careers:</strong> Roles aligned with Project Drawdown solutions (Bay Area & global).</li>
          <li><strong>Ed's Clean Energy & Sustainability Jobs List / Green Jobs Network:</strong> Clean energy, ESG, and policy roles.</li>
          <li><strong>Sustainable Career Pathways:</strong> Comprehensive directory for networking, conferences, and education.</li>
          <li><strong>Josh's Water Jobs:</strong> Hydrology and water-security careers.</li>
          <li><strong>Jobverde & Nachhaltige Jobs:</strong> German sustainability job boards for Berlin rotation.</li>
        </ul>
        <h4>Programs & Communities</h4>
        <ul>
          <li><strong>Youth Sustainable Impacts (YSI Global):</strong> Climate startup incubator (January deadline).</li>
          <li><strong>Youth Climate Leaders & Amazon Summer School:</strong> Applied sustainability leadership programs.</li>
          <li><strong>Groups:</strong> <em>Earthpreneurs</em> and <em>Effective Environmentalism</em>.</li>
        </ul>
      `
    },
    {
      category: "Daily Life Tips",
      date: "Practical Habits",
      title: "Everyday Upgrades: Browsing, Banking & Repairable Tech",
      summary: "Simple switches in how you search the web, choose a bank, and extend laptop lifespans.",
      content: `
        <h4>Browsing & Shopping</h4>
        <ul>
          <li><strong>Ecosia:</strong> Search engine that uses ad profits to plant trees (whitelist on your AdBlocker).</li>
          <li><strong>Tab for a Cause:</strong> Turns new browser tabs into micro-donations for vetted charities.</li>
        </ul>
        <h4>Ethical Banking</h4>
        <p>Many commercial banks heavily fund fossil fuel expansion. Check the <strong>Global Alliance for Banking on Values (GABV)</strong> or <strong>Aspiration</strong> for value-aligned alternatives.</p>
        <h4>Laptops & Phones</h4>
        <ul>
          <li>Keep your current laptop as long as possible—manufacturing causes the biggest footprint.</li>
          <li>When upgrading, look at repairable and ethical brands like <strong>Fairphone</strong>, <strong>System76</strong> (Linux-friendly), and <strong>HP Elite Dragonfly</strong>.</li>
        </ul>
      `
    },
    {
      category: "Vegan & Vegetarian Diets",
      date: "Food & Rotation Cities",
      title: "Plant-Based Guide: Benefits, Nutrition & Rotation City Spots",
      summary: "Why shifting away from meat helps climate and food security, key supplements, and city recommendations.",
      content: `
        <h4>Why Cut Down on Meat?</h4>
        <p>As discussed in Minerva’s <strong>NS50 (Lesson 3.1)</strong>, shifting crops from livestock feed to direct human food boosts global food availability and slashes water and carbon footprints. Even a <strong>flexitarian</strong> approach (5 plant-based days/week) has major impact.</p>
        <h4>Health & Transition Tips</h4>
        <ul>
          <li><strong>Essential Supplements:</strong> Take <strong>Vitamin B12, D3, and Iron</strong> on a fully plant-based diet.</li>
          <li><strong>Go Gradual:</strong> Transition at your own pace and prioritize your physical and mental health.</li>
          <li><strong>YouTube Guides:</strong> <em>Pick Up Limes</em>, <em>Cheap Lazy Vegan</em>, <em>Mina Rome</em> (Berlin), and <em>Loud Noodles</em> (Seoul).</li>
        </ul>
        <h4>Recommended Restaurants: Rotation Cities & Global</h4>
        <ul>
          <li><strong>San Francisco:</strong> Wildseed, Gracias Madre, Shizen, and Alemany Farmers' Market.</li>
          <li><strong>Tokyo:</strong> T's TanTan (Tokyo Station), Ain Soph. Ripple (Shinjuku), and traditional <em>Shojin Ryori</em>.</li>
          <li><strong>Buenos Aires:</strong> Artemisia, Buenos Aires Verde, and traditional <em>empanadas de humita</em>.</li>
          <li><strong>Berlin:</strong> 1990 Vegan Living, Brammibal's Donuts, and local falafel/hummus spots.</li>
          <li><strong>Global Favorites:</strong> Indian <em>Dal Tadka</em>, Ethiopian <em>Misir Wot</em>, and Mediterranean <em>Mujadara</em>.</li>
        </ul>
      `
    },
    {
      category: "Recommended Readings",
      date: "Curated Library",
      title: "Books, Research Papers, Documentaries & Talks",
      summary: "Member-recommended reading and watch list on climate science, solutions, and food systems.",
      content: `
        <h4>Books</h4>
        <ul>
          <li><strong>Project Drawdown (Paul Hawken):</strong> Ranked, actionable solutions to reverse global warming.</li>
          <li><strong>Sustainable Energy – Without the Hot Air (David MacKay):</strong> Free online quantitative energy guide.</li>
          <li><strong>The Sixth Extinction (Elizabeth Kolbert) & Silent Spring (Rachel Carson).</strong></li>
          <li><strong>The Uninhabitable Earth (David Wallace-Wells) & No One Is Too Small to Make a Difference (Greta Thunberg).</strong></li>
        </ul>
        <h4>Papers & Documentaries</h4>
        <ul>
          <li><strong>Reports:</strong> IPCC 1.5°C Special Report & World Bank <em>What a Waste 2.0</em>.</li>
          <li><strong>Films:</strong> <em>Chasing Ice</em>, <em>Chasing Coral</em>, <em>Before the Flood</em>, <em>Forks Over Knives</em>, <em>Food, Inc.</em>, and <em>Okja</em>.</li>
          <li><strong>TED Talks:</strong> Jan Gehl (<em>Cities for People</em>), Carolyn Steel (<em>How Food Shapes Our Cities</em>), and Majora Carter.</li>
        </ul>
      `
    }
  ]
};
