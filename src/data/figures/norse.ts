import type { MythologicalFigure } from "@/lib/types";

export const NORSE_FIGURES: MythologicalFigure[] = [
  {
    id: "odin",
    slug: "odin",
    imagePath: "/illustrations/world/odin.svg",
    code: "ODIN",
    name: "Odin",
    nativeName: "Óðinn",
    alternativeNames: ["Allfather", "Grímnir", "Hár"],
    mythologyId: "norse",
    culturalOrigin: "Old Norse / Scandinavia",
    traditionLabel: "Norse Eddic Tradition",
    classification: "Norse Deity (Æsir)",
    title: "The Seeker of Deep Sight",
    shortSummary:
      "Relentlessly curious, strategic, and willing to pay steep prices for insight—you study the hidden pattern of events far beyond the visible horizon.",
    domains: ["Wisdom & Inquiry", "Poetry", "Grand Strategy", "Foresight", "Runic Knowledge"],
    symbols: ["Ravens Huginn & Muninn", "Spear Gungnir", "Ash tree Yggdrasil", "Traveler’s cloak"],
    accentColor: "#6F889A",
    emblemGlyph: "OD",
    traitWeights: {
      intellect: 99,
      leadership: 88,
      craftsmanship: 58,
      strategy: 98,
      ambition: 84,
      adaptability: 84,
      empathy: 44,
      courage: 82,
      independence: 90,
      justice: 58,
      diplomacy: 76,
      vision: 99,
    },
    distinctiveEssence:
      "Comfort never competes with truth in your mind. You gather perspectives from everywhere—disguising your pride if necessary—just to see one layer deeper than anyone else.",
    strengths: [
      "Voracious intellectual hunger and cross-disciplinary synthesis",
      "Playing intricate long-horizon strategies while others react to noise",
      "Willingness to sacrifice short-term comfort for enduring wisdom",
      "Inspiring others through compelling stories and grand vision",
    ],
    blindSpots: [
      "Holding cards so close to your chest that allies struggle to read your motives",
      "Treating people occasionally as pieces on a larger strategic board",
      "Obsessing over future risks rather than enjoying present stability",
    ],
    leadershipStyle:
      "Visionary, enigmatic, and deeply strategic—orchestrating long campaigns through knowledge and narrative.",
    decisionStyle:
      "Calculated and farsighted—willing to absorb short-term costs for decisive strategic insight.",
    mythologicalStory:
      "In the Poetic and Prose Eddas, Odin travels the Nine Realms in disguise, sacrifices an eye at Mímir’s well for wisdom, and endures nine nights on Yggdrasil to win the runes—embodying the restless cost of deep knowledge.",
    regionalVariations:
      "Attested across Scandinavia and Germanic Europe (Old English Wōden, Old High German Wuotan) with varied roles as poet, wanderer, and chieftain.",
    modernDistinction:
      "Drawn from Eddic texts solely as a cultural archetype of relentless inquiry and long-horizon strategy.",
    sources: [
      { title: "The Poetic Edda (Hávamál & Völuspá)", author: "Trans. Carolyne Larrington", year: "2014" },
      { title: "The Prose Edda", author: "Snorri Sturluson", year: "c. 1220" },
    ],
  },
  {
    id: "thor",
    slug: "thor",
    imagePath: "/illustrations/world/thor.svg",
    code: "THOR",
    name: "Thor",
    nativeName: "Þórr",
    alternativeNames: ["Donar", "Vingþórr"],
    mythologyId: "norse",
    culturalOrigin: "Old Norse / Scandinavia",
    traditionLabel: "Norse Eddic Tradition",
    classification: "Norse Deity (Æsir)",
    title: "The Shield of the Commons",
    shortSummary:
      "Direct, hearty, and fiercely dependable—you answer threats head-on, protect ordinary people without pretension, and let honest effort speak louder than riddles.",
    domains: ["Protection", "Thunder & Storms", "Strength & Grit", "Consecration", "Stalwart Loyalty"],
    symbols: ["Hammer Mjölnir", "Iron gauntlets", "Oak", "Storm anvil"],
    accentColor: "#B87A44",
    emblemGlyph: "TH",
    traitWeights: {
      intellect: 52,
      leadership: 82,
      craftsmanship: 62,
      strategy: 56,
      ambition: 74,
      adaptability: 60,
      empathy: 76,
      courage: 99,
      independence: 72,
      justice: 86,
      diplomacy: 48,
      vision: 52,
    },
    distinctiveEssence:
      "You have zero patience for courtly pretension. When storms break or someone threatens your people, you show up immediately with unshakeable nerve and genuine warmth.",
    strengths: [
      "Extraordinary dependability—friends know you will arrive when trouble hits",
      "Direct, refreshingly honest communication without hidden games",
      "Physical and mental endurance during grinding, uphill work",
      "Generous protective loyalty toward everyday people",
    ],
    blindSpots: [
      "Charging directly at subtle traps that require diplomacy or patient finesse",
      "Quick flashes of temper when deceived or provoked",
      "Underestimating long-term political maneuvering",
    ],
    leadershipStyle:
      "Stalwart, approachable, and front-line—inspiring fierce loyalty through shared grit and protection.",
    decisionStyle:
      "Straightforward and courageous—choosing the honest, protective action without overthinking.",
    mythologicalStory:
      "Most widely venerated deity among everyday Norse farmers, craftspeople, and seafarers, Thor defends both Asgard and Midgard against existential threats, consecrating community milestones and oaths with Mjölnir.",
    regionalVariations:
      "Archaeological hammer pendants across Iceland, Sweden, Norway, and Denmark attest to Thor’s deep popular appeal across social strata.",
    modernDistinction:
      "Grounded in Eddic and archaeological sources strictly as a personality archetype of dependable courage.",
    sources: [
      { title: "The Prose Edda", author: "Snorri Sturluson", year: "c. 1220" },
      { title: "Dictionary of Northern Mythology", author: "Rudolf Simek", year: "1993" },
    ],
  },
  {
    id: "loki",
    slug: "loki",
    imagePath: "/illustrations/world/loki.svg",
    code: "LOKI",
    name: "Loki",
    nativeName: "Loki Laufeyjarson",
    alternativeNames: ["Loptr", "Hveðrungr"],
    mythologyId: "norse",
    culturalOrigin: "Old Norse / Scandinavia",
    traditionLabel: "Norse Eddic Tradition",
    classification: "Norse Trickster Figure",
    title: "The Spark of Improvisation",
    shortSummary:
      "Quicksilver-minded, irreverent, and impossibly inventive—you crack rigid stalemates with lateral wit and expose every unspoken hypocrisy in the room.",
    domains: ["Lateral Wit", "Shapeshifting Adaptability", "Catalytic Disruption", "Clever Bargains"],
    symbols: ["Braided flame", "Woven net", "Twin masks of irony"],
    accentColor: "#B84C35",
    emblemGlyph: "LO",
    traitWeights: {
      intellect: 90,
      leadership: 44,
      craftsmanship: 66,
      strategy: 90,
      ambition: 72,
      adaptability: 99,
      empathy: 42,
      courage: 66,
      independence: 98,
      justice: 42,
      diplomacy: 84,
      vision: 68,
    },
    distinctiveEssence:
      "No rigid box can hold you. Whenever everyone else runs out of respectable options, your sharp improvisation and willingness to break taboos produce the unexpected escape hatch.",
    strengths: [
      "Thinking ten angles sideways when conventional plans hit dead ends",
      "Puncturing pompous groupthink with sharp timing and humor",
      "Chameleon-like adaptability across wildly varied social worlds",
      "Brokering ingenious fixes under impossible deadlines",
    ],
    blindSpots: [
      "Stirring turbulence out of boredom or wounded pride",
      "Eroding long-term trust when cleverness crosses into manipulation",
      "Escaping consequences until resentments accumulate around you",
    ],
    leadershipStyle:
      "Catalytic and subversive—breaking stale rules and injecting radical creativity.",
    decisionStyle:
      "Improvisational and unconventional—seeking clever leverage over brute compliance.",
    mythologicalStory:
      "Blood-brother to Odin yet outsider among the Æsir, Loki is the indispensable catalyst of Norse myth—both causing crises and engineering Asgard’s greatest treasures (including Mjölnir and Gungnir) through audacious cunning.",
    regionalVariations:
      "Preserved primarily in Icelandic Eddic poetry and Snorri’s Prose Edda, with no evidence of formal temple cult.",
    modernDistinction:
      "Presented accurately as a mythic trickster catalyst—explored here for agility and unconventional wit.",
    sources: [
      { title: "The Poetic Edda (Lokasenna)", author: "Trans. Carolyne Larrington", year: "2014" },
      { title: "Loki", author: "Jan de Vries", year: "1933" },
    ],
  },
  {
    id: "freyja",
    slug: "freyja",
    imagePath: "/illustrations/world/freyja.svg",
    code: "FREYJA",
    name: "Freyja",
    nativeName: "Freyja",
    alternativeNames: ["Vanadís", "Mardöll"],
    mythologyId: "norse",
    culturalOrigin: "Old Norse / Scandinavia",
    traditionLabel: "Norse Vanir Tradition",
    classification: "Norse Deity (Vanir)",
    title: "The Sovereign of Magnetism",
    shortSummary:
      "Unapologetically vibrant, independent, and discerning—you unite aesthetic richness, emotional depth, and fearless self-possession.",
    domains: ["Sovereign Passion", "Beauty & Abundance", "Seiðr Intuition", "Fierce Agency"],
    symbols: ["Necklace Brísingamen", "Falcon cloak", "Amber & gold", "Chariot cats"],
    accentColor: "#C9954B",
    emblemGlyph: "FR",
    traitWeights: {
      intellect: 74,
      leadership: 80,
      craftsmanship: 72,
      strategy: 78,
      ambition: 80,
      adaptability: 80,
      empathy: 82,
      courage: 86,
      independence: 92,
      justice: 68,
      diplomacy: 88,
      vision: 82,
    },
    distinctiveEssence:
      "You reject the false split between warmth and power. Deeply alive to beauty, loyalty, and intuition, you negotiate on your own sovereign terms and choose your own company.",
    strengths: [
      "Blending magnetic warmth with fierce personal autonomy",
      "Discerning human character and hidden currents rapidly",
      "Bringing richness, generosity, and vitality to everything you champion",
      "Standing fearless in competitive spaces without dimming your humanity",
    ],
    blindSpots: [
      "Demanding intense reciprocity that quieter partners can struggle to match",
      "Refusing compromise quickly if your autonomy feels threatened",
      "Chasing vivid intensity during quieter seasons that need patient routine",
    ],
    leadershipStyle:
      "Charismatic, discerning, and fiercely autonomous—attracting top talent through presence and conviction.",
    decisionStyle:
      "Intuitive and value-conscious—protecting freedom, excellence, and emotional truth.",
    mythologicalStory:
      "Foremost among the Vanir gods who brought insight (*seiðr*) and abundance to Asgard, Freyja receives half of those fallen in valor at Fólkvangr—standing as a figure of beauty, courage, and sovereign choice.",
    regionalVariations:
      "Widely attested in Scandinavian place-names and skaldic poetry across Norway and Sweden.",
    modernDistinction:
      "Grounded in Eddic sources as a cultural archetype of sovereign warmth and discerning vitality.",
    sources: [
      { title: "The Prose Edda", author: "Snorri Sturluson", year: "c. 1220" },
      { title: "Freyja — The Great Goddess of the North", author: "Britt-Mari Näsström", year: "1995" },
    ],
  },
  {
    id: "tyr",
    slug: "tyr",
    imagePath: "/illustrations/world/tyr.svg",
    code: "TYR",
    name: "Tyr",
    nativeName: "Týr",
    alternativeNames: ["Tiw", "Ziu"],
    mythologyId: "norse",
    culturalOrigin: "Old Norse & Germanic Tradition",
    traditionLabel: "Norse Eddic Tradition",
    classification: "Norse Deity (Æsir)",
    title: "The Oath-Keeper",
    shortSummary:
      "Steadfast, honorable, and willing to absorb personal cost for collective safety—your word is binding even when honoring it hurts.",
    domains: ["Law & Assemblies (Thing)", "Binding Oaths", "Self-Sacrificing Courage", "Honor"],
    symbols: ["Tiwaz rune (↑)", "Single-handed sword", "Assembly stone"],
    accentColor: "#7E8E99",
    emblemGlyph: "TY",
    traitWeights: {
      intellect: 68,
      leadership: 82,
      craftsmanship: 50,
      strategy: 72,
      ambition: 60,
      adaptability: 50,
      empathy: 68,
      courage: 98,
      independence: 70,
      justice: 99,
      diplomacy: 68,
      vision: 68,
    },
    distinctiveEssence:
      "When everyone else looks at the floor hoping someone else will step forward, you put your own hand on the line so the community survives intact.",
    strengths: [
      "Uncompromising integrity—you keep promises even when nobody is watching",
      "Calm, quiet bravery under extreme personal risk",
      "Fair governance and principled mediation at tense assemblies",
      "Earning instant, durable moral credibility",
    ],
    blindSpots: [
      "Absorbing heavy personal sacrifices when smarter systemic safeguards could exist",
      "Struggling to work smoothly with pragmatic opportunists",
      "Holding yourself to stern standards that leave little room for light play",
    ],
    leadershipStyle:
      "Honor-bound and steadying—leading through example, fair law, and personal sacrifice.",
    decisionStyle:
      "Principled above all—doing what is right and necessary regardless of personal cost.",
    mythologicalStory:
      "Guardian of lawful assemblies (*Thing*) and honorable conduct, Tyr alone dared place his right hand in the jaws of the wolf Fenrir as a pledge of good faith so the gods could bind the threat—losing his hand to secure peace.",
    regionalVariations:
      "Roots stretch deep into Proto-Germanic heritage (commemorated in English 'Tuesday' / *Tiwesdæg*).",
    modernDistinction:
      "Used purely from Eddic and Germanic sources as an archetype of oath-bound courage and fairness.",
    sources: [
      { title: "The Prose Edda (Gylfaginning)", author: "Snorri Sturluson", year: "c. 1220" },
      { title: "Dictionary of Northern Mythology", author: "Rudolf Simek", year: "1993" },
    ],
  },
  {
    id: "heimdall",
    slug: "heimdall",
    imagePath: "/illustrations/world/heimdall.svg",
    code: "HEIMDALL",
    name: "Heimdall",
    nativeName: "Heimdallr",
    alternativeNames: ["Rígr", "Hallinskíði"],
    mythologyId: "norse",
    culturalOrigin: "Old Norse / Scandinavia",
    traditionLabel: "Norse Eddic Tradition",
    classification: "Norse Deity (Æsir)",
    title: "The Unblinking Watchman",
    shortSummary:
      "Perceptive, disciplined, and relentlessly alert—you notice weak signals before anyone else hears them and stand steady at vital thresholds.",
    domains: ["Vigilance", "Perception & Foresight", "Boundary Defense", "Social Order"],
    symbols: ["Horn Gjallarhorn", "Bifröst bridge", "Watchtower flame"],
    accentColor: "#C8A45B",
    emblemGlyph: "HM",
    traitWeights: {
      intellect: 82,
      leadership: 72,
      craftsmanship: 58,
      strategy: 84,
      ambition: 54,
      adaptability: 64,
      empathy: 64,
      courage: 86,
      independence: 76,
      justice: 86,
      diplomacy: 62,
      vision: 96,
    },
    distinctiveEssence:
      "Nothing slips past your horizon. While others celebrate prematurely, you stay calmly on watch—detecting risks early and sounding the clear alarm at the decisive hour.",
    strengths: [
      "Extraordinary pattern detection and early-warning foresight",
      "Disciplined endurance in long, quiet stewardship roles",
      "Clear-eyed reliability when stakes suddenly spike",
      "Guarding critical standards and boundaries without drama",
    ],
    blindSpots: [
      "Remaining perpetually on alert and struggling to relax fully",
      "Focusing so heavily on impending risks that others perceive caution as pessimism",
      "Taking solo responsibility for catching every flaw",
    ],
    leadershipStyle:
      "Vigilant, calm, and protective—ensuring teams are never blindsided.",
    decisionStyle:
      "Signal-driven and preparatory—verifying weak signs early so responses stay composed.",
    mythologicalStory:
      "Watchman of the Bifröst bridge who can hear grass growing and see leagues across night and day, Heimdall embodies tireless perception, social stewardship (as Rígr in *Rígsþula*), and fidelity to one’s post.",
    regionalVariations:
      "Celebrated across Eddic poetry (*Rígsþula*, *Völuspá*) and skaldic kennings.",
    modernDistinction:
      "Presented purely as an archetype of acute perception, vigilance, and steady readiness.",
    sources: [
      { title: "The Poetic Edda (Rígsþula & Völuspá)", author: "Trans. Carolyne Larrington", year: "2014" },
      { title: "Dictionary of Northern Mythology", author: "Rudolf Simek", year: "1993" },
    ],
  },
  {
    id: "freyr",
    slug: "freyr",
    imagePath: "/illustrations/world/freyr.svg",
    code: "FREYR",
    name: "Freyr",
    nativeName: "Freyr (Yngvi-Freyr)",
    alternativeNames: ["Yngvi", "Ing"],
    mythologyId: "norse",
    culturalOrigin: "Old Norse (Uppsala, Sweden)",
    traditionLabel: "Norse Vanir Tradition",
    classification: "Norse Deity (Vanir)",
    title: "The Steward of Prosperity",
    shortSummary:
      "Generous, constructive, and peace-building—you measure greatness by thriving harvests, fair weather, and shared abundance rather than conquest.",
    domains: ["Prosperity", "Peace (Friðr)", "Fair Weather & Harvest", "Generous Stewardship"],
    symbols: ["Golden boar Gullinbursti", "Folding ship Skíðblaðnir", "Sheaf of grain"],
    accentColor: "#B89B54",
    emblemGlyph: "FY",
    traitWeights: {
      intellect: 64,
      leadership: 74,
      craftsmanship: 76,
      strategy: 64,
      ambition: 66,
      adaptability: 74,
      empathy: 92,
      courage: 70,
      independence: 56,
      justice: 78,
      diplomacy: 90,
      vision: 78,
    },
    distinctiveEssence:
      "You would rather build wealth everyone can share than win a bitter fight over ashes. People flourish around your generosity, pragmatism, and calm optimism.",
    strengths: [
      "Cultivating thriving projects, trade, and genuine communal prosperity",
      "De-escalating rivalry into constructive collaboration",
      "Generous stewardship that makes teammates feel invested and valued",
      "Practical optimism that keeps momentum alive in lean seasons",
    ],
    blindSpots: [
      "Giving away vital leverage too freely in the name of goodwill",
      "Disliking confrontation even when firm boundaries are overdue",
      "Overextending generosity toward people who do not reciprocate",
    ],
    leadershipStyle:
      "Constructive, generous, and unifying—building prosperity and lasting peace.",
    decisionStyle:
      "Abundance- and harmony-oriented—choosing investments that grow the whole pie.",
    mythologicalStory:
      "Revered at Uppsala as patron of peace (*friðr*) and good harvests, Freyr sailed the ingenious folding ship Skíðblaðnir—symbolizing prosperity built through craft, trade, and generous stewardship.",
    regionalVariations:
      "Especially central in Sweden (Gamla Uppsala) and Iceland, where Freyr was invoked for peace and fruitful seasons.",
    modernDistinction:
      "Used strictly from Norse historical texts as an archetype of generous, constructive leadership.",
    sources: [
      { title: "Heimskringla (Ynglinga Saga)", author: "Snorri Sturluson", year: "c. 1230" },
      { title: "Dictionary of Northern Mythology", author: "Rudolf Simek", year: "1993" },
    ],
  },
  {
    id: "frigg",
    slug: "frigg",
    imagePath: "/illustrations/world/frigg.svg",
    code: "FRIGG",
    name: "Frigg",
    nativeName: "Frigg",
    alternativeNames: ["Frija"],
    mythologyId: "norse",
    culturalOrigin: "Old Norse & Germanic Tradition",
    traditionLabel: "Norse Eddic Tradition",
    classification: "Norse Deity (Æsir)",
    title: "The Keeper of Counsel",
    shortSummary:
      "Quietly all-knowing, deeply protective, and tactically discreet—you see outcomes early, safeguard those you love, and speak only when words truly land.",
    domains: ["Foresight & Discretion", "Counsel", "Protective Stewardship", "Household Sovereignty"],
    symbols: ["Distaff & spindle", "Keys", "Mist-wreathed hall Fensalir"],
    accentColor: "#9BA7AD",
    emblemGlyph: "FG",
    traitWeights: {
      intellect: 86,
      leadership: 78,
      craftsmanship: 70,
      strategy: 90,
      ambition: 54,
      adaptability: 70,
      empathy: 92,
      courage: 72,
      independence: 68,
      justice: 80,
      diplomacy: 92,
      vision: 94,
    },
    distinctiveEssence:
      "You know far more than you advertise. Through quiet discernment, discreet counsel, and fierce devotion to the people under your roof, you hold entire worlds together.",
    strengths: [
      "Discreet, razor-sharp counsel that sees right through noisy drama",
      "Deep protective loyalty paired with quiet diplomatic skill",
      "Knowing exactly when silence carries more power than speech",
      "Balancing foresight with grounded, practical stewardship",
    ],
    blindSpots: [
      "Withholding insights until others stumble on their own",
      "Over-shielding loved ones from risks that still find their way in",
      "Carrying unspoken worries privately rather than asking for support",
    ],
    leadershipStyle:
      "Discreet, wise, and protective—shaping outcomes through trust, foresight, and composed counsel.",
    decisionStyle:
      "Patient, discreet, and protective—weighing long-term human consequences quietly.",
    mythologicalStory:
      "Queen of Asgard who, as Eddic verse notes, knows the fates of all beings yet chooses not to speak them carelessly, Frigg exemplifies sovereign discretion, protective resolve, and wise counsel.",
    regionalVariations:
      "Preserved across Germanic Europe (commemorated in English 'Friday' / *Frīgedæg*) and Icelandic Eddic lore.",
    modernDistinction:
      "Grounded in Eddic sources strictly as a personality archetype of quiet foresight and protective wisdom.",
    sources: [
      { title: "The Poetic Edda (Lokasenna & Grímnismál)", author: "Trans. Carolyne Larrington", year: "2014" },
      { title: "Dictionary of Northern Mythology", author: "Rudolf Simek", year: "1993" },
    ],
  },
];
