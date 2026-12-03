// =====================================================================
//  ALL SITE CONTENT LIVES HERE.
//  To update the site: edit the text below, save, commit, push.
//  Rules: keep text inside "quotes"; keep the commas between items.
// =====================================================================

window.CONTENT = {

  // ---------- Show / hide sections (true = visible) ----------
  show: {
    learnings: false,
    writing: false,
  },

  // ---------- Hero (first screen) ----------
  hero: {
    eyebrow: "Operations & Strategy · Program Management",
    headline: "I take on hard problems and build the processes that make them <em>easy.</em>",
    lede: "I'm Rob Liu. For 7 years at Amazon, I've redesigned slow processes, automated the manual work, and launched programs from zero to one.",
  },

  // ---------- About ----------
  about: {
    heading: "9+ years turning complexity into systems that scale.",
    photo: "assets/img/headshot.jpg",
    paragraphs: [
      "I'm an operations and program leader who builds programs from scratch, fixes the processes that slow teams down, and automates the manual work in between — from Kaiser Permanente to AWS to Amazon Leo.",
      "I started in finance (B.S. UC Riverside, MBA Pepperdine), which taught me to spot the inefficiency hiding in the numbers. At AWS I moved from billing analytics into deal operations and led a team across APJ and the Americas. Today at Amazon Leo, I run the global deal framework that cut deal cycle time by 86%.",
      "Outside work, I'm an avid reader, a home cook who loves good food, an investor, and a new dad. I speak English and Mandarin natively.",
    ],
  },

  // ---------- Experience (newest first) ----------
  experience: [
    {
      dates: "May 2024 — Present",
      title: "Technical Business Developer III, Deal Desk Manager (Programs)",
      org: "Amazon Leo",
      summary: "Built and lead the global deal acceleration program for Amazon's satellite broadband business.",
      highlights: [
        "Architected the Seller-led Program across 10 countries (roadmap to 25+), cutting deal cycle time from 144 to 20 days (−86%)",
        "Drove 60% adoption within one year; built AI tooling including an AI assistant for seller support",
        "Owned Director-level programs; authored PRFAQs, business reviews, and leadership reporting (WBR/MBR)",
      ],
      current: true,
    },
    {
      dates: "Aug 2021 — May 2024",
      title: "Technical Business Developer III, Team Lead",
      org: "Amazon Web Services",
      summary: "Led a 4-person team across APJ and the Americas driving revenue and deal velocity for AWS Private Pricing.",
      highlights: [
        "Scaled public sector seller-led mix from 0% to 35% in 18 months",
        "Improved the pricing tool with engineering: ~800 hours saved per year, 28% fewer user errors",
        "Promoted to people manager; grew 2 people to promotion",
      ],
    },
    {
      dates: "Sep 2019 — Aug 2021",
      title: "Senior Sales Analyst, Custom Billing",
      org: "Amazon Web Services",
      summary: "Ran complex billing for large enterprise accounts under custom contracts.",
      highlights: [
        "Built SQL/Excel analytics and executive reports for multi-million-dollar accounts",
        "Led a taskforce that improved contract data accuracy and reduced escalations",
      ],
    },
    {
      dates: "Oct 2016 — Sep 2019",
      title: "Accountant / Financial Analyst",
      org: "Kaiser Permanente",
      summary: "Monthly close, reconciliations, and compliance reporting.",
      highlights: [
        "Automated government reporting with Power Query + SQL: 75% more efficient, 90% less data-entry time",
      ],
    },
  ],

  education: [
    { dates: "2019", title: "MBA, Finance", org: "Pepperdine University" },
    { dates: "2015", title: "B.S. Business Administration, Finance", org: "University of California, Riverside" },
  ],

  // ---------- Capabilities ----------
  capabilities: [
    { title: "Zero-to-One Programs", text: "Designing and launching new programs and global frameworks — from the first PRFAQ to multi-country adoption." },
    { title: "Process Redesign", text: "Mapping slow workflows end to end, removing bottlenecks, and cutting cycle time without breaking compliance." },
    { title: "Automation & AI", text: "Replacing manual work with SQL, Python, Salesforce automation, and AI tools." },
    { title: "Stakeholder Alignment", text: "Getting Finance, Legal, Tax, Engineering, and Sales leaders to one decision — up to Director and VP level." },
    { title: "Executive Communication", text: "PRFAQs, narratives, and business reviews that turn complexity into decisions." },
    { title: "Building Teams", text: "Leading cross-regional teams, mentoring people to promotion, and running hiring and training." },
  ],

  // ---------- Accomplishments ----------
  stats: [
    { num: "86%", label: "faster deal cycle (144 → 20 days)" },
    { num: "60%", label: "program adoption in year one" },
    { num: "10", label: "countries launched (roadmap to 25+)" },
    { num: "~800 hrs", label: "saved per year through tool improvements" },
  ],
  wins: [
    { title: "Turned a 144-day deal process into a 20-day one.", text: "Deals at Amazon Leo were stuck in approval loops across Finance, Legal, and Tax. I designed the Seller-led Program, a global framework giving sellers pre-approved paths. Cycle time dropped 86%, with 60% adoption within a year." },
    { title: "Built public sector adoption from zero.", text: "At AWS, public sector sellers weren't using the self-serve pricing framework. I expanded it across government procurement vehicles and trained regional teams. Seller-led mix grew from 0% to 35% in 18 months." },
    { title: "Automated my way out of manual reporting.", text: "At Kaiser, government reports took days of manual data entry. I rebuilt the workflow in Power Query and SQL — cutting data-entry time 90% and making reporting 75% more efficient." },
  ],

  // ---------- Projects ----------
  // placeholder: true  → shows "Full case study coming soon" on the Projects page
  projects: [
    {
      id: "seller-led",
      tag: "Program",
      title: "Amazon Leo Seller-Led Program",
      summary: "A global deal acceleration framework that cut deal cycle time 86% across 10 countries.",
      chips: ["Program design", "Go-to-market", "Process redesign"],
      placeholder: true,
    },
    {
      id: "deal-chat",
      tag: "AI Tool",
      title: "Deal Chat Bot",
      summary: "An AI assistant that answers seller deal questions instantly.",
      chips: ["LLM", "Knowledge base", "Self-serve"],
      placeholder: true,
    },
    {
      id: "deal-tracker",
      tag: "Tooling",
      title: "Close Deal Tracker",
      summary: "Real-time visibility into closed deals and program adoption.",
      chips: ["Reporting", "Automation", "Visibility"],
      placeholder: true,
    },
    {
      id: "research-agent",
      tag: "AI Agent",
      title: "Research Agent Pipeline",
      summary: "An AI research assistant that turns any topic into a podcast-style briefing I can listen to.",
      chips: ["Python", "Claude", "NotebookLM", "Obsidian"],
      story: "When my son was born, the 3 a.m. feedings became the quietest hours of my day. I wanted to keep learning, but I couldn't hold a book or a screen. So I built an agent that turns any topic into audio I can listen to while feeding him.",
      how: "Multi-source web research → a NotebookLM notebook → audio overview, slides, and study guide → a structured note in Obsidian. Python + Claude, one command.",
      result: "30+ topics researched in my first 2 months.",
      link: { label: "View on GitHub", url: "https://github.com/liurober/research-agent" },
    },
  ],

  // ---------- Tech stack ----------
  stack: [
    { group: "Data & Automation", items: ["SQL", "Python", "Excel (advanced)", "Power Query", "Data visualization"] },
    { group: "Deal & Revenue Systems", items: ["Salesforce (CPQ/CRM)", "Quote-to-contract workflows", "Pricing tools"] },
    { group: "AI", items: ["Claude / Claude Code", "ChatGPT", "Grok", "OpenClaw", "NotebookLM", "AI agents & chatbots"] },
    { group: "Program & Collaboration", items: ["JIRA", "PRFAQ / 6-pagers", "OKR planning"] },
  ],

  // ---------- Learnings (hidden while show.learnings = false) ----------
  learnings: [
    { title: "Fix the process, not the deal.", text: "Expediting one deal helps once. Redesigning the path helps every deal after it." },
    { title: "Adoption beats design.", text: "A framework nobody uses is worth zero. Training, docs, and making it easy got us to 60%." },
    { title: "Write it down to get alignment.", text: "A clear PRFAQ gets Finance, Legal, and Sales to one decision faster than ten meetings." },
    { title: "Automate the work you hate first.", text: "From Power Query at Kaiser to AI agents today — the tedious tasks are where the biggest time savings are." },
  ],

  // ---------- Contact ----------
  contact: {
    heading: "Let's build something that runs better.",
    sub: "Open to conversations about operations, program leadership, and applied AI.",
    linkedin: "https://www.linkedin.com/in/robert-liu-mba-159734b5",
    github: "https://github.com/liurober",
    emailUser: "liu.robert89",     // split so spam bots can't scrape it
    emailDomain: "gmail.com",
    resume: "",   // add a PDF at assets/resume/Robert_Liu_Resume.pdf, then put that path here
    location: "Seattle, WA",
  },
};
