import type { MythologicalFigure } from "@/lib/types";

export const JAPANESE_FIGURES: MythologicalFigure[] = [
  {
    id: "amaterasu",
    slug: "amaterasu",
    imagePath: "/illustrations/world/amaterasu.svg",
    code: "AMATERASU",
    name: "Amaterasu",
    nativeName: "天照大御神 (Amaterasu-ōmikami)",
    alternativeNames: ["Amaterasu-ōmikami", "Ōhirume-no-muchi"],
    mythologyId: "japanese",
    culturalOrigin: "Japan (Ise & Kojiki Tradition)",
    traditionLabel: "Japanese Shinto & Kojiki Tradition",
    classification: "Shinto Kami (Japanese Tradition)",
    title: "The Radiance of Order",
    shortSummary:
      "Luminous, composed, and deeply unifying—you bring warmth, ethical clarity, and steady craft that allow an entire community to see clearly and flourish.",
    domains: ["Solar Radiance", "Harmony & Unity", "Weaving & Agriculture", "Civic Stewardship", "Truth"],
    symbols: ["Bronze mirror (Yata no Kagami)", "Magatama jewel", "Weaving loom", "Morning sun"],
    accentColor: "#D8A44A",
    emblemGlyph: "AM",
    traitWeights: {
      intellect: 80,
      leadership: 94,
      craftsmanship: 76,
      strategy: 78,
      ambition: 68,
      adaptability: 68,
      empathy: 90,
      courage: 76,
      independence: 64,
      justice: 88,
      diplomacy: 92,
      vision: 94,
    },
    distinctiveEssence:
      "Your steadiness illuminates everyone around you—and when chaos disrespects what you have built, even your quiet withdrawal reminds the entire room how essential your light truly is.",
    strengths: [
      "Uniting people through warmth, clarity, and serene moral leadership",
      "Cultivating order, craft, and shared vitality without harshness",
      "Maintaining regal composure when confronted by erratic behavior",
      "Seeing the collective whole clearly across competing voices",
    ],
    blindSpots: [
      "Withdrawing quietly when deeply disrespected rather than confronting early",
      "Bearing heavy expectations of perfection and constant radiance",
      "Preferring harmony even when direct friction needs airing",
    ],
    leadershipStyle:
      "Illuminating, unifying, and dignified—setting tone through calm presence and stewardship.",
    decisionStyle:
      "Clear-sighted and harmonious—prioritizing order, truth, and shared flourishing.",
    mythologicalStory:
      "Central kami of the *Kojiki* (712 CE) and *Nihon Shoki* (720 CE) enshrined at Ise Grand Shrine, Amaterasu illuminates heaven and earth while presiding over weaving and rice cultivation. When her brother Susanoo’s reckless destruction drove her into the rock cave *Ama-no-Iwato*, the world fell dark until communal ingenuity and the sacred mirror drew her radiance back out.",
    regionalVariations:
      "Venerated centrally at Ise Jingū (Mie Prefecture) and celebrated across Japanese literary and seasonal traditions.",
    modernDistinction:
      "Presented respectfully from classical Japanese texts strictly as an archetype of luminous, unifying stewardship.",
    sources: [
      { title: "Kojiki (Records of Ancient Matters)", author: "Ō no Yasumaro (Trans. Donald L. Philippi)", year: "712 CE / 1968" },
      { title: "Shinto: The Kami Way", author: "Sokyo Ono", year: "1962" },
    ],
  },
  {
    id: "susanoo",
    slug: "susanoo",
    imagePath: "/illustrations/world/susanoo.svg",
    code: "SUSANOO",
    name: "Susanoo",
    nativeName: "須佐之男命 (Susanoo-no-Mikoto)",
    alternativeNames: ["Takehaya Susanoo-no-Mikoto"],
    mythologyId: "japanese",
    culturalOrigin: "Japan (Izumo & Kojiki Tradition)",
    traditionLabel: "Japanese Shinto & Kojiki Tradition",
    classification: "Shinto Kami (Japanese Tradition)",
    title: "The Tempest Redeemed",
    shortSummary:
      "Passionate, fearless, and fiercely protective once grounded—you outgrow restless storminess to become an unstoppable champion, poet, and builder.",
    domains: ["Storms & Sea", "Fierce Valor", "Redemption", "Poetry (Waka)", "Protection"],
    symbols: ["Sword Kusanagi", "Tempest wave", "Izumo clouds", "Eight-fold fence"],
    accentColor: "#A63A2E",
    emblemGlyph: "SU",
    traitWeights: {
      intellect: 62,
      leadership: 78,
      craftsmanship: 62,
      strategy: 74,
      ambition: 84,
      adaptability: 84,
      empathy: 68,
      courage: 99,
      independence: 96,
      justice: 78,
      diplomacy: 46,
      vision: 66,
    },
    distinctiveEssence:
      "You live at full voltage. Though your impatience can rattle polite rooms, your raw courage, tactical nerve, and surprising poetic heart shine brightest when real monsters appear.",
    strengths: [
      "Unflinching bravery and clever tactical nerve in dangerous moments",
      "Capacity for deep personal growth—channeling wild energy into fierce protection",
      "Emotional honesty and artistic passion free from timid artifice",
      "Defending the vulnerable decisively when polite plans fail",
    ],
    blindSpots: [
      "Acting out stormily when misunderstood or feeling sidelined",
      "Breaking careful communal routines before learning patience",
      "Struggling with slow diplomatic formality",
    ],
    leadershipStyle:
      "Bold, protective, and passionate—charging ahead to slay the real obstacle blocking everyone else.",
    decisionStyle:
      "Courageous and visceral—combining daring nerve with sharp improvised tactics.",
    mythologicalStory:
      "In the *Kojiki*, Susanoo begins as the tempestuous brother banished from heaven, yet transforms in Izumo into a heroic protector—outwitting and slaying the eight-headed serpent Yamata-no-Orochi to rescue Kushinadahime, discovering the sacred sword Kusanagi, and composing Japan’s first traditional *waka* poem.",
    regionalVariations:
      "Deeply tied to Izumo (Shimane Prefecture) and honored at Yasaka Shrine in Kyoto as protector against misfortune.",
    modernDistinction:
      "Drawn from *Kojiki* and Izumo lore purely as a cultural archetype of fierce valor and growth.",
    sources: [
      { title: "Kojiki", author: "Trans. Donald L. Philippi", year: "712 CE / 1968" },
      { title: "A New History of Shinto", author: "John Breen & Mark Teeuwen", year: "2010" },
    ],
  },
  {
    id: "tsukuyomi",
    slug: "tsukuyomi",
    imagePath: "/illustrations/world/tsukuyomi.svg",
    code: "TSUKUYOMI",
    name: "Tsukuyomi",
    nativeName: "月読命 (Tsukuyomi-no-Mikoto)",
    alternativeNames: ["Tsukuyomi-no-Kami"],
    mythologyId: "japanese",
    culturalOrigin: "Japan (Kojiki & Nihon Shoki Tradition)",
    traditionLabel: "Japanese Shinto Tradition",
    classification: "Shinto Kami (Japanese Tradition)",
    title: "The Reader of Cycles",
    shortSummary:
      "Reflective, exacting, and calm in solitude—you track subtle rhythms, value quiet standards, and perceive nuances invisible in harsh daylight.",
    domains: ["The Moon & Tides", "Reading Time & Cycles", "Solitude", "Refined Measure", "Observation"],
    symbols: ["Crescent moon", "Calendar tides", "Silver nocturnal light", "Still water"],
    accentColor: "#6B8296",
    emblemGlyph: "TS",
    traitWeights: {
      intellect: 94,
      leadership: 54,
      craftsmanship: 72,
      strategy: 84,
      ambition: 52,
      adaptability: 62,
      empathy: 54,
      courage: 60,
      independence: 94,
      justice: 82,
      diplomacy: 56,
      vision: 96,
    },
    distinctiveEssence:
      "Literally 'moon-reader,' you notice quiet cycles, subtle shifts, and hidden proportions while louder minds hurry past. Solitude sharpens your clarity rather than isolating you.",
    strengths: [
      "Deep observational clarity and refined sensitivity to timing and cycles",
      "Calm self-sufficiency—doing extraordinary deep work independently",
      "High personal standards for integrity, form, and quiet accuracy",
      "Seeing subtleties and blind spots missed during daytime haste",
    ],
    blindSpots: [
      "Judging others’ messy shortcuts too starkly against your exacting taste",
      "Creating distance instead of explaining your standards gently",
      "Preferring quiet reflection long past the moment for lively collaboration",
    ],
    leadershipStyle:
      "Reflective, exacting, and quietly insightful—guiding direction through timing and depth.",
    decisionStyle:
      "Deliberate and cycle-aware—measuring subtle signals before committing.",
    mythologicalStory:
      "Born alongside Amaterasu and Susanoo in the *Kojiki* and *Nihon Shoki*, Tsukuyomi (*tsuku-yomi*, 'counting/reading the months') presides over the moon, night, and seasonal timekeeping—embodying serene observation and uncompromising standards.",
    regionalVariations:
      "Honored at Tsukiyomi-no-miya sanctuaries associated with Ise Grand Shrine and in Kyoto.",
    modernDistinction:
      "Presented respectfully from classical texts purely as a cultural archetype of reflective timing and independence.",
    sources: [
      { title: "Nihon Shoki (Chronicles of Japan)", author: "Trans. W. G. Aston", year: "720 CE / 1896" },
      { title: "Kojiki", author: "Trans. Donald L. Philippi", year: "712 CE / 1968" },
    ],
  },
  {
    id: "inari",
    slug: "inari",
    imagePath: "/illustrations/world/inari.svg",
    code: "INARI",
    name: "Inari",
    nativeName: "稲荷大神 (Inari Ōkami)",
    alternativeNames: ["O-Inari-sama", "Ukanomitama"],
    mythologyId: "japanese",
    culturalOrigin: "Japan (Fushimi Inari, Kyoto & Nationwide)",
    traditionLabel: "Japanese Shinto & Artisan-Merchant Tradition",
    classification: "Shinto Kami (Japanese Tradition)",
    title: "The Steward of Enterprise & Craft",
    shortSummary:
      "Industrious, astute, and quietly generous—you connect diligent craft, thriving trade, and everyday abundance into systems that sustain whole communities.",
    domains: ["Rice & Harvest", "Commerce & Industry", "Swordsmithing & Craft", "Adaptability", "Prosperity"],
    symbols: ["Vermilion torii gates", "Messenger fox (kitsune)", "Key to the granary", "Sheaf of rice"],
    accentColor: "#B8472F",
    emblemGlyph: "IN",
    traitWeights: {
      intellect: 76,
      leadership: 72,
      craftsmanship: 90,
      strategy: 86,
      ambition: 90,
      adaptability: 92,
      empathy: 74,
      courage: 66,
      independence: 72,
      justice: 72,
      diplomacy: 88,
      vision: 82,
    },
    distinctiveEssence:
      "You understand how craft, logistics, and goodwill turn modest seeds into enduring prosperity. Practical, resourceful, and adaptable, you thrive wherever diligence builds real value.",
    strengths: [
      "Blending artisanal craftsmanship with sharp commercial and logistical acumen",
      "Adapting smoothly as markets, tools, and eras evolve",
      "Building practical prosperity that rewards steady effort and honesty",
      "Maintaining strong relationships across guilds, makers, and partners",
    ],
    blindSpots: [
      "Focusing so intently on industrious momentum that quiet reflection waits",
      "Evaluating situations through utility faster than emotional nuance",
      "Overcommitting across too many promising ventures at once",
    ],
    leadershipStyle:
      "Enterprising, pragmatic, and builder-friendly—rewarding diligence, adaptability, and clean craft.",
    decisionStyle:
      "Outcome-oriented and agile—balancing steady stewardship with smart commercial timing.",
    mythologicalStory:
      "Enshrined at more than 30,000 shrines across Japan—most famously Fushimi Inari Taisha in Kyoto—Inari evolved from kami of rice harvests into the revered patron of swordsmiths, artisans, merchants, and modern enterprise, accompanied by perceptive fox messengers (*kitsune*).",
    regionalVariations:
      "Revered across both Shinto and Buddhist syncretic lineages throughout Japan, adapting naturally from agrarian life to urban craftsmanship and trade.",
    modernDistinction:
      "Respectfully drawn from Japanese cultural history solely as an archetype of industrious craft and adaptable enterprise.",
    sources: [
      { title: "The Fox and the Jewel: Shared and Private Meanings in Contemporary Japanese Inari Worship", author: "Karen A. Smyers", year: "1999" },
      { title: "A New History of Shinto", author: "John Breen & Mark Teeuwen", year: "2010" },
    ],
  },
  {
    id: "raijin",
    slug: "raijin",
    imagePath: "/illustrations/world/raijin.svg",
    code: "RAIJIN",
    name: "Raijin",
    nativeName: "雷神 (Kaminari-sama)",
    alternativeNames: ["Raiden", "Kaminari-sama"],
    mythologyId: "japanese",
    culturalOrigin: "Japan (Kojiki & Classical Art Tradition)",
    traditionLabel: "Japanese Shinto & Artistic Tradition",
    classification: "Shinto Kami (Japanese Tradition)",
    title: "The Pulse of Momentum",
    shortSummary:
      "Kinetic, unmistakable, and electrifying—you break stagnant silence with bold rhythm, waking rooms up and bringing the storm that refreshes parched fields.",
    domains: ["Thunder & Lightning", "Kinetic Momentum", "Decisive Energy", "Clearing Stagnation"],
    symbols: ["Ring of taiko drums", "Tomoe spiral", "Storm cloud"],
    accentColor: "#C5893D",
    emblemGlyph: "RJ",
    traitWeights: {
      intellect: 58,
      leadership: 86,
      craftsmanship: 56,
      strategy: 64,
      ambition: 88,
      adaptability: 76,
      empathy: 50,
      courage: 96,
      independence: 88,
      justice: 72,
      diplomacy: 46,
      vision: 64,
    },
    distinctiveEssence:
      "Stale silence makes you restless. Like thunder announcing life-giving rain over dry summer fields, you bring vivid energy, rhythmic urgency, and fearless propulsion.",
    strengths: [
      "Breaking inertia immediately with unmistakable presence and momentum",
      "Energizing tired teams when bold action is overdue",
      "Fearless drive under high stakes and fast timelines",
      "Bringing creative intensity and dramatic clarity to key moments",
    ],
    blindSpots: [
      "Overwhelming quieter collaborators with sheer volume and pace",
      "Moving onto the next charge before finishing slow clean-up work",
      "Conflating intensity with depth during subtle negotiations",
    ],
    leadershipStyle:
      "High-energy, catalytic, and bold—igniting action when lethargy stalls progress.",
    decisionStyle:
      "Fast and kinetic—trusting momentum, nerve, and decisive impact.",
    mythologicalStory:
      "Immortalized alongside wind kami Fujin on Tawaraya Sōtatsu’s celebrated 17th-century *Wind God and Thunder God* folding screens (National Treasure of Japan), Raijin beats his ring of *tomoe*-marked drums across the sky—feared for lightning yet welcomed by rice farmers for nourishing summer rain.",
    regionalVariations:
      "Celebrated across Japanese temple sculpture, Rinpa school painting, and agricultural seasonal lore.",
    modernDistinction:
      "Grounded in Japanese art history and lore purely as a personality archetype of kinetic drive and bold urgency.",
    sources: [
      { title: "Kojiki", author: "Trans. Donald L. Philippi", year: "712 CE / 1968" },
      { title: "Wind God and Thunder God Screens (Kennin-ji Collection)", author: "Kyoto National Museum", year: "17th century" },
    ],
  },
  {
    id: "omoikane",
    slug: "omoikane",
    imagePath: "/illustrations/world/omoikane.svg",
    code: "OMOIKANE",
    name: "Omoikane",
    nativeName: "思金神 (Omoikane-no-Kami)",
    alternativeNames: ["Yagokoro Omoikane-no-Kami"],
    mythologyId: "japanese",
    culturalOrigin: "Japan (Kojiki Tradition)",
    traditionLabel: "Japanese Shinto & Kojiki Tradition",
    classification: "Shinto Kami (Japanese Tradition)",
    title: "The Synthesizer of Counsel",
    shortSummary:
      "Deeply thoughtful and collaborative in genius—you gather scattered perspectives into one brilliant plan when everyone else runs out of answers.",
    domains: ["Collective Wisdom", "Strategic Synthesis", "Problem Solving", "Calm Deliberation"],
    symbols: ["Council lantern", "Mirror of reflection", "Gathered threads"],
    accentColor: "#5E7B8C",
    emblemGlyph: "OM",
    traitWeights: {
      intellect: 99,
      leadership: 70,
      craftsmanship: 74,
      strategy: 98,
      ambition: 54,
      adaptability: 80,
      empathy: 72,
      courage: 60,
      independence: 68,
      justice: 78,
      diplomacy: 90,
      vision: 94,
    },
    distinctiveEssence:
      "Your name literally means 'combining many thoughts into one.' You excel where solo brilliance fails—weaving specialists, craft, timing, and psychology into one elegant solution.",
    strengths: [
      "Synthesizing diverse specialist perspectives into unified strategy",
      "Designing creative, non-coercive solutions to deadlocked crises",
      "Calm analytical poise when rooms grow panicked",
      "Listening deeply before speaking with crisp clarity",
    ],
    blindSpots: [
      "Thinking ten layers deep while neglecting quick intuitive action",
      "Preferring the strategist’s bench over claiming public credit",
      "Over-designing solutions for straightforward situations",
    ],
    leadershipStyle:
      "Orchestrating and counsel-driven—combining everyone’s best gifts into one coherent plan.",
    decisionStyle:
      "Synthesizing and strategic—integrating multiple viewpoints before choosing the cleanest lever.",
    mythologicalStory:
      "In the *Kojiki*, when Amaterasu’s retreat plunged the world into darkness, the assembled kami turned to Omoikane ('Thought-Combiner'), who orchestrated the ingenious collaborative plan combining blacksmith craft, music, mirror-work, and laughter to restore light peacefully.",
    regionalVariations:
      "Honored at shrines across Nagano and Saitama as kami of wisdom, scholarship, and clear counsel.",
    modernDistinction:
      "Drawn from *Kojiki* strictly as a cultural archetype of strategic synthesis and thoughtful counsel.",
    sources: [
      { title: "Kojiki", author: "Trans. Donald L. Philippi", year: "712 CE / 1968" },
      { title: "Encyclopedia of Shinto", author: "Kokugakuin University", year: "2005" },
    ],
  },
];
