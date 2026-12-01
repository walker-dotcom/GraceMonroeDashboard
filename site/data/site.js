// graceformonroe.com prototype: all copy, links and seasonal data live here.
//
// COPY RULE (church AI policy): nothing here is original ministry copy written by AI.
// Every line is either (a) the church's own wording, with its source in a comment, or
// (b) `null`, which renders as a visible "Draft · staff to write" marker. A staff member
// or ministry lead approves every page before public release.
//
// Sources:  MV  = Mission & Values page          CAL = 2027 Preliminary Ministry Calendar (Oct 22, 2026)
//           BRIEF = Website Brief, Rooted Growing Fruitful (Dec 1, 2026)    DASH = staff dashboard data
const CC = "https://graceformonroe.churchcenter.com";

window.GM_SITE = {
  name: "Grace Monroe",
  mission: "To Pursue God's Heart for the Restoration of All Things.", // MV
  address: "315 N Madison Ave, Monroe, GA",                            // DASH
  services: ["9:00 AM", "11:00 AM"],                                   // DASH
  cc: CC,

  // TODO(staff): confirm every Church Center URL. Paths are the standard Church Center ones;
  // the Next Step form and baptism signup need their real form/registration links.
  links: {
    events: CC + "/calendar",
    groups: CC + "/groups",
    registrations: CC + "/registrations",
    nextStepForm: CC + "/people/forms",   // the ONE Next Step form (answered by a real person within 48 hours; CAL)
    giving: CC + "/giving",
    volunteer: CC + "/people/forms",      // volunteer application, TBD
    watch: null                            // TODO(staff): YouTube / watch URL
  },

  // Rooted, Growing, Fruitful: definitions are the church's own (MV, via BRIEF)
  stages: [
    { key: "rooted", name: "Rooted", def: "Pursuing God's presence in worship and the Word.",
      items: ["Sundays", "Watch", "Encounter", "Baptism"],
      cta: { label: "Start With Grace", href: "nextStepForm" },
      note: "Rooted is also the name of a Growth Track class." /* BRIEF open question: rename the class or explain the overlap. Wording is a draft. */ },
    { key: "growing", name: "Growing", def: "Pursuing God's people through community and training.",
      items: ["Start With Grace", "Grace Groups", "Growth Track", "Adults", "Next Gen"],
      cta: { label: "Find a Group", href: "groups" } },
    { key: "fruitful", name: "Fruitful", def: "Pursuing God's purpose in life and on mission.",
      items: ["Serving", "Neighborhoods", "Nations", "Giving"],
      cta: { label: "Join a Team", href: "volunteer" } }
  ],

  // Seasonal next-step slot. `why` is the calendar's own "Why here" sentence (CAL, 2027 at a glance).
  // Season starts are month/day; the slot picks the latest start on or before today.
  seasons: [
    { key: "connect", name: "New year", step: "Connect", start: [1, 3],
      why: "People are most open to new rhythms in January, and Grace Groups and the Growth Track restart. We were made to follow Jesus together, not alone.",
      cta: { label: "Find a Group", href: "groups" } },
    { key: "invite-easter", name: "Lent to Easter", step: "Invite", start: [2, 10],
      why: "Easter is the Sunday guests are most likely to say yes. Lent gives the church six weeks to pray for and invite specific people to hear that Christ is risen.",
      cta: { label: "Plan a Visit", href: "#/plan-a-visit" } },
    { key: "grow", name: "Spring", step: "Grow", start: [4, 4],
      why: "People who came at Easter need a clear next step. The weeks between Easter and Pentecost are about learning to live the risen life.",
      cta: { label: "Take a Growth Track step", href: "#/next-steps" } },
    { key: "go", name: "Summer", step: "Go", start: [6, 6],
      why: "Summer scatters people anyway. Pentecost sends the church out, so we point that energy toward neighbors, local partners and the EPIC team.",
      cta: { label: "Serve your neighbor", href: "#/mission" } },
    { key: "belong", name: "Fall launch", step: "Belong", start: [8, 8],
      why: "The school year is our second new year. Families reset their calendars, so this is when we call people to commit to the church as members and to a fall group.",
      cta: { label: "Take a Next Step", href: "nextStepForm" } },
    { key: "give", name: "Fall", step: "Give and Stand", start: [10, 3],
      why: "Gratitude leads to generosity in the harvest and Thanksgiving season. Bold Springs pledges come due, and Stand Sunday reminds us we belong to the global church.",
      cta: { label: "Give", href: "giving" } },
    { key: "invite-advent", name: "Advent", step: "Invite", start: [11, 28],
      why: "Christmas Eve is the other night of the year guests are most likely to say yes. God came near to us in Jesus, so we go near to others and invite them in.",
      cta: { label: "Plan a Visit", href: "#/plan-a-visit" } }
  ],

  // Mission and vision pillars. Sentence is CAL ("Local and global mission").
  pillarsIntro: "Grace Monroe's mission runs through Neighborhoods, Nations and the Next Generation.",
  pillars: [
    { name: "Neighborhoods", sub: "Local", items: ["Serve the City", "Serve the Schools", "The Village", "Walton Outreach"], to: "#/mission" },
    { name: "Nations", sub: "Global", items: ["EPIC", "Grace Global Workers", "Awakening"], to: "#/mission" },
    { name: "Next Generation", sub: "Next Gen", items: ["GraceKidz", "KidzLife", "Six78", "STDNTS"], to: "#/next-gen" }
  ],

  // Up to three featured events, fed from Church Center later. Empty on purpose: no dates are
  // hard-coded on the website (rule: dates live in Church Center).
  featuredEvents: [],

  // Hub pages. `why` and any `line: null` are left for staff. Lines present are CAL wording.
  hubs: {
    "next-steps": {
      title: "Next Steps", stage: null,
      why: "We were made to follow Jesus together, not alone.", // CAL (Connect season)
      intro: "Rooted, Growing, Fruitful is the pathway. Wherever you are, there is a next step.",  // DRAFT: staff to confirm
      cta: { label: "Take a Next Step", href: "nextStepForm", note: "A real person answers within 48 hours." }
    },
    "next-gen": {
      title: "Next Gen", stage: "growing",
      why: null,
      ministries: [
        { name: "GraceKidz", line: null },
        { name: "KidzLife", line: "Wednesdays, restarting in late January and late August." },      // CAL rhythms
        { name: "Six78", line: null },
        { name: "STDNTS", line: "Wednesdays, restarting in late January and late August." },        // CAL rhythms
        { name: "D-Groups", line: null },
        { name: "Kid and student camps", line: null }
      ],
      cta: { label: "See Next Gen events", href: "events" }
    },
    "adults": {
      title: "Adults", stage: "growing", altTitle: "Adult Discipleship",
      why: null,
      ministries: [
        { name: "Grace Groups", line: "New Grace Group seasons begin each January, April and August with Start With Grace." }, // CAL
        { name: "Growth Track", line: "The class side of the Discipleship Pathway: Rooted, Hearing God, Handcrafted and other classes." }, // CAL
        { name: "Men", line: "Men's Advance breakfast on the first Saturday of the month." },     // CAL
        { name: "Women", line: null },
        { name: "Moms4Moms", line: null },
        { name: "Marriage and parenting", line: null },
        { name: "Cumberland Counseling", line: null, external: true } // link only; no counseling content on the site
      ],
      cta: { label: "Find a Group", href: "groups" }
    },
    "mission": {
      title: "Mission", stage: "fruitful", altTitle: "Local & Global",
      why: null,
      groups: [
        { name: "Neighborhoods", sub: "Local", ministries: [
          { name: "Serve the City", line: null },
          { name: "Serve the Schools", line: "Serving Monroe Area High and Carver." },  // CAL
          { name: "The Village", line: null },
          { name: "Walton Outreach", line: null }
        ] },
        { name: "Nations", sub: "Global", ministries: [
          { name: "EPIC", line: "The Grace Family's Holy Land and Middle East trip route." },   // CAL
          { name: "Grace Global Workers", line: "Year-round care of our global workers." },     // CAL (names omitted)
          { name: "Awakening", line: "A quarterly Thursday prayer night for global mission." } // CAL
        ] },
        { name: "Serve", sub: "On a team", ministries: [
          { name: "Worship Arts", line: null }
        ] }
      ],
      cta: { label: "Join a Team", href: "volunteer" }
    }
  },

  // Phase 3 pages: stubs until staff supply content.
  stubs: {
    "plan-a-visit": { title: "Plan a Visit", cta: { label: "Take a Next Step", href: "nextStepForm" } },
    "watch":        { title: "Watch", cta: { label: "Plan a Visit", href: "#/plan-a-visit" } },
    "about":        { title: "About", cta: { label: "Plan a Visit", href: "#/plan-a-visit" } },
    "give":         { title: "Give", cta: { label: "Give through Church Center", href: "giving" } }
  }
};
