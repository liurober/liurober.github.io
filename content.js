// =====================================================================
//  ALL SITE CONTENT LIVES HERE.
//  To update the site: edit the text below, save, commit, push.
//  Rules: keep text inside "quotes"; keep the commas between items.
// =====================================================================

window.CONTENT = {

  // ---------- Show / hide sections (true = visible) ----------
  show: {
    learnings: false,
    writing: true,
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
      "I'm an operations and program leader. I build systems and frameworks that scale, and AI tools and agents that take the manual work out of the way. At Amazon Leo, I lead a global deal program that cut cycle time from 144 days to 20 and reached 60% adoption in year one. My work has delivered $200M+ in measurable revenue impact.",
      "Outside work, I'm an avid reader, a home cook, an investor, and a new dad. I speak English and Mandarin natively.",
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

  // ---------- Writing / case studies ----------
  writing: [
    {
      "id": "seller-led",
      "tag": "Case study",
      "title": "Seller-Led Deal Flow at Amazon Leo (formerly Project Kuiper)",
      "lede": "Program design · Quote-to-contract · Global rollout",
      "summary": "A global framework that lets sellers handle standard private pricing deals themselves. Deal cycle time dropped from 144 days to 20 (−86%), with 60% adoption in year one across 10 countries.",
      "page": "writing-seller-led.html",
      "body": "## Problem\n\nDeals at Amazon Leo (formerly Project Kuiper) were stuck in long cycles. Every private pricing agreement, whether simple or complex, needed review from multiple stakeholders across Finance, Legal, Accounting, and Tax. The process was manual and bespoke: each deal was built and negotiated on its own, with repeated revisions along the way. The average cycle ran 144 days, and as deal volume grew, that model wouldn't scale.\n\n## What I built\n\nI designed and launched the Seller-led Program, a global framework that lets sellers handle standard private pricing deals themselves in an automated CPQ system, within guardrails agreed up front.\n\nThe core idea was to agree on the standard once, with every stakeholder, instead of reviewing every deal. Deals that fit the standard move from quote to contract without extra approvals. Deals with genuinely novel terms still go to the deal desk for a full review, so speed didn't come at the cost of quality.\n\n## How\n\n- **A standard contract framework.** I worked with Business, Finance, Legal, Accounting, and Tax to define standard pricing, structure, and contract terms, plus the criteria that decide whether a deal can go seller-led.\n- **An approval policy.** We set up delegated authority for deals that meet the criteria, removing layers of approval for a pre-defined set of deals. The guardrails stayed; the repeated hand-offs went away.\n- **Automation in the CPQ system.** I defined the requirements for a guided intake that checks each request against the seller-led rules, flags anything missing, and generates a term sheet and then an executable agreement.\n- **A path for exceptions.** Deals outside the criteria go to the deal desk, which works with the seller to see if the non-standard elements can be removed and the deal brought back into the framework.\n- **Enablement and feedback.** I wrote deal guidelines, seller training, and SOPs, and set up a feedback loop that tracks why deals fall outside the standard, so the framework can expand over time.\n- **A global rollout.** I launched the program in 10 countries, with a roadmap to 25+.\n\n## Results\n\n- Deal cycle time dropped from 144 days to 20 (−86%), while maintaining compliance across Finance, Legal, Accounting, and Tax.\n- 60% program adoption within one year.\n- Sellers can now take a standard deal from intake to contract on their own, and the deal desk can focus on the deals that actually need custom work.\n"
    },
    {
      "id": "deal-desk",
      "tag": "Vision",
      "title": "Deal Desk: From Manual Review to Automation and AI Validations",
      "lede": "Operating model · Intake and approvals · AI tooling",
      "summary": "A vision for taking the remaining manual work off the deal desk: AI-powered validations at intake, a standard-terms library, seller-facing tools, and automated reporting.",
      "page": "writing-deal-desk.html",
      "body": "## Problem\n\nEven after a seller-led framework is in place, the deal desk still spends time on work that doesn't need their judgment. Someone still checks whether each request is complete and consistent. Legal still redrafts terms that have been written before. Sellers still come to the desk with the same questions. And reporting still depends on manual data pulls.\n\n## The vision\n\nThe seller-led model showed that agreeing on the standard once lets sellers close standard deals on their own. The next step is to take the remaining manual work off the desk: checking requests, redrafting familiar terms, answering repeat questions, and pulling reports.\n\nAI-powered validations would catch issues before a human sees a request. A standard-terms library, seller-facing AI tools, and automated reporting would take the rest of that routine work off the desk.\n\n## How it would work\n\n- **AI-powered validations at intake.** Before anyone on the deal desk reviews a request, automated and AI-powered checks would test it for completeness, consistency, and policy fit, and surface what needs attention. Classification and routing could be AI-assisted as well, so the desk isn't spending time deciding what kind of request it is.\n- **A standard-terms library.** Maintained with Legal, a library of common custom requests and their approved language would let Legal stop drafting the same terms repeatedly.\n- **AI tools for sellers.** A deal Q&A assistant would answer routine questions, and a pre-submission qualification check would catch issues before the request is sent.\n- **Automated reporting.** Deal velocity, approval times, and adoption would come from one source of truth, instead of manual data pulls.\n\n## What success would look like\n\n- Incomplete, inconsistent, or off-policy requests get flagged before a person reviews them.\n- Legal spends its time on language that is actually new, not on rewriting terms that already exist.\n- Sellers get answers and a qualification check without waiting on the desk.\n- Deal velocity, approval times, and adoption are visible without manual data pulls.\n"
    },
    {
      "id": "revenue-assurance",
      "tag": "Writing sample",
      "title": "Revenue Assurance Proposal for Hybrid Billing",
      "lede": "Writing sample: how I think about a problem from the outside in",
      "summary": "A writing sample: how I think about a problem from the outside in. An outside-in proposal for catching hidden metering and billing errors in a hybrid subscription-and-usage model.",
      "page": "writing-revenue-assurance.html",
      "body": "## Purpose\n\nConsider a company running a hybrid subscription-and-usage model, where customers pay a recurring subscription fee plus charges based on how much they use. One problem that can quietly grow in this model is hidden metering and billing errors that are never caught. This proposal is my outside-in view of where those errors are likely to sit, and how I would measure and control them.\n\nMy core argument is that most order-to-cash controls are designed around errors customers report, while the costliest errors are the ones nobody reports, starting with underbilling. I wrote this without access to the company's systems or data, so I've listed my assumptions up front. I expect some of them are wrong.\n\n## Assumptions\n\nThe last column shows how the proposal changes if an assumption doesn't hold.\n\n| Assumption | Basis | If wrong |\n|---|---|---|\n| Enterprise agreements include private rates, committed spend or prepaid credits that reach billing through at least one manual step. | Inferred | The risk shifts from entry error to rule drift. The controls are the same. |\n| Per-unit usage charges are small and volume is high, so individual errors fall below dispute and materiality thresholds. | Inferred | Larger errors would already surface through disputes, which weakens the case. |\n| The price list changes often, and each new product or pricing dimension requires metering and rating updates. | Inferred | Lower urgency. Phase 3 becomes optional. |\n| Some usage is sold or delivered through third-party partners or marketplaces, including marketplace private offers. | Inferred | Partner reconciliation drops out of scope. |\n| Current controls are mostly reactive (disputes, credit memos, system-to-system reconciliations at close). No one routinely recalculates charges from raw usage and contract terms. | Inferred; the core assumption | If independent re-rating already exists, the proposal becomes extending its coverage. |\n| Some private-rate agreements include price protection, so public price cuts should flow through to the customer's rate. | Inferred; common in enterprise software | Price cuts drop out as a failure point. |\n\n## Problem\n\nThe errors that worry me are the ones that don't get reported. A unit of usage billed at the wrong tier, or a retried request counted twice, can be worth a fraction of a cent, well below any dispute or materiality threshold. When the error runs in the customer's favor, nobody has a reason to raise it. These errors also tend to sit between systems. Each team reconciles its step against the next one and passes, but no one checks the final invoice against both the contract and the raw usage. As an illustrative example, at a 0.1% error rate, that gap is worth $1M a year for every $1B of usage revenue.\n\nPrivate rates are the riskiest spot, because they're the one part of pricing someone enters by hand. Once a rate is in billing, it must hold up through renewals and amendments, stack correctly with volume and usage-type discounts, and, where the contract includes price protection, follow public price cuts down. A miss at any of those points is usually a few percent per invoice. Because it repeats every billing cycle, it also throws off the customer's committed-spend balance: they burn through the commitment faster or slower than the contract intends.\n\nI've seen how long this can last. At a previous company, a private rate on a public-sector account was applied incorrectly for three years, underbilling the customer by millions of dollars. There was no dispute, and no control flagged it. A new billing analyst found it shortly after taking over the account, and the fix took a few days.\n\nProduct launches add to the exposure. Each new product or pricing dimension creates rate-card entries that every existing contract must map to. A contract that says \"all products\" can easily meet a billing configuration built per SKU, and that mismatch shows up right as usage ramps.\n\n## Recommendation\n\nI recommend adopting revenue assurance as a standing order-to-cash control. Telecom carriers built the discipline as high-volume usage billing scaled, and the TM Forum later codified it. Its core mechanism is independent re-rating: recalculating what each customer should have been billed and comparing the result to what was invoiced and recognized.\n\nIndependence is what makes it work. The engine recalculates each bill from the original sources: usage logs from the platform, terms from the signed contract, and the published price list. Its pricing rules are written from the contract and pricing policy, not copied from the billing code, so it won't repeat billing's mistakes. Results are compared at the account, day and product level, because offsetting errors cancel out in a monthly total. In the case above, a checker reading the rate from billing's own configuration would have agreed with the wrong invoice for three years.\n\nI would phase the work so that each step is justified by what the previous one finds.\n\n### Phase 1: Size the problem (first 60 days)\n\nThe first step is to find out how big the problem is. I'd pick a sample of accounts with negotiated terms and pull their private rates out of the contracts into a simple register. Each entry would record the rate itself, what it covers, when it starts and ends, any price protection, and how it stacks with other discounts. Someone from the deal desk should check each entry, because the re-rating engine can only verify terms it can read. Then I'd re-rate those accounts, along with a slice of standard usage-based billing, and compare the results to what was invoiced and booked as revenue.\n\nThe output is a measured error rate, the dollars involved in each direction, and a short list of root causes. A billing analyst, a data engineer and a deal desk lead could do this with read-only access, so nothing in production billing changes. One thing must happen before any results are shared: Finance, Legal and Sales need to agree on how historical errors will be handled. That policy is much easier to set before anyone has seen a seven-figure finding. I'd move to Phase 2 if the annualized leakage in either direction is larger than the cost of running the control, or if any root cause turns out to be systemic, since those errors grow with volume.\n\n### Phase 2: Make detection continuous (60–150 days)\n\nIf Phase 1 justifies it, the next step is to turn the one-time exercise into a check that runs every billing cycle. I'd start with whichever segments showed the most errors and expand from there. When the engine finds a variance above tolerance, it goes into a queue with a named owner and a deadline for resolving it. This is also the right time to add reconciliation for partner and marketplace usage, where the numbers come from someone else's system. By the end of this phase, the control should be part of the monthly close, with one person accountable for contract-to-cash accuracy from start to finish.\n\n### Phase 3: Build it into launches (150+ days)\n\nThe last step is to stop new errors at the source. New products and pricing changes are where new errors tend to come in, so billing readiness belongs on the launch checklist with everything else. Before a new product or pricing dimension reaches general availability, three things should be true:\n\n- Its rate-card entries are in place.\n- There's a clear rule for how existing private rates apply to it.\n- Its re-rating test cases pass.\n\nDone well, this adds very little time to a launch. It also protects the window when usage ramps fastest and errors are most expensive.\n\n## Success Metrics\n\nBaselines come from Phase 1. After that, I'd report monthly to Finance leadership, split by chain step and by direction, because netting overbilling against underbilling hides both.\n\n| Metric | What it measures | Target |\n|---|---|---|\n| Detection rate (headline) | Share of errors found by the control before a customer reports them | Set from Phase 1 baseline |\n| Time to detect | Median time from when an error is introduced to when it's found | Within one billing cycle |\n| Error rate | Variance as a % of billed revenue, with under- and overbilling reported separately | Set from Phase 1 baseline |\n| Coverage | Share of billed revenue under continuous re-rating | Up each quarter; 100% of private-rate accounts in the register |\n| Launch readiness | Pricing launches with validated re-rating test cases | 100% |\n\n## Risks & Mitigations\n\n**Re-rating engine accuracy.** The checker can make mistakes too. It might flag problems that aren't real and send analysts chasing them, or it might make the same mistake billing makes and miss a real error. Before trusting it, I'd test it two ways. First, work out the correct bill by hand for a few real contracts, get Finance and the deal team to agree on the answer, and confirm the engine matches. Second, run it on past months where credit memos were already issued for billing errors. If it can't find mistakes we've already corrected, it isn't ready. I'd also check usage counts against a second, independent system, so one bad data feed can't fool both billing and the checker. Most important, the engine can only raise a flag. It can't change a bill, and every fix still goes through the normal billing approval process, so a wrong flag costs time but never money. During Phase 1, I'd track how often the engine itself causes a mismatch, and I wouldn't expand it until that rate is low enough to trust.\n\n**Data sensitivity.** This work involves customer usage data and confidential pricing. The engine only needs basic billing facts: the account, the product, the usage quantity, the time and the price. It never needs to see the content of what customers did on the platform. Access to the private rate list should be limited to the people who need it.\n\n**Ownership.** Four teams each own a piece of the billing process: Finance, billing engineering, Product and the deal team. One person should be accountable for whether the final bill is right, but each team keeps ownership of its own piece and fixes the issues that land there. Results should be reported by step in the process, not by team, so the check feels like help rather than blame.\n\n## FAQ\n\n**Q: What happens when underbilling is found? Do you back-bill the customer?**\nAgree on the policy before Phase 1 results come in, so one large finding doesn't set it. The realistic options are correcting going forward, back-billing within contract terms, or absorbing the difference. The right answer depends on contract rights, materiality, revenue recognition and the relationship. For strategic accounts, I'd generally correct going forward and have a direct conversation with the customer. Overbilling should always be credited proactively.\n\n**Q: Won't the external audit or SOX testing catch this?**\nProbably not. Audit testing is scoped to materiality, and these errors sit below it.\n\n**Q: What if Phase 1 finds very little?**\nThat's still a useful outcome. It gives auditors and enterprise customers evidence that billing is sound, and the private rate register stays in place. The check could then run annually instead of continuously.\n\n**Q: Who should own the control?**\nFinance, through revenue accounting or O2C. The check should sit outside the team that produces the bill. Billing engineering, Product and the deal team continue to own their steps and resolve the exceptions routed to them.\n\n## Closing Note\n\nThe fastest way to test this proposal is to check the assumptions above, particularly whether any independent re-rating exists today.\n"
    }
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
