import type { MythologicalFigure } from "@/lib/types";

export const EGYPTIAN_FIGURES: MythologicalFigure[] = [
  {
    id: "thoth",
    slug: "thoth",
    imagePath: "/illustrations/world/thoth.svg",
    code: "THOTH",
    name: "Thoth",
    nativeName: "Djehuty (ḏḥwty)",
    alternativeNames: ["Djehuty", "Tehuti"],
    mythologyId: "egyptian",
    culturalOrigin: "Ancient Egypt (Hermopolis / Khmun)",
    traditionLabel: "Ancient Egyptian Tradition (Kemet)",
    classification: "Egyptian Deity (Netjer)",
    title: "The Scribe of Measure",
    shortSummary:
      "Methodical, lucid, and deeply curious—you turn complexity into architecture, keeping precise records and arbitrating disputes with calm objectivity.",
    domains: ["Writing & Knowledge", "Mathematics & Time", "Arbitration", "Wisdom", "Record-Keeping"],
    symbols: ["Ibis", "Scribe’s palette & reed", "Lunar crescent", "Scales of Ma’at"],
    accentColor: "#3D7394",
    emblemGlyph: "TH",
    traitWeights: {
      intellect: 99,
      leadership: 58,
      craftsmanship: 78,
      strategy: 90,
      ambition: 54,
      adaptability: 68,
      empathy: 58,
      courage: 52,
      independence: 72,
      justice: 88,
      diplomacy: 84,
      vision: 94,
    },
    distinctiveEssence:
      "You believe clear language and accurate measurement save civilizations from confusion. When factions argue in circles, you calmly verify the facts and reveal the balanced path.",
    strengths: [
      "Mastery of research, documentation, and structured analytical systems",
      "Impartial mediation rooted in evidence rather than volume",
      "Translating complex truth into lucid written or visual records",
      "Preserving long-term institutional intelligence",
    ],
    blindSpots: [
      "Over-documenting or analyzing while faster actors reshape the terrain",
      "Assuming logical clarity alone will persuade emotionally entrenched people",
      "Standing at the sidelines as observer when direct command is needed",
    ],
    leadershipStyle:
      "Advisory, precise, and fair—building knowledge infrastructure and impartial standards.",
    decisionStyle:
      "Evidence-first and balanced; you weigh claims carefully against recorded truth.",
    mythologicalStory:
      "Known in Egyptian as Djehuty, Thoth was venerated as inventor of hieroglyphic script, keeper of calendars, mediator between Horus and Set, and divine scribe recording the weighing of the heart in the Hall of Ma’at.",
    regionalVariations:
      "Centered historically at Khmun (Hermopolis Magna) in Middle Egypt, revered across every dynastic period by scribes and scholars.",
    modernDistinction:
      "Drawn from Egyptological sources purely as a cultural archetype of scholarship, balance, and precision.",
    sources: [
      { title: "The Complete Gods and Goddesses of Ancient Egypt", author: "Richard H. Wilkinson", year: "2003" },
      { title: "Thoth: The History of the Ancient Egyptian God of Wisdom", author: "Lesley Jackson", year: "2012" },
    ],
  },
  {
    id: "ra",
    slug: "ra",
    imagePath: "/illustrations/world/ra.svg",
    code: "RA",
    name: "Ra",
    nativeName: "Rꜥ (Re)",
    alternativeNames: ["Re", "Amun-Ra", "Ra-Horakhty"],
    mythologyId: "egyptian",
    culturalOrigin: "Ancient Egypt (Heliopolis / Iunu)",
    traditionLabel: "Ancient Egyptian Solar Tradition",
    classification: "Egyptian Deity (Netjer)",
    title: "The Sovereign of Horizon",
    shortSummary:
      "Commanding, luminous, and relentless in daily renewal—you hold grand vision and push forward through darkness with unwavering executive focus.",
    domains: ["The Sun", "Cosmic Order (Ma’at)", "Sovereign Authority", "Daily Renewal", "Vision"],
    symbols: ["Solar disc & uraeus", "Solar barque", "Falcon", "Obelisk"],
    accentColor: "#DCA943",
    emblemGlyph: "RA",
    traitWeights: {
      intellect: 74,
      leadership: 98,
      craftsmanship: 54,
      strategy: 82,
      ambition: 94,
      adaptability: 64,
      empathy: 54,
      courage: 92,
      independence: 74,
      justice: 84,
      diplomacy: 68,
      vision: 96,
    },
    distinctiveEssence:
      "You set the tempo for entire enterprises. Every cycle is a renewed voyage—facing resistance head-on so clarity and order prevail again at dawn.",
    strengths: [
      "Holding compelling, unmistakable long-range vision under pressure",
      "Consistent daily discipline and resilience through dark cycles",
      "Rallying institutions around clear order and purpose",
      "Taking decisive ownership at the highest level",
    ],
    blindSpots: [
      "Assuming your central vision automatically fits every smaller reality",
      "Growing rigid when succession or delegation becomes necessary",
      "Expecting constant brilliance from yourself without true rest",
    ],
    leadershipStyle:
      "Executive, radiant, and disciplined—anchoring teams around clear purpose and daily renewal.",
    decisionStyle:
      "Horizon-driven and resolute—balancing bold initiative with adherence to cosmic order.",
    mythologicalStory:
      "Revered from Heliopolis (Iunu) across three millennia of Egyptian civilization, Ra sails the solar barque across the sky by day and defends order through the nocturnal underworld (*Duat*), renewing light each morning.",
    regionalVariations:
      "Later unified with Theban Amun as Amun-Ra during the New Kingdom, anchoring imperial statecraft.",
    modernDistinction:
      "Presented from historical Egyptology strictly as an archetype of radiant leadership and disciplined renewal.",
    sources: [
      { title: "The Complete Gods and Goddesses of Ancient Egypt", author: "Richard H. Wilkinson", year: "2003" },
      { title: "The Search for God in Ancient Egypt", author: "Jan Assmann", year: "2001" },
    ],
  },
  {
    id: "anubis",
    slug: "anubis",
    imagePath: "/illustrations/world/anubis.svg",
    code: "ANUBIS",
    name: "Anubis",
    nativeName: "Inpu (Jnpw)",
    alternativeNames: ["Inpu", "Anpu"],
    mythologyId: "egyptian",
    culturalOrigin: "Ancient Egypt (Cynopolis & Abydos)",
    traditionLabel: "Ancient Egyptian Funerary Tradition",
    classification: "Egyptian Deity (Netjer)",
    title: "The Weigher of Truth",
    shortSummary:
      "Watchful, calm, and fiercely protective of integrity—you guide people cleanly through daunting transitions and test every claim against quiet truth.",
    domains: ["Thresholds & Guidance", "Moral Integrity", "Preservation", "Vigilance", "Justice"],
    symbols: ["Black jackal", "Balance scales", "Feather of Ma’at", "Embalming linen"],
    accentColor: "#8E7A56",
    emblemGlyph: "AN",
    traitWeights: {
      intellect: 76,
      leadership: 64,
      craftsmanship: 74,
      strategy: 76,
      ambition: 46,
      adaptability: 62,
      empathy: 78,
      courage: 76,
      independence: 80,
      justice: 98,
      diplomacy: 60,
      vision: 82,
    },
    distinctiveEssence:
      "When transitions grow solemn or difficult, you never panic or look away. You safeguard dignity, weigh honesty with surgical calm, and escort people safely across thresholds.",
    strengths: [
      "Unshakeable steadiness during crises, endings, and delicate transitions",
      "Impartial honesty—refusing flattery when real truth must be weighed",
      "Quiet, meticulous care for details that protect dignity and continuity",
      "Fierce reliability as guardian and confidant",
    ],
    blindSpots: [
      "Keeping heavy vigilance long after the room has moved on",
      "Appearing overly solemn or guarded in lighthearted spaces",
      "Bearing difficult emotional duties quietly without sharing the load",
    ],
    leadershipStyle:
      "Custodial, principled, and steady—guiding teams safely through high-stakes change.",
    decisionStyle:
      "Measured and conscience-led; you test every choice against unvarnished truth.",
    mythologicalStory:
      "Known in Egyptian as Inpu, Anubis was guardian of sacred necropolises, patron of preservation, and compassionate guide leading souls by the hand into the Hall of Two Truths to weigh the heart against the feather of Ma’at.",
    regionalVariations:
      "One of Egypt’s earliest attested deities from the First Dynasty, revered across Abydos and Cynopolis.",
    modernDistinction:
      "Framed from historical texts as a personality archetype of stewardship, vigilance, and moral calibration.",
    sources: [
      { title: "The Complete Gods and Goddesses of Ancient Egypt", author: "Richard H. Wilkinson", year: "2003" },
      { title: "Death and Salvation in Ancient Egypt", author: "Jan Assmann", year: "2005" },
    ],
  },
  {
    id: "horus",
    slug: "horus",
    imagePath: "/illustrations/world/horus.svg",
    code: "HORUS",
    name: "Horus",
    nativeName: "Heru (Ḥr)",
    alternativeNames: ["Heru", "Horus the Elder", "Horus of Edfu"],
    mythologyId: "egyptian",
    culturalOrigin: "Ancient Egypt (Edfu & Nekhen)",
    traditionLabel: "Ancient Egyptian Royal Tradition",
    classification: "Egyptian Deity (Netjer)",
    title: "The Falcon of Legitimate Order",
    shortSummary:
      "Focused, principled, and far-seeing—you combine high-altitude perspective with patient resolve to reclaim order and fulfill demanding duties.",
    domains: ["Kingship & Legitimacy", "High-Altitude Vision", "Protection", "Endurance", "Justice"],
    symbols: ["Falcon", "Wedjat Eye", "Double Crown", "Winged sun"],
    accentColor: "#C89B45",
    emblemGlyph: "HO",
    traitWeights: {
      intellect: 74,
      leadership: 92,
      craftsmanship: 50,
      strategy: 88,
      ambition: 88,
      adaptability: 68,
      empathy: 62,
      courage: 94,
      independence: 68,
      justice: 92,
      diplomacy: 68,
      vision: 92,
    },
    distinctiveEssence:
      "You see the entire valley from above, absorb setbacks without surrendering your cause, and restore rightful order through patience, courage, and clear legitimacy.",
    strengths: [
      "Combining sharp long-range sight with brave, decisive execution",
      "Persisting through long uphill contests until rightful standards prevail",
      "Earning respect through visible courage and adherence to principle",
      "Protecting communities and institutions under threat",
    ],
    blindSpots: [
      "Carrying an intense sense of duty that makes rest feel unearned",
      "Taking rivalry or usurpation deeply to heart",
      "Expecting relentless discipline from less mission-driven teammates",
    ],
    leadershipStyle:
      "Mission-driven, principled, and clear-sighted—restoring order and inspiring confidence.",
    decisionStyle:
      "Strategic and resolute; you survey the whole terrain before diving cleanly.",
    mythologicalStory:
      "Revered from Egypt’s earliest unification at Nekhen and immortalized at the Temple of Edfu, Horus (*Heru*, 'the distant one') represents clear sight, rightful kingship, and patient triumph over chaos (*Isfet*).",
    regionalVariations:
      "Venerated in multiple historic forms, including Horus the Elder (*Haroeris*) and Horus son of Isis (*Harsiesis*).",
    modernDistinction:
      "Used purely as a cultural archetype of principled ambition, vision, and perseverance.",
    sources: [
      { title: "The Complete Gods and Goddesses of Ancient Egypt", author: "Richard H. Wilkinson", year: "2003" },
      { title: "The Contendings of Horus and Seth", author: "Papyrus Chester Beatty I (Trans. Miriam Lichtheim)", year: "New Kingdom" },
    ],
  },
  {
    id: "isis",
    slug: "isis",
    imagePath: "/illustrations/world/isis.svg",
    code: "ISIS",
    name: "Isis",
    nativeName: "Aset (ꜣst)",
    alternativeNames: ["Aset", "Eset"],
    mythologyId: "egyptian",
    culturalOrigin: "Ancient Egypt (Philae & Busiris)",
    traditionLabel: "Ancient Egyptian Tradition",
    classification: "Egyptian Deity (Netjer)",
    title: "The Weaver of Restoration",
    shortSummary:
      "Fiercely devoted, deeply ingenious, and quietly unstoppable—you piece fractured things back together through intelligence, empathy, and strategic mastery.",
    domains: ["Restorative Wisdom", "Protective Devotion", "Ingenuity (Heka)", "Healing", "Statecraft"],
    symbols: ["Throne glyph (Aset)", "Outstretched wings", "Tyet knot", "Sistrum"],
    accentColor: "#C99E54",
    emblemGlyph: "IS",
    traitWeights: {
      intellect: 90,
      leadership: 82,
      craftsmanship: 74,
      strategy: 94,
      ambition: 70,
      adaptability: 86,
      empathy: 94,
      courage: 84,
      independence: 76,
      justice: 80,
      diplomacy: 90,
      vision: 88,
    },
    distinctiveEssence:
      "Where others walk away from ruins, you gather every missing piece, master the hidden craft required, and outthink every obstacle until life and purpose are restored.",
    strengths: [
      "Combining tender protective love with razor-sharp strategic resourcefulness",
      "Solving seemingly hopeless problems through patient ingenuity",
      "Uniting people around healing, renewal, and shared devotion",
      "Navigating power structures gracefully without sacrificing conscience",
    ],
    blindSpots: [
      "Carrying everyone’s restoration on your own shoulders until exhausted",
      "Using indirect strategic maneuvers when direct candor would be simpler",
      "Struggling to let broken projects go when they genuinely belong to the past",
    ],
    leadershipStyle:
      "Restorative, deeply strategic, and protective—elevating people while quietly mastering every detail.",
    decisionStyle:
      "Ingenuity- and care-led; you find clever, compassionate ways to preserve what matters most.",
    mythologicalStory:
      "Known in Egyptian as Aset ('Throne'), Isis was revered from the Old Kingdom through the island temple of Philae as master of *heka* (creative insight and healing speech), devoted protector of Horus, and restorer of Osiris—admired across the entire ancient Mediterranean for wisdom and loyalty.",
    regionalVariations:
      "Centered at Philae in Upper Egypt and Busiris in the Delta, later inspiring widespread classical literature.",
    modernDistinction:
      "Grounded in Egyptological scholarship strictly as an archetype of restorative intelligence and devotion.",
    sources: [
      { title: "The Complete Gods and Goddesses of Ancient Egypt", author: "Richard H. Wilkinson", year: "2003" },
      { title: "Isis in the Ancient World", author: "R. E. Witt", year: "1971" },
    ],
  },
  {
    id: "osiris",
    slug: "osiris",
    imagePath: "/illustrations/world/osiris.svg",
    code: "OSIRIS",
    name: "Osiris",
    nativeName: "Ausar / Wesir (Wsjr)",
    alternativeNames: ["Wesir", "Usir", "Ausar"],
    mythologyId: "egyptian",
    culturalOrigin: "Ancient Egypt (Abydos & Busiris)",
    traditionLabel: "Ancient Egyptian Tradition",
    classification: "Egyptian Deity (Netjer)",
    title: "The Pillar of Renewal",
    shortSummary:
      "Patient, humane, and anchored in enduring values—you cultivate civilizing institutions and prove that integrity outlasts every winter.",
    domains: ["Renewal & Agriculture", "Civil Law", "Enduring Legacy", "Moral Stewardship"],
    symbols: ["Djed pillar (stability)", "Crook and flail", "Sprouting grain", "Atef crown"],
    accentColor: "#638262",
    emblemGlyph: "OS",
    traitWeights: {
      intellect: 74,
      leadership: 80,
      craftsmanship: 62,
      strategy: 64,
      ambition: 52,
      adaptability: 60,
      empathy: 92,
      courage: 72,
      independence: 52,
      justice: 94,
      diplomacy: 84,
      vision: 86,
    },
    distinctiveEssence:
      "Your quiet durability is your superpower. Even after deep setbacks, you renew yourself without growing bitter—building culture, fairness, and abundance for generations.",
    strengths: [
      "Building civil, humane systems that endure beyond temporary rivalries",
      "Resilience through hardship without surrendering compassion",
      "Steady ethical authority that inspires deep institutional trust",
      "Thinking in generational cycles of planting and renewal",
    ],
    blindSpots: [
      "Trusting deceptive rivals too generously before verifying motives",
      "Moving cautiously when ruthless tactical speed is demanded",
      "Prioritizing harmony and legacy over immediate self-defense",
    ],
    leadershipStyle:
      "Stewardly, humane, and stabilizing—cultivating lawful fairness and long-term renewal.",
    decisionStyle:
      "Values-first and generational—measuring actions by what endures and nourishes others.",
    mythologicalStory:
      "Revered as Lord of Abydos and symbol of the annual Nile renewal, Osiris (*Wesir*) embodies civilizing agriculture, rightful judgment, and regeneration—teaching that integrity and renewal endure beyond disruption.",
    regionalVariations:
      "Abydos served as the foremost pilgrimage center for Osiris across Egypt for over two thousand years.",
    modernDistinction:
      "Used strictly as a historical cultural archetype of humane stewardship and renewal.",
    sources: [
      { title: "The Complete Gods and Goddesses of Ancient Egypt", author: "Richard H. Wilkinson", year: "2003" },
      { title: "The Origins of Osiris and His Cult", author: "J. Gwyn Griffiths", year: "1980" },
    ],
  },
  {
    id: "sekhmet",
    slug: "sekhmet",
    imagePath: "/illustrations/world/sekhmet.svg",
    code: "SEKHMET",
    name: "Sekhmet",
    nativeName: "Sḫmt (The Powerful One)",
    alternativeNames: ["Sachmis", "Eye of Ra"],
    mythologyId: "egyptian",
    culturalOrigin: "Ancient Egypt (Memphis & Karnak)",
    traditionLabel: "Ancient Egyptian Tradition",
    classification: "Egyptian Deity (Netjer)",
    title: "The Flame of Protection & Cure",
    shortSummary:
      "Unapologetically fierce when defending truth, yet deeply capable of healing—you bring decisive heat that burns away stagnation and protects your own.",
    domains: ["Fierce Protection", "Healing & Medicine", "Decisive Action", "Courage"],
    symbols: ["Lioness", "Solar disc", "Crimson linen", "Ankh"],
    accentColor: "#B34232",
    emblemGlyph: "SE",
    traitWeights: {
      intellect: 66,
      leadership: 88,
      craftsmanship: 58,
      strategy: 72,
      ambition: 84,
      adaptability: 64,
      empathy: 62,
      courage: 99,
      independence: 90,
      justice: 88,
      diplomacy: 38,
      vision: 66,
    },
    distinctiveEssence:
      "You carry both the surgeon’s precision and the lioness’s roar. You do not tolerate half-hearted remedies—when something threatens those you guard, you eliminate the danger cleanly.",
    strengths: [
      "Fearless, decisive intervention when crises demand unmistakable strength",
      "Dual capability for sharp diagnostics/healing and fierce boundary enforcement",
      "Refusing intimidation regardless of rank or opposition",
      "Energizing hesitant teams into bold, protective action",
    ],
    blindSpots: [
      "Overshooting with intensity when gentler persuasion would suffice",
      "Struggling to downshift once defensive adrenaline kicks in",
      "Intimidating well-meaning collaborators with blunt urgency",
    ],
    leadershipStyle:
      "Fierce, protective, and catalytic—clearing threats quickly and holding exacting standards.",
    decisionStyle:
      "Decisive and intense—acting cleanly to eradicate root threats and protect vital ground.",
    mythologicalStory:
      "Venerated alongside Ptah in Memphis, Sekhmet ('The Powerful One') was both lioness protector of Ma’at and patroness of ancient Egyptian physicians (*swnw*)—embodying the truth that fierce strength and healing mastery belong to the same disciplined force.",
    regionalVariations:
      "Hundreds of granodiorite statues of Sekhmet were commissioned by Amenhotep III for Karnak and his mortuary temple.",
    modernDistinction:
      "Presented purely from Egyptology as an archetype of fierce protection and decisive healing.",
    sources: [
      { title: "The Complete Gods and Goddesses of Ancient Egypt", author: "Richard H. Wilkinson", year: "2003" },
      { title: "Egyptian Mythology: A Guide to the Gods, Goddesses, and Traditions", author: "Geraldine Pinch", year: "2004" },
    ],
  },
  {
    id: "bastet",
    slug: "bastet",
    imagePath: "/illustrations/world/bastet.svg",
    code: "BASTET",
    name: "Bastet",
    nativeName: "Bꜣstt",
    alternativeNames: ["Bast", "Ubasti"],
    mythologyId: "egyptian",
    culturalOrigin: "Ancient Egypt (Bubastis / Per-Bast)",
    traditionLabel: "Ancient Egyptian Tradition",
    classification: "Egyptian Deity (Netjer)",
    title: "The Sentinel of Grace",
    shortSummary:
      "Warm, perceptive, and quietly poised—you cultivate joyful sanctuaries and disarm tension gracefully while remaining razor-sharp when boundaries matter.",
    domains: ["Sanctuary & Home", "Joy & Music", "Poised Vigilance", "Diplomacy", "Protection"],
    symbols: ["Seated bronze cat", "Sistrum rattle", "Aegis collar", "Perfumed oil jar"],
    accentColor: "#C59A5B",
    emblemGlyph: "BS",
    traitWeights: {
      intellect: 68,
      leadership: 62,
      craftsmanship: 72,
      strategy: 72,
      ambition: 56,
      adaptability: 88,
      empathy: 90,
      courage: 74,
      independence: 80,
      justice: 66,
      diplomacy: 92,
      vision: 64,
    },
    distinctiveEssence:
      "Your elegance conceals quiet vigilance. You create rooms filled with warmth, music, and ease—yet spot subtle danger instantly and guard your circle with effortless agility.",
    strengths: [
      "Balancing warm hospitality with sharp, independent personal boundaries",
      "Reading subtle mood shifts and soothing friction with poise",
      "Fierce quiet loyalty to home, craft, and trusted companions",
      "Agile grace under sudden change",
    ],
    blindSpots: [
      "Slipping away quietly instead of confronting recurring friction openly",
      "Guarding your inner self behind effortless charm",
      "Prioritizing immediate harmony over slow, uncomfortable restructuring",
    ],
    leadershipStyle:
      "Gracious, alert, and protective—building spirited, high-trust environments.",
    decisionStyle:
      "Intuitive and agile—combining warmth with keen boundary awareness.",
    mythologicalStory:
      "Celebrated annually at Bubastis in one of Egypt’s most joyful festivals recorded by Herodotus, Bastet evolved from fierce desert lioness protector into the graceful guardian of hearth, music, and quiet vigilance.",
    regionalVariations:
      "Centered in Per-Bast (Bubastis) in the Nile Delta, often paired with Sekhmet as the gentle and fierce facets of protection.",
    modernDistinction:
      "Framed from historical records purely as an archetype of poised warmth and independent vigilance.",
    sources: [
      { title: "The Complete Gods and Goddesses of Ancient Egypt", author: "Richard H. Wilkinson", year: "2003" },
      { title: "Histories (Book II)", author: "Herodotus", year: "c. 430 BCE" },
    ],
  },
  {
    id: "ptah",
    slug: "ptah",
    imagePath: "/illustrations/world/ptah.svg",
    code: "PTAH",
    name: "Ptah",
    nativeName: "Ptḥ",
    alternativeNames: ["Ptah-Tatenen", "Lord of Truth"],
    mythologyId: "egyptian",
    culturalOrigin: "Ancient Egypt (Memphis / Ineb-Hedj)",
    traditionLabel: "Memphite Craft & Creation Tradition",
    classification: "Egyptian Deity (Netjer)",
    title: "The Architect of Thought & Form",
    shortSummary:
      "You turn disciplined thought into enduring architecture—conceiving systems cleanly in your mind and executing them with exacting technical craft.",
    domains: ["Architecture & Craft", "Conception & Speech", "Sculpture", "Precision Systems", "Foundations"],
    symbols: ["Was-djed-ankh staff", "Sculptor’s chisel", "Plumb line", "Memphite stone"],
    accentColor: "#9A8968",
    emblemGlyph: "PT",
    traitWeights: {
      intellect: 92,
      leadership: 66,
      craftsmanship: 99,
      strategy: 82,
      ambition: 72,
      adaptability: 60,
      empathy: 56,
      courage: 60,
      independence: 74,
      justice: 80,
      diplomacy: 62,
      vision: 90,
    },
    distinctiveEssence:
      "Every lasting monument begins as clear thought before a single stone is cut. You unite conceptual elegance with master-builder discipline so ideas actually hold weight.",
    strengths: [
      "Translating abstract principles into concrete, durable designs and systems",
      "Exacting technical standards and patience for structural precision",
      "Calm, composed mastery that earns deep respect from fellow builders",
      "Seeing how aesthetic form and engineering integrity reinforce each other",
    ],
    blindSpots: [
      "Spending too long perfecting blueprints before testing in the real world",
      "Growing frustrated with sloppy shortcuts or improvisational chaos",
      "Focusing more on the edifice than the messy feelings inside it",
    ],
    leadershipStyle:
      "Master-builder and architectural—setting clean specifications and mentoring real craft.",
    decisionStyle:
      "Structural and deliberate; you ask whether a design will stand ten years from now.",
    mythologicalStory:
      "According to the famous Memphite Theology preserved on the Shabaka Stone, Ptah conceived the universe in his heart (mind) and brought it into being through spoken precision—becoming supreme patron of Egypt’s architects, metalworkers, and sculptors.",
    regionalVariations:
      "Chief deity of ancient Memphis, Egypt’s historic administrative capital.",
    modernDistinction:
      "Drawn from the Shabaka Stone and Egyptological sources strictly as an archetype of architectural creation.",
    sources: [
      { title: "Ancient Egyptian Literature, Vol. I (Memphite Theology)", author: "Miriam Lichtheim", year: "1973" },
      { title: "The Complete Gods and Goddesses of Ancient Egypt", author: "Richard H. Wilkinson", year: "2003" },
    ],
  },
  {
    id: "set",
    slug: "set",
    imagePath: "/illustrations/world/set.svg",
    code: "SET",
    name: "Set",
    nativeName: "Sutekh (Stẖ)",
    alternativeNames: ["Seth", "Sutekh"],
    mythologyId: "egyptian",
    culturalOrigin: "Ancient Egypt (Naqada / Nubt & Oasis Frontier)",
    traditionLabel: "Ancient Egyptian Frontier Tradition",
    classification: "Egyptian Deity (Netjer)",
    title: "The Disruptor of the Frontier",
    shortSummary:
      "Unconventional, audacious, and unafraid of turbulence—you shatter complacent orthodoxy and bring formidable nerve where polite order breaks down.",
    domains: ["Desert Frontiers", "Storms & Disruption", "Raw Strength", "Unconventional Power", "Defense Against Chaos"],
    symbols: ["Was scepter", "Desert wind", "Spear at the prow of Ra’s barque"],
    accentColor: "#A64533",
    emblemGlyph: "ST",
    traitWeights: {
      intellect: 72,
      leadership: 72,
      craftsmanship: 46,
      strategy: 84,
      ambition: 92,
      adaptability: 92,
      empathy: 34,
      courage: 94,
      independence: 99,
      justice: 48,
      diplomacy: 46,
      vision: 66,
    },
    distinctiveEssence:
      "You thrive on the wild edge outside polite palaces. Though disruptive to comfortable routines, you are the exact force an organization calls when polite rules fail against an existential threat.",
    strengths: [
      "Thriving in harsh, uncertain frontier conditions that break conventional minds",
      "Challenging stagnant consensus with bold, unapologetic energy",
      "Fierce competitive drive and high tactical audacity",
      "Defending the prow when chaos truly threatens the whole ship",
    ],
    blindSpots: [
      "Creating friction or rivalry simply to test who is strong enough to hold ground",
      "Prioritizing personal victory over collective peace and trust",
      "Burning bridges with allies who prefer steady governance",
    ],
    leadershipStyle:
      "Disruptive, bold, and frontier-hardened—breaking deadlocks and forcing decisive evolution.",
    decisionStyle:
      "Audacious and competitive—favoring asymmetric bold moves over timid consensus.",
    mythologicalStory:
      "Far more nuanced in Egyptian history than simple villainy: while Set challenged Horus for the throne in myth, he also stood every night at the prow of Ra’s solar barque spearing the chaos serpent Apophis—representing necessary frontier strength and disruptive vitality.",
    regionalVariations:
      "Venerated deeply in Upper Egypt (Naqada/Ombos), the Western Oases, and during the Ramesside Nineteenth Dynasty (Pharaohs Seti I and II).",
    modernDistinction:
      "Grounded in Egyptological scholarship as an archetype of fierce independence and frontier disruption.",
    sources: [
      { title: "Seth, God of Confusion", author: "Herman te Velde", year: "1967" },
      { title: "The Complete Gods and Goddesses of Ancient Egypt", author: "Richard H. Wilkinson", year: "2003" },
    ],
  },
];
