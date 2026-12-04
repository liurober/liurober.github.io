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
    headline: "I turn slow, manual processes into systems and frameworks that scale, like cutting a <em>144-day deal cycle to 20.</em>",
    lede: "I'm Rob Liu. For 10 years across AWS, Amazon Leo (fka Project Kuiper), and Kaiser Permanente, I've redesigned slow processes, automated the manual work, and launched programs from zero to one.",
  },

  // ---------- About ----------
  about: {
    heading: "10 years of turning complexity into systems that scale.",
    photo: "assets/img/headshot.jpg",
    paragraphs: [
      "I'm an operations and program leader who builds programs from scratch, fixes the processes that slow teams down, and automates the manual work in between — from Kaiser Permanente to AWS to Amazon Leo (fka Project Kuiper).",
      "I started in finance (B.S. UC Riverside, MBA Pepperdine), which taught me to spot the inefficiency hiding in the numbers. At AWS, I moved from billing analytics into deal operations and led a team across APJ and the Americas. Today at Amazon Leo, I run the global deal framework that cut deal cycle time by 86%.",
      "Outside work, I'm an avid reader, a home cook who loves good food, an investor, and a new dad. I speak English and Mandarin natively.",
    ],
  },

  // ---------- Experience (newest first) ----------
  experience: [
    {
      dates: "May 2024 — Present",
      title: "Technical Business Developer III, Deal Desk Manager (Programs)",
      org: "Amazon Leo (fka Project Kuiper)",
      summary: "Built and led the global deal acceleration program for Amazon's satellite broadband business.",
      highlights: [
        "Architected the Seller-led Program across 10 countries (roadmap to 25+), cutting deal cycle time from 144 to 20 days (−86%) while maintaining compliance across Finance, Legal, Accounting, and Tax",
        "Drove 60% program adoption within one year",
        "Built AI-powered tooling including DealPal (seller-support chatbot) and Deal Qualification",
        "Defined Salesforce automation requirements (quote workflow, intake, approval engine, Contract Central) and built WBR/MBR/CPR reporting, with approval cycle times at 2.1 business days",
      ],
      current: true,
    },
    {
      dates: "Aug 2021 — May 2024",
      title: "Technical Business Developer III, Team Lead",
      org: "Amazon Web Services",
      summary: "Led a 4-person team (3 APJ, 1 Americas) driving revenue and deal velocity for AWS Private Pricing. Promoted to people manager in Q1 2024.",
      highlights: [
        "Scaled public sector seller-led mix from 0% to 35% in 18 months, expanding across government procurement vehicles (Victoria State, New Zealand, JWCC, Nimbus)",
        "Improved the Private Pricing Request tool (Genesis/CPQ) with engineering: ~800 hours saved per year, 28% fewer user errors",
        "Developed automated reporting pipelines for closed deal analytics, eliminating manual data pulls",
        "Promoted 1 direct report (L5→L6) and coached 2 associates to promotion (L4→L5); conducted 20+ interviews and led cross-regional training",
      ],
    },
    {
      dates: "Sep 2019 — Aug 2021",
      title: "Senior Sales Analyst, Custom Billing",
      org: "Amazon Web Services",
      summary: "Managed complex billing operations for large enterprise accounts under custom contracts.",
      highlights: [
        "Built custom Excel and SQL analytics and executive reports for multi-million-dollar accounts",
        "Led the Compute team taskforce, improving data accuracy for contractual terms and mitigating escalation risk",
        "Identified and implemented automation opportunities across billing workflows, reducing manual processing",
      ],
    },
    {
      dates: "Oct 2016 — Sep 2019",
      title: "Accountant / Financial Analyst",
      org: "Kaiser Permanente",
      summary: "Managed monthly close (24 journal entries and 40 account reconciliations), GAAP compliance, and financial reporting.",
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
    {
      title: "Deal Desk & Deal Velocity",
      text: "Designing the paths that get deals from request to close — global frameworks, approval flows, and the operating cadence that keeps cycle time down.",
      proof: "Cut Amazon Leo deal cycle time from 144 days to 20 (−86%), with approval cycles maintained at 2.1 business days.",
    },
    {
      title: "CPQ / Quote-to-Cash",
      text: "Improving quote, intake, approval, and contract systems so sellers can price and close without manual workarounds.",
      proof: "Partnered with engineering on the AWS Private Pricing Request tool (Genesis/CPQ): ~800 hours saved per year, 28% fewer user errors. Defined Salesforce quote workflow, automated intake, approval engine, and Contract Central requirements at Leo.",
    },
    {
      title: "AI Operations",
      text: "Building AI tooling that takes manual bottlenecks out of deal operations and speeds up seller enablement.",
      proof: "Built and deployed DealPal, an AI chatbot for seller support, and Deal Qualification.",
    },
    {
      title: "Zero-to-One Programs",
      text: "Standing up new programs and global frameworks — from the first PRFAQ to multi-country adoption — and owning them at Director level.",
      proof: "Launched the Seller-led Program in 10 countries (roadmap to 25+), reaching 60% adoption in year one.",
    },
    {
      title: "Process Redesign",
      text: "Mapping slow workflows end to end, removing bottlenecks, and cutting cycle time without breaking compliance.",
      proof: "Rebuilt Leo deal paths while maintaining full compliance across Finance, Legal, Accounting, and Tax. At Kaiser, automated government reporting: 75% more efficient, 90% less data-entry time.",
    },
    {
      title: "Teams & Stakeholder Alignment",
      text: "Leading cross-regional teams and getting Finance, Legal, Tax, Engineering, and Sales leaders — up to Director, VP, and C-suite — to one decision.",
      proof: "Led a 4-person APJ and Americas team; promoted to people manager in Q1 2024. Promoted 1 direct report (L5→L6), coached 2 associates to promotion (L4→L5), and conducted 20+ interviews.",
    },
  ],

  // ---------- Accomplishments ----------
  stats: [
    { num: "86%", label: "faster deal cycle (144 → 20 days)" },
    { num: "60%", label: "program adoption in year one" },
    { num: "0→35%", label: "public sector seller-led mix in 18 months" },
    { num: "~800 hrs", label: "saved per year through Genesis/CPQ improvements" },
    { num: "$200M+", label: "measurable revenue impact" },
    { num: "10", label: "countries launched (roadmap to 25+)" },
  ],
  wins: [
    {
      title: "Turned a 144-day deal process into a 20-day one.",
      text: "Deals at Amazon Leo were stuck in long cycles across Finance, Legal, Accounting, and Tax. I designed the Seller-led Program, a global framework with pre-approved paths, and launched it across 10 countries. Cycle time dropped 86%, to 20 days, with 60% adoption in year one.",
    },
    {
      title: "Built public sector adoption from zero.",
      text: "At AWS, public sector sellers weren't using the self-serve pricing framework. I expanded it across government procurement vehicles (Victoria State, New Zealand, JWCC, Nimbus) and trained regional teams. Seller-led mix grew from 0% to 35% in 18 months.",
    },
    {
      title: "Made the CPQ pricing tool faster and more accurate.",
      text: "Sellers were losing time and introducing errors in AWS's Private Pricing Request tool (Genesis/CPQ). I partnered with engineering on UX improvements that saved ~800 hours a year and cut user errors 28%. At Amazon Leo, I defined Salesforce quote workflow, automated intake, approval engine, and Contract Central requirements.",
    },
    {
      id: "sales-enablement",
      title: "Sales Enablement.",
      text: "Manual questions and qualification checks were slowing global seller enablement. I built and deployed DealPal, an AI chatbot for seller support, and Deal Qualification, reducing manual bottlenecks.",
    },
    {
      title: "Automated my way out of manual reporting.",
      text: "At Kaiser, government reports took days of manual data entry. I rebuilt the workflow in Power Query and SQL — cutting data-entry time 90% and making reporting 75% more efficient.",
    },
  ],

  // ---------- Projects ----------
  // placeholder: true  → shows "Full case study coming soon" on the Projects page
  projects: [
    {
      id: "seller-led",
      tag: "Program",
      title: "Amazon Leo Seller-Led Program",
      summary: "A global deal acceleration framework that cut deal cycle time 86%, from 144 days to 20, across 10 countries.",
      chips: ["Program design", "Go-to-market", "Process redesign"],
      placeholder: false,
      story: "Deals at Amazon Leo were stuck in long approval cycles across Finance, Legal, Accounting, and Tax. I set out to design a global deal acceleration framework that would let sellers move faster while staying fully compliant.",
      how: "I architected and launched the Seller-led Program, a global framework giving sellers pre-approved paths, spanning 10 countries with a roadmap to 25+. I also authored deal guidelines, seller training, and SOPs across 6+ workstreams.",
      result: "Deal cycle time dropped from 144 days to 20 (−86%) while maintaining full compliance. The program reached 60% adoption within one year. Approval cycle times were maintained at 2.1 business days.",
    },
    {
      id: "aws-leo-cpq",
      tag: "CPQ",
      title: "AWS / Leo CPQ",
      summary: "CPQ and quote-to-cash work across AWS and Amazon Leo: Genesis/CPQ UX improvements (~800 hours a year, 28% fewer errors) and Salesforce quote, intake, and approval automation.",
      chips: ["Genesis/CPQ", "Salesforce", "Quote-to-cash"],
      placeholder: false,
      story: "Sellers were losing time and introducing errors in quote and pricing tools, and deal intake and approvals still depended on manual steps.",
      how: "At AWS, I drove product improvements to the Private Pricing Request tool (Genesis/CPQ), partnering with engineering to deliver UX enhancements. At Amazon Leo, I defined end-to-end Salesforce automation requirements — quote workflow, automated intake, approval engine, and Contract Central — partnering with engineering to deliver scalable deal infrastructure.",
      result: "The AWS Genesis/CPQ improvements saved ~800 hours annually and reduced user errors by 28%. At Leo, the Salesforce CPQ and quote-to-cash work became the deal infrastructure under the Seller-led Program.",
    },
    {
      id: "dealpal",
      tag: "AI Tool",
      title: "DealPal",
      summary: "An AI chatbot for seller support, built to answer deal questions and speed up global seller enablement.",
      chips: ["LLM", "Knowledge base", "Self-serve"],
      placeholder: false,
      story: "As the Seller-led Program rolled out globally, sellers needed faster answers to deal questions.",
      how: "I built and deployed DealPal, an AI chatbot for seller support, as part of the AI-powered tooling around the program.",
      result: "DealPal reduced manual bottlenecks and helped accelerate global seller enablement.",
      demo: "dealpal",
    },
    {
      id: "deal-tracker",
      tag: "Tooling",
      title: "Close Deal Tracker",
      summary: "Automated closed-deal analytics and executive reporting so leadership can see adoption, velocity, and approval times.",
      chips: ["Reporting", "Automation", "Visibility"],
      placeholder: false,
      story: "Leadership needed a clear view of closed deals and whether the seller-led framework was actually being used. Tracking that used to depend on manual data pulls.",
      how: "At AWS, I developed automated reporting pipelines for closed deal analytics. At Amazon Leo, I built an executive-facing reporting cadence (WBR/MBR/CPR) covering deal velocity, approval cycle times, and cross-vertical program performance.",
      result: "The pipelines eliminated manual data pulls and let leadership monitor monthly adoption trends and framework performance. Reporting kept approval cycle times visible, and those times were maintained at 2.1 business days.",
      demo: "tracker-teaser",
      demoPage: "close-deal-tracker.html",
    },
    {
      id: "deal-qualification",
      tag: "AI Tool",
      title: "Deal Qualification",
      summary: "An automated check that qualifies deals and reduces manual bottlenecks.",
      chips: ["AI", "Automation", "Deal desk"],
      placeholder: false,
      story: "Manual qualification checks were a bottleneck as sellers adopted the new deal framework across countries.",
      how: "I built and deployed Deal Qualification as part of the same AI-powered tooling as DealPal.",
      result: "Deal Qualification reduced manual bottlenecks and helped accelerate global seller enablement.",
      demo: "qualify",
    },
    {
      id: "ai-chief-of-staff",
      tag: "AI Agent Team",
      title: "AI Chief of Staff Team",
      summary: "A team of 10 specialized AI agents, led by a chief of staff agent, that runs my inbox, job search, finances, and family logistics.",
      chips: ["Grok", "Multi-agent", "Gmail", "Google Calendar", "Automation"],
      story: "Between a demanding job, a job search, and a new baby, my inbox and to-do list were running me. I didn't need another chatbot. I needed an operating model, so I built a team the way I'd build one at work, with a chief of staff and specialists who each own a lane.",
      how: "A Chief of Staff agent triages my inbox at 8am, noon, and 4pm, flags what needs me, and routes work to specialist agents: Career, Money, Spending, Home, Writer, Research, and more. Each agent has its own scope, memory, and scheduled routines, and they hand work to each other instead of duplicating it. Built on Grok with Gmail, Google Calendar, and Google Drive connected.",
      result: "10 agents and 3 daily inbox triages, plus a daily job-alert digest, an evening planning check-in, and a Friday weekly review, all running on their own.",
      demo: "cos",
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
      demo: "research",
    },
  ],

  // ---------- Tech stack ----------
  stack: [
    { group: "Data & Automation", items: ["SQL", "Python", "Excel (advanced)", "Power Query", "Data visualization"] },
    { group: "Deal & Revenue Systems", items: ["Salesforce (CPQ/CRM)", "Quote-to-contract workflows", "Pricing tools"] },
    { group: "AI", items: ["Claude / Claude Code", "ChatGPT", "Grok", "OpenClaw (open-source AI agent framework)", "NotebookLM", "AI agents & chatbots"] },
    { group: "Program & Collaboration", items: ["JIRA", "PRFAQ / 6-pagers", "OKR planning"] },
  ],

  // ---------- Learnings (hidden while show.learnings = false) ----------
  learnings: [
    { title: "Fix the process, not the deal.", text: "Expediting one deal helps once. Redesigning the path helps every deal after it." },
    { title: "Adoption beats design.", text: "A framework nobody uses is worth zero. Training, docs, and making it easy got us to 60% adoption in year one." },
    { title: "Write it down to get alignment.", text: "A clear PRFAQ gets Finance, Legal, and Sales to one decision faster than ten meetings." },
    { title: "Automate the work you hate first.", text: "From Power Query at Kaiser to AI agents today — the tedious tasks are where the biggest time savings are." },
  ],

  // ---------- Contact ----------
  contact: {
    heading: "Let's build something that runs better.",
    sub: "Open to deal desk, CPQ / quote-to-cash, and AI operations program leadership roles.",
    linkedin: "https://www.linkedin.com/in/robert-liu-mba-159734b5",
    github: "https://github.com/liurober",
    emailUser: "liu.robert89",     // split so spam bots can't scrape it
    emailDomain: "gmail.com",
    resume: "assets/resume/Robert_Liu_Resume.pdf",   // set to "" to hide the download button
    location: "Seattle, WA",
  },
};
