import type { MythologicalFigure } from "@/lib/types";

export const GREEK_FIGURES: MythologicalFigure[] = [
  {
    id: "athena",
    slug: "athena",
    imagePath: "/illustrations/world/athena.svg",
    code: "ATHENA",
    name: "Athena",
    nativeName: "Ἀθηνᾶ",
    alternativeNames: ["Pallas Athena", "Athene"],
    mythologyId: "greek",
    culturalOrigin: "Ancient Greece (Athens & Pan-Hellenic)",
    traditionLabel: "Classical Greek Tradition",
    classification: "Olympian Deity",
    title: "The Architect of Strategy",
    shortSummary:
      "You pair cool strategic intellect with disciplined craft—preferring foresight, structure, and clean leverage over brute escalation.",
    domains: ["Strategic Wisdom", "Civic Craft", "Statecraft", "Reasoned Justice", "Patronage of Skill"],
    symbols: ["Little owl (glaux)", "Olive branch", "Aegis", "Weaving loom"],
    accentColor: "#C7A15A",
    emblemGlyph: "AT",
    traitWeights: {
      intellect: 98,
      leadership: 84,
      craftsmanship: 90,
      strategy: 99,
      ambition: 76,
      adaptability: 72,
      empathy: 54,
      courage: 82,
      independence: 78,
      justice: 88,
      diplomacy: 74,
      vision: 90,
    },
    distinctiveEssence:
      "You win contests before the first loud clash even begins—through preparation, technical skill, and crisp judgment under pressure.",
    strengths: [
      "Breaking complex challenges into clear strategic sequences",
      "Maintaining emotional discipline when others react impulsively",
      "Combining intellectual depth with practical craftsmanship",
      "Upholding fair institutions and merit-based standards",
    ],
    blindSpots: [
      "Treating raw emotional messiness as an inconvenience to optimize away",
      "Expecting relentless composure from peers still processing uncertainty",
      "Prioritizing being right over inviting softer collaboration",
    ],
    leadershipStyle:
      "Architect and strategist—setting clear standards, designing strong systems, and rewarding competence.",
    decisionStyle:
      "Analytical and farsighted; you weigh probability, timing, and institutional integrity before moving.",
    mythologicalStory:
      "Patron deity of Athens and revered across the Greek world, Athena presides over disciplined strategy (*metis*), weaving, civic architecture, and reasoned law. Unlike Ares’s impulsive battlefield fury, Athena represents composed intelligence—gifting Athens the olive tree for enduring nourishment and advising heroes like Odysseus through foresight rather than chaos.",
    regionalVariations:
      "Honored as Athena Polias (guardian of the city) in Athens, Athena Ergane (patron of artisans), and Athena Promachos across classical Greek poleis.",
    modernDistinction:
      "Grounded in Hesiod, Homer, and Athenian civic art; used here strictly as a cultural personality archetype.",
    sources: [
      { title: "Theogony & Works and Days", author: "Hesiod", year: "c. 700 BCE" },
      { title: "Greek Religion", author: "Walter Burkert", year: "1985" },
    ],
  },
  {
    id: "zeus",
    slug: "zeus",
    imagePath: "/illustrations/world/zeus.svg",
    code: "ZEUS",
    name: "Zeus",
    nativeName: "Ζεύς",
    alternativeNames: ["Zeus Xenios", "Zeus Olympios"],
    mythologyId: "greek",
    culturalOrigin: "Ancient Greece (Olympia & Dodona)",
    traditionLabel: "Classical Greek Tradition",
    classification: "Olympian Deity",
    title: "The Sovereign of Command",
    shortSummary:
      "You gravitate naturally toward the center of gravity—taking visible responsibility, arbitrating competing factions, and setting decisive order.",
    domains: ["Sky & Thunder", "Sovereignty", "Oaths & Hospitality (Xenia)", "Supreme Arbitration"],
    symbols: ["Eagle", "Oak of Dodona", "Thunderbolt", "Scepter"],
    accentColor: "#D1A954",
    emblemGlyph: "ZE",
    traitWeights: {
      intellect: 70,
      leadership: 99,
      craftsmanship: 42,
      strategy: 82,
      ambition: 95,
      adaptability: 64,
      empathy: 44,
      courage: 88,
      independence: 72,
      justice: 82,
      diplomacy: 74,
      vision: 84,
    },
    distinctiveEssence:
      "When coalitions splinter and authority is vacant, you do not wait for consensus to emerge on its own—you take the helm and establish order.",
    strengths: [
      "Commanding large, competing factions with unmistakable authority",
      "Making decisive final calls when committees stall",
      "Thinking at macro scale across institutions and alliances",
      "Defending clear rules of hospitality, fairness, and accountability",
    ],
    blindSpots: [
      "Resisting accountability or feedback when you feel sovereign over a domain",
      "Confusing personal pride with institutional necessity",
      "Overlooking quiet detail-work while focused on grand authority",
    ],
    leadershipStyle:
      "Executive, decisive, and overarching—balancing power blocs while keeping final command clear.",
    decisionStyle:
      "Macro-level and authoritative; you weigh balance of power and swift resolution.",
    mythologicalStory:
      "Ruler of Mount Olympus and guardian of both sky and solemn oaths (*Zeus Horkios*) as well as hospitality to strangers (*Zeus Xenios*), Zeus represents the apex of political arbitration in classical Greek thought—maintaining order among fiercely competing powers.",
    regionalVariations:
      "Venerated at the ancient oracle of Dodona in Epirus, at Olympia as patron of the Panhellenic games, and on Mount Ida in Crete.",
    modernDistinction:
      "Interpreted from classical Greek literature solely as a personality archetype of high-visibility leadership.",
    sources: [
      { title: "The Iliad", author: "Homer", year: "c. 8th century BCE" },
      { title: "Greek Religion", author: "Walter Burkert", year: "1985" },
    ],
  },
  {
    id: "apollo",
    slug: "apollo",
    imagePath: "/illustrations/world/apollo.svg",
    code: "APOLLO",
    name: "Apollo",
    nativeName: "Ἀπόλλων",
    alternativeNames: ["Phoebus Apollo", "Pythian Apollo"],
    mythologyId: "greek",
    culturalOrigin: "Ancient Greece (Delphi & Delos)",
    traditionLabel: "Classical Greek Tradition",
    classification: "Olympian Deity",
    title: "The Measure of Radiance",
    shortSummary:
      "You pursue lucidity, proportion, and excellence—illuminating complex ideas through art, reasoned vision, and poised self-mastery.",
    domains: ["Light & Clarity", "Music & Poetry", "Prophecy (Delphi)", "Healing", "Proportion"],
    symbols: ["Kithara / lyre", "Laurel wreath", "Delphic tripod", "Solar bow"],
    accentColor: "#DFB868",
    emblemGlyph: "AP",
    traitWeights: {
      intellect: 88,
      leadership: 74,
      craftsmanship: 86,
      strategy: 70,
      ambition: 76,
      adaptability: 62,
      empathy: 62,
      courage: 70,
      independence: 68,
      justice: 76,
      diplomacy: 82,
      vision: 96,
    },
    distinctiveEssence:
      "Guided by the Delphic ideal of clarity and proportion, you turn disordered experience into coherent form—whether in ideas, music, diagnosis, or foresight.",
    strengths: [
      "Articulating complex visions with elegance, rhythm, and memorable clarity",
      "Maintaining high aesthetic and intellectual standards across your craft",
      "Seeing structural trends ahead of the curve",
      "Inspiring excellence through poise rather than chaos",
    ],
    blindSpots: [
      "Growing distant or prideful when work falls short of your polished ideal",
      "Struggling with messy, unresolved vulnerability",
      "Over-indexing on elegance when gritty improvisation is required",
    ],
    leadershipStyle:
      "Visionary, articulate, and standard-setting—elevating culture through clarity and craft.",
    decisionStyle:
      "Lucid and pattern-oriented, guided by proportion, truth, and long-term resonance.",
    mythologicalStory:
      "Lord of the oracle at Delphi—where the temple bore the maxims 'Know thyself' and 'Nothing in excess'—Apollo bridged prophecy, music, medicine, and intellectual light in Greek culture.",
    regionalVariations:
      "Honored on his mythic birthplace of Delos, at Delphi as Pythian Apollo, and in Sparta during the Karneia festival.",
    modernDistinction:
      "Drawn from classical literary and Delphic sources as a personality archetype of clarity and artistic intellect.",
    sources: [
      { title: "Homeric Hymn to Apollo", author: "Anonymous", year: "c. 6th century BCE" },
      { title: "Early Greek Myth", author: "Timothy Gantz", year: "1993" },
    ],
  },
  {
    id: "hermes",
    slug: "hermes",
    imagePath: "/illustrations/world/hermes.svg",
    code: "HERMES",
    name: "Hermes",
    nativeName: "Ἑρμῆς",
    alternativeNames: ["Hermes Psychopompos", "Hermes Logios"],
    mythologyId: "greek",
    culturalOrigin: "Ancient Greece (Arcadia & Pan-Hellenic)",
    traditionLabel: "Classical Greek Tradition",
    classification: "Olympian Deity",
    title: "The Messenger of Thresholds",
    shortSummary:
      "Fast-minded, fluent, and endlessly resourceful—you connect separate worlds, negotiate agile trades, and improvise openings where others see walls.",
    domains: ["Communication", "Trade & Commerce", "Travel & Borders", "Wit & Invention", "Mediation"],
    symbols: ["Kerykeion (herald’s staff)", "Winged sandals", "Roadside herms", "Tortoise-shell lyre"],
    accentColor: "#C59A58",
    emblemGlyph: "HE",
    traitWeights: {
      intellect: 86,
      leadership: 54,
      craftsmanship: 66,
      strategy: 88,
      ambition: 72,
      adaptability: 99,
      empathy: 60,
      courage: 64,
      independence: 86,
      justice: 54,
      diplomacy: 96,
      vision: 72,
    },
    distinctiveEssence:
      "Borders do not intimidate you; they energize you. You translate effortlessly across cultures, deals, and disciplines, always finding the nimble route through.",
    strengths: [
      "Inventive persuasion, rapid learning, and effortless cross-group translation",
      "Turning constraints into clever bargains and unconventional partnerships",
      "Staying light-footed and upbeat through rapidly shifting circumstances",
      "Bridging adversaries without getting trapped in ideological turf wars",
    ],
    blindSpots: [
      "Moving onto the next thrilling puzzle before finishing slow maintenance",
      "Testing rules playfully enough that traditionalists question your commitment",
      "Relying on charm and speed when patient depth would pay higher dividends",
    ],
    leadershipStyle:
      "Connector and catalyst—unlocking networks, accelerating momentum, and brokering breakthroughs.",
    decisionStyle:
      "Rapid, iterative, and opportunity-focused; you prefer reversible experiments over heavy commitments.",
    mythologicalStory:
      "Patron of travelers, merchants, orators, and boundary-crossers, Hermes invented the lyre on the day of his birth and negotiated peace with Apollo through sheer wit—embodying agile intelligence and mediation between realms.",
    regionalVariations:
      "Deeply rooted in mountainous Arcadia before spreading across every Greek marketplace (*agora*) and crossroads.",
    modernDistinction:
      "Used strictly as a cultural archetype of resourcefulness, fluency, and agile mediation.",
    sources: [
      { title: "Homeric Hymn to Hermes", author: "Anonymous", year: "c. 6th century BCE" },
      { title: "Hermes the Thief", author: "Norman O. Brown", year: "1947" },
    ],
  },
  {
    id: "ares",
    slug: "ares",
    imagePath: "/illustrations/world/ares.svg",
    code: "ARES",
    name: "Ares",
    nativeName: "Ἄρης",
    alternativeNames: ["Ares Enyalios"],
    mythologyId: "greek",
    culturalOrigin: "Ancient Greece (Thrace, Thebes & Sparta)",
    traditionLabel: "Classical Greek Tradition",
    classification: "Olympian Deity",
    title: "The Vanguard of Nerve",
    shortSummary:
      "Direct, visceral, and fiercely protective—when talk stalls and action demands raw nerve, you refuse to flinch or hide behind excuses.",
    domains: ["Physical Courage", "Direct Action", "Fierce Loyalty", "Conflict & Endurance"],
    symbols: ["Bronze spear", "Crested helmet", "Shield", "Wild boar"],
    accentColor: "#9E362E",
    emblemGlyph: "AR",
    traitWeights: {
      intellect: 44,
      leadership: 78,
      craftsmanship: 46,
      strategy: 52,
      ambition: 84,
      adaptability: 64,
      empathy: 48,
      courage: 99,
      independence: 84,
      justice: 62,
      diplomacy: 28,
      vision: 44,
    },
    distinctiveEssence:
      "You cut straight past passive-aggressive politics to honest confrontation. Your passion is unmistakable, and your loyalty to those in your trench is absolute.",
    strengths: [
      "Stepping forward immediately when high-pressure crises freeze cautious peers",
      "Radical candor—people always know exactly where they stand with you",
      "Fierce protective devotion to friends, kin, and causes you believe in",
      "High physical and emotional drive under confrontation",
    ],
    blindSpots: [
      "Escalating conflicts that could have been disarmed cleanly with patience",
      "Mistaking calm diplomacy for weakness or evasion",
      "Reacting at full intensity before mapping long-term consequences",
    ],
    leadershipStyle:
      "Front-line and high-energy—leading through raw bravery, momentum, and fierce solidarity.",
    decisionStyle:
      "Immediate, gut-driven, and bold; you trust decisive confrontation over prolonged hesitation.",
    mythologicalStory:
      "In Greek tradition, Ares embodies the raw, unfiltered courage and peril of combat—feared by Athenian poets yet honored in Thebes and Sparta as an ancestor of fearless defenders and protector of kin.",
    regionalVariations:
      "More ambivalently treated in Homeric poetry than in Sparta, Thebes, and Tegea, where Ares received civic cult honors.",
    modernDistinction:
      "Presented purely as an archetype of direct courage, candor, and fierce vitality.",
    sources: [
      { title: "The Iliad", author: "Homer", year: "c. 8th century BCE" },
      { title: "Greek Religion", author: "Walter Burkert", year: "1985" },
    ],
  },
  {
    id: "poseidon",
    slug: "poseidon",
    imagePath: "/illustrations/world/poseidon.svg",
    code: "POSEIDON",
    name: "Poseidon",
    nativeName: "Ποσειδῶν",
    alternativeNames: ["Enosichthon (Earth-Shaker)", "Poseidon Hippios"],
    mythologyId: "greek",
    culturalOrigin: "Ancient Greece (Corinth, Sunion & Aegean Coast)",
    traditionLabel: "Classical Greek Tradition",
    classification: "Olympian Deity",
    title: "The Tide of Depth & Force",
    shortSummary:
      "Deeply passionate, territorial, and powerful in scope—you carry immense emotional current beneath a composed exterior and reshape landscapes when moved.",
    domains: ["Oceans & Currents", "Seismic Force", "Exploration", "Horses & Momentum", "Depth"],
    symbols: ["Trident", "Sea waves", "Chariot horses", "Coastal temples"],
    accentColor: "#466E82",
    emblemGlyph: "PO",
    traitWeights: {
      intellect: 58,
      leadership: 86,
      craftsmanship: 54,
      strategy: 68,
      ambition: 86,
      adaptability: 76,
      empathy: 58,
      courage: 90,
      independence: 88,
      justice: 64,
      diplomacy: 46,
      vision: 72,
    },
    distinctiveEssence:
      "You operate in tidal scales rather than small increments—generous and expansive when respected, formidable and unforgettable when boundaries are crossed.",
    strengths: [
      "Bringing monumental energy and ambition to ventures that require real scale",
      "Unshakeable presence in turbulent, unpredictable environments",
      "Deep loyalty to your territory, craft, and trusted circle",
      "Refusing to be boxed inside narrow conventions",
    ],
    blindSpots: [
      "Nursing long memories of slights or broken respect",
      "Letting intense moods ripple outward onto unsuspecting teammates",
      "Resisting compromise once you feel your domain is challenged",
    ],
    leadershipStyle:
      "Commanding, expansive, and deeply felt—rallying people around bold horizons and fierce allegiance.",
    decisionStyle:
      "Instinctive and high-impact, driven by territory, respect, and emotional conviction.",
    mythologicalStory:
      "Sovereign of the seas, freshwater springs, horses, and earthquakes (*Enosichthon*), Poseidon was one of the oldest attested deities in Mycenaean Linear B tablets—symbolizing untamable natural majesty and maritime reach.",
    regionalVariations:
      "Especially central in Mycenaean Pylos, Corinth (site of the Isthmian Games), and coastal maritime colonies.",
    modernDistinction:
      "Used strictly as a classical archetype of emotional scale, independence, and formidable resolve.",
    sources: [
      { title: "The Odyssey", author: "Homer", year: "c. 8th century BCE" },
      { title: "Early Greek Myth", author: "Timothy Gantz", year: "1993" },
    ],
  },
  {
    id: "artemis",
    slug: "artemis",
    imagePath: "/illustrations/world/artemis.svg",
    code: "ARTEMIS",
    name: "Artemis",
    nativeName: "Ἄρτεμις",
    alternativeNames: ["Artemis Agrotera", "Artemis Orthia"],
    mythologyId: "greek",
    culturalOrigin: "Ancient Greece (Ephesus, Brauron & Arcadia)",
    traditionLabel: "Classical Greek Tradition",
    classification: "Olympian Deity",
    title: "The Sovereign of the Untamed",
    shortSummary:
      "Fiercely self-directed, alert, and protective of what is vulnerable—you walk your own compass with quiet precision and zero interest in conformity.",
    domains: ["Wilderness & Autonomy", "Precision Focus", "Protection of the Vulnerable", "Moonlight Clarity"],
    symbols: ["Silver bow", "Crescent moon", "Stag", "Cypress tree"],
    accentColor: "#9AA7AF",
    emblemGlyph: "AM",
    traitWeights: {
      intellect: 72,
      leadership: 66,
      craftsmanship: 64,
      strategy: 78,
      ambition: 64,
      adaptability: 84,
      empathy: 70,
      courage: 88,
      independence: 99,
      justice: 82,
      diplomacy: 42,
      vision: 76,
    },
    distinctiveEssence:
      "You cannot be bought, crowded, or domesticated by social applause. Your loyalty is fiercely earned, your focus is razor-sharp, and your protection of the vulnerable is non-negotiable.",
    strengths: [
      "Complete inner autonomy—making clear choices free from peer pressure",
      "Keen situational awareness and patient precision before acting",
      "Fierce protection of underdogs, youth, and natural integrity",
      "Self-reliance in sparse or challenging terrain",
    ],
    blindSpots: [
      "Keeping emotional distance long after someone has earned trust",
      "Reacting sharply when anyone crosses your personal boundaries",
      "Preferring solo mastery over collaborative compromise",
    ],
    leadershipStyle:
      "Autonomous, vigilant, and protective—leading lean, high-trust teams by example and focus.",
    decisionStyle:
      "Sharp, observant, and boundary-clear; you wait quietly until the exact right moment.",
    mythologicalStory:
      "Honored widely across Greece—from Brauron and Sparta to Ephesus—Artemis stands for sovereign independence, untouched wilderness, keen archery, and the fierce safeguarding of transitions and the young.",
    regionalVariations:
      "Worshipped in diverse forms, from the fleet huntress of Arcadia to the great civic protector Artemis of Ephesus.",
    modernDistinction:
      "Interpreted from classical literature purely as a cultural archetype of autonomy and protective focus.",
    sources: [
      { title: "Homeric Hymns to Artemis", author: "Anonymous", year: "c. 6th century BCE" },
      { title: "Greek Religion", author: "Walter Burkert", year: "1985" },
    ],
  },
  {
    id: "hades",
    slug: "hades",
    imagePath: "/illustrations/world/hades.svg",
    code: "HADES",
    name: "Hades",
    nativeName: "ᾍδης",
    alternativeNames: ["Plouton (The Wealth-Giver)", "Aidoneus"],
    mythologyId: "greek",
    culturalOrigin: "Ancient Greece (Eleusis & Elis)",
    traditionLabel: "Classical Greek Tradition",
    classification: "Chthonic Deity",
    title: "The Custodian of Depth",
    shortSummary:
      "Private, unsentimental, and relentlessly fair—you do not chase applause, preferring quiet stewardship of deep resources, oaths, and enduring truths.",
    domains: ["Hidden Wealth (Plouton)", "Unbiased Law", "Depth & Permanence", "Solemn Oaths"],
    symbols: ["Helm of invisibility", "Cypress & narcissus", "Keys of the threshold", "Cornucopia (as Plouton)"],
    accentColor: "#6B6763",
    emblemGlyph: "HA",
    traitWeights: {
      intellect: 86,
      leadership: 78,
      craftsmanship: 56,
      strategy: 88,
      ambition: 64,
      adaptability: 52,
      empathy: 50,
      courage: 74,
      independence: 92,
      justice: 94,
      diplomacy: 48,
      vision: 86,
    },
    distinctiveEssence:
      "Noise and vanity mean nothing to you. In a culture addicted to spectacle, you quietly keep the ledger straight, respect unvarnished reality, and honor every bargain to the letter.",
    strengths: [
      "Unflinching realism—facing hard facts others avoid discussing",
      "Strict impartiality and fidelity to agreements without favoritism",
      "Quiet mastery of foundational infrastructure and hidden value",
      "Deep calm and self-possession immune to fleeting trends",
    ],
    blindSpots: [
      "Appearing austere or unapproachable to warmer, expressive peers",
      "Holding rigid rules even when compassionate flexibility would heal more",
      "Withdrawing from visibility when your voice is actually needed",
    ],
    leadershipStyle:
      "Quiet, rigorous, and deeply equitable—building enduring stewardship away from the spotlight.",
    decisionStyle:
      "Unsentimental, principled, and long-horizon; you judge by permanence and fairness.",
    mythologicalStory:
      "In authentic Greek tradition—unlike modern pop caricatures—Hades is neither evil nor chaotic. Also invoked respectfully as *Plouton* ('wealth-giver' of subterranean minerals and fertile soil), he administers the underworld with impartial law, keeping solemn boundaries intact.",
    regionalVariations:
      "Closely linked with Persephone and Demeter in the Eleusinian Mysteries as Plouton, source of agricultural and mineral abundance.",
    modernDistinction:
      "Grounded in authentic classical Greek sources, distinguishing Hades from later medieval devil tropes.",
    sources: [
      { title: "Homeric Hymn to Demeter", author: "Anonymous", year: "c. 6th century BCE" },
      { title: "The Cults of the Greek States", author: "Lewis Richard Farnell", year: "1896–1909" },
    ],
  },
  {
    id: "hephaestus",
    slug: "hephaestus",
    imagePath: "/illustrations/world/hephaestus.svg",
    code: "HEPHAESTUS",
    name: "Hephaestus",
    nativeName: "Ἥφαιστος",
    alternativeNames: ["Hephaistos"],
    mythologyId: "greek",
    culturalOrigin: "Ancient Greece (Lemnos & Athens)",
    traditionLabel: "Classical Greek Tradition",
    classification: "Olympian Deity",
    title: "The Master of the Forge",
    shortSummary:
      "Patient, inventive, and deeply grounded in making—you let extraordinary workmanship outlive every slight and answer doubt with finished artifacts.",
    domains: ["Artisanship", "Engineering & Invention", "Metallurgy", "Resilience", "Architecture"],
    symbols: ["Blacksmith tongs", "Hammer & anvil", "Volcanic forge", "Mechanical marvels"],
    accentColor: "#B66639",
    emblemGlyph: "HP",
    traitWeights: {
      intellect: 84,
      leadership: 46,
      craftsmanship: 99,
      strategy: 68,
      ambition: 72,
      adaptability: 76,
      empathy: 64,
      courage: 72,
      independence: 84,
      justice: 72,
      diplomacy: 42,
      vision: 76,
    },
    distinctiveEssence:
      "You don’t chase charisma contests—you build things so ingenious and durable that the entire room depends on your craft.",
    strengths: [
      "Inventive problem-solving and world-class technical craftsmanship",
      "Quiet resilience—turning past setbacks into unmatched skill",
      "Deep patience for iterating until an object or system works flawlessly",
      "Humility combined with fierce pride in genuine workmanship",
    ],
    blindSpots: [
      "Retreating into the workshop instead of advocating openly for your work",
      "Holding quiet resentment when polish or politics gets credited over craft",
      "Perfectionism that delays sharing prototypes early",
    ],
    leadershipStyle:
      "Craft-led and mentoring—raising the bar through ingenuity, rigor, and tangible excellence.",
    decisionStyle:
      "Iterative and material—testing ideas against real-world physics and long-term durability.",
    mythologicalStory:
      "Master smith of Olympus and revered alongside Athena by Athenian artisans (*Hephaisteia*), Hephaestus crafted everything from Achilles’ storied shield to self-moving bronze tripods—proving that patient ingenuity endures beyond surface glamour.",
    regionalVariations:
      "Particularly honored on the volcanic island of Lemnos and in Athens’s artisan quarter around the Temple of Hephaestus.",
    modernDistinction:
      "Presented purely as an archetype of engineering creativity, resilience, and devotion to craft.",
    sources: [
      { title: "The Iliad (Book 18 — Shield of Achilles)", author: "Homer", year: "c. 8th century BCE" },
      { title: "Greek Religion", author: "Walter Burkert", year: "1985" },
    ],
  },
  {
    id: "aphrodite",
    slug: "aphrodite",
    imagePath: "/illustrations/world/aphrodite.svg",
    code: "APHRODITE",
    name: "Aphrodite",
    nativeName: "Ἀφροδίτη",
    alternativeNames: ["Aphrodite Ourania", "Aphrodite Pandemos"],
    mythologyId: "greek",
    culturalOrigin: "Ancient Greece & Cyprus (Paphos & Kythera)",
    traditionLabel: "Classical Greek Tradition",
    classification: "Olympian Deity",
    title: "The Magnet of Resonance",
    shortSummary:
      "You understand desire, beauty, and emotional magnetism as real civic forces—shaping culture and alliances through irresistible presence and human attunement.",
    domains: ["Beauty & Aesthetics", "Persuasion", "Love & Cohesion", "Emotional Intelligence", "Civic Harmony"],
    symbols: ["Sea-shell", "Myrtle", "Dove", "Polished bronze mirror"],
    accentColor: "#C97C67",
    emblemGlyph: "AF",
    traitWeights: {
      intellect: 62,
      leadership: 64,
      craftsmanship: 78,
      strategy: 72,
      ambition: 70,
      adaptability: 80,
      empathy: 86,
      courage: 60,
      independence: 76,
      justice: 52,
      diplomacy: 98,
      vision: 64,
    },
    distinctiveEssence:
      "You know that people rarely move for dry spreadsheets alone—they move for what moves their heart. You sense emotional atmosphere immediately and turn connection into creative power.",
    strengths: [
      "Reading subtle social dynamics and uniting people through genuine warmth",
      "Refined aesthetic sensibility that transforms ordinary work into magnetic experience",
      "Persuasive charm that wins allies without needing force",
      "Celebrating vitality, pleasure, and emotional honesty openly",
    ],
    blindSpots: [
      "Growing impatient with dry technical systems that lack human warmth",
      "Over-investing in approval or emotional chemistry over structural reliability",
      "Taking relational slights sharply when pride is touched",
    ],
    leadershipStyle:
      "Magnetic, aesthetic, and relational—mobilizing teams through inspiration, taste, and cohesion.",
    decisionStyle:
      "Heart-intelligent and relational—sensing what sparks genuine human alignment and desire.",
    mythologicalStory:
      "Revered from Paphos in Cyprus across the Greek world—including as *Aphrodite Pandemos*, patron of civic unity in Athens—she embodies not mere vanity, but the cohesive power of beauty, longing, and persuasion that binds communities.",
    regionalVariations:
      "Honored in Sparta and Kythera even in an armed aspect (*Aphrodite Areia*), revealing far deeper historical complexity than later romantic caricatures.",
    modernDistinction:
      "Grounded in classical sources as an archetype of aesthetic intelligence, persuasion, and emotional gravity.",
    sources: [
      { title: "Homeric Hymn to Aphrodite", author: "Anonymous", year: "c. 7th century BCE" },
      { title: "Aphrodite", author: "Monica S. Cyrino", year: "2010" },
    ],
  },
  {
    id: "demeter",
    slug: "demeter",
    imagePath: "/illustrations/world/demeter.svg",
    code: "DEMETER",
    name: "Demeter",
    nativeName: "Δημήτηρ",
    alternativeNames: ["Demeter Thesmophoros (Law-Bringer)"],
    mythologyId: "greek",
    culturalOrigin: "Ancient Greece (Eleusis & Sicily)",
    traditionLabel: "Classical Greek Tradition",
    classification: "Olympian Deity",
    title: "The Keeper of Harvest & Law",
    shortSummary:
      "Generous, steady, and fiercely devoted to what sustains life—you nurture people patiently, yet stand immovable when what you protect is harmed.",
    domains: ["Harvest & Abundance", "Civic Law (Thesmophoria)", "Nurturing Stewardship", "Seasonal Renewal"],
    symbols: ["Golden wheat sheaf", "Torch of Eleusis", "Poppy", "Harvest basket"],
    accentColor: "#B5934C",
    emblemGlyph: "DE",
    traitWeights: {
      intellect: 66,
      leadership: 72,
      craftsmanship: 72,
      strategy: 62,
      ambition: 50,
      adaptability: 64,
      empathy: 99,
      courage: 80,
      independence: 58,
      justice: 86,
      diplomacy: 78,
      vision: 74,
    },
    distinctiveEssence:
      "Your generosity is foundational rather than performative. People underestimate your steel until something precious is threatened—then you can halt an entire season to restore justice.",
    strengths: [
      "Sustaining teams and families through long, patient seasons of growth",
      "Combining deep warmth with unshakeable protective resolve",
      "Honoring natural rhythms—knowing when to plant, wait, and reap",
      "Building practical institutions that feed and shelter everyone",
    ],
    blindSpots: [
      "Grieving deeply and withdrawing warmth completely when trust is violated",
      "Over-protecting people who need space to risk their own mistakes",
      "Putting collective nourishment ahead of your own renewal",
    ],
    leadershipStyle:
      "Sustaining, ethical, and protective—cultivating abundance and standing firm for your people.",
    decisionStyle:
      "Stewardship-oriented and seasonal—prioritizing long-term nourishment and human well-being.",
    mythologicalStory:
      "Honored at Eleusis and across the Greek civic calendar as *Demeter Thesmophoros* (bringer of settled law and agriculture), her search for Persephone demonstrates maternal devotion fierce enough to compel Olympus itself into settlement.",
    regionalVariations:
      "Central to the Eleusinian Mysteries near Athens and the women-led Thesmophoria civic festivals across Greece.",
    modernDistinction:
      "Presented purely as an archetype of generous stewardship, endurance, and protective devotion.",
    sources: [
      { title: "Homeric Hymn to Demeter", author: "Anonymous", year: "c. 6th century BCE" },
      { title: "Eleusis: Archetypal Image of Mother and Daughter", author: "Carl Kerényi", year: "1967" },
    ],
  },
  {
    id: "hera",
    slug: "hera",
    imagePath: "/illustrations/world/hera.svg",
    code: "HERA",
    name: "Hera",
    nativeName: "Ἥρα",
    alternativeNames: ["Hera Basileia (Queen)", "Argive Hera"],
    mythologyId: "greek",
    culturalOrigin: "Ancient Greece (Argos, Samos & Olympia)",
    traditionLabel: "Classical Greek Tradition",
    classification: "Olympian Deity",
    title: "The Guardian of Covenants",
    shortSummary:
      "Dignified, exacting, and fiercely loyal to solemn commitments—you defend institutional honor and expect promises to be kept without excuses.",
    domains: ["Sovereignty", "Covenants & Loyalty", "Institutional Dignity", "Legacy"],
    symbols: ["Diadem crown", "Peacock", "Pomegranate", "Royal scepter"],
    accentColor: "#B08949",
    emblemGlyph: "HR",
    traitWeights: {
      intellect: 70,
      leadership: 92,
      craftsmanship: 52,
      strategy: 84,
      ambition: 84,
      adaptability: 50,
      empathy: 62,
      courage: 82,
      independence: 68,
      justice: 90,
      diplomacy: 78,
      vision: 76,
    },
    distinctiveEssence:
      "You take vows, institutions, and dignity seriously. When you give someone your allegiance, you guard their house fiercely—and expect the same unyielding honor in return.",
    strengths: [
      "Upholding high standards of loyalty, governance, and institutional pride",
      "Strategic sharpness in protecting long-term partnerships and legitimacy",
      "Commanding poise and unshakeable dignity under public scrutiny",
      "Defending solemn agreements against casual betrayal",
    ],
    blindSpots: [
      "Finding it extraordinarily hard to forgive perceived disloyalty",
      "Holding rigid expectations about hierarchy or proper form",
      "Channeling hurt pride into sharp, enduring opposition",
    ],
    leadershipStyle:
      "Regal, loyal, and exacting—protecting institutional cohesion and holding partners to clear covenants.",
    decisionStyle:
      "Honor- and legitimacy-driven; you protect enduring commitments over momentary convenience.",
    mythologicalStory:
      "One of the most ancient civic sovereigns of Greece—honored with monumental temples at Samos and Argos long before Athens rose—Hera presided over queenship, lawful union, and the dignity of sovereign order.",
    regionalVariations:
      "Venerated at the Heraion of Samos and Argos as supreme civic protector, far richer than reductive literary caricatures.",
    modernDistinction:
      "Drawn from classical archaeology and literature as an archetype of institutional loyalty and sovereign dignity.",
    sources: [
      { title: "Hera: The Goddess and Her Myths", author: "Joan V. O’Brien", year: "1993" },
      { title: "Greek Religion", author: "Walter Burkert", year: "1985" },
    ],
  },
];
