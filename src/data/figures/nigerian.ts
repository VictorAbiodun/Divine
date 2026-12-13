import type { MythologicalFigure } from "@/lib/types";

export const NIGERIAN_FIGURES: MythologicalFigure[] = [
  // =========================================================================
  // A. YORUBA TRADITIONS
  // =========================================================================
  {
    id: "orunmila",
    slug: "orunmila",
    imagePath: "/illustrations/nigerian/orunmila.svg",
    code: "ORUNMILA",
    name: "Orunmila",
    nativeName: "Ọ̀rúnmìlà",
    alternativeNames: ["Orunmila", "Ọ̀rúnmìlà", "Ela", "Ifá (as corpus/divination system)"],
    mythologyId: "nigerian",
    subTradition: "yoruba",
    culturalOrigin: "Yoruba (Southwestern Nigeria)",
    traditionLabel: "Yoruba Ifá & Orisha Tradition",
    classification: "Orisha (Yoruba Tradition)",
    title: "The Witness of Foresight",
    shortSummary:
      "You read beneath surface noise, tracing long arcs of cause and consequence before making a move others only understand years later.",
    domains: ["Wisdom", "Ifá Divination", "Foresight", "Knowledge Systems", "Destiny"],
    symbols: ["Opon Ifá (divination tray)", "Ikin (sacred palm nuts)", "Opele chain", "Green & yellow ide beads"],
    accentColor: "#C69C4E",
    emblemGlyph: "OR",
    traitWeights: {
      intellect: 98,
      leadership: 58,
      craftsmanship: 52,
      strategy: 92,
      ambition: 45,
      adaptability: 68,
      empathy: 64,
      courage: 50,
      independence: 62,
      justice: 72,
      diplomacy: 78,
      vision: 99,
    },
    distinctiveEssence:
      "Where others rush to react to urgency, you step back to map the structure producing the crisis. Your authority is rarely loud—people come to you when shortcuts fail and clarity is non-negotiable.",
    strengths: [
      "Synthesizing scattered facts into coherent long-horizon insight",
      "Staying calm and analytical when rooms grow emotionally volatile",
      "Advising decisions that age well rather than chasing short-term optics",
      "Preserving institutional memory, context, and nuanced judgment",
    ],
    blindSpots: [
      "Delaying decisive action while searching for one more layer of certainty",
      "Assuming others value patient deliberation as much as you do",
      "Appearing detached when people need immediate emotional reassurance",
    ],
    leadershipStyle:
      "You lead as counsel and architect rather than commander—shaping choices through lucid framing, well-timed questions, and principled foresight.",
    decisionStyle:
      "Pattern-first and deliberate. You test options against second- and third-order effects before committing your reputation or resources.",
    mythologicalStory:
      "In Yoruba cosmology, Ọ̀rúnmìlà is honored as Eleri-Ipin—the witness to creation and human destiny (orí)—and the progenitor of the Ifá literary and divinatory corpus (Odù Ifá). Rather than governing through physical force, Ọ̀rúnmìlà embodies cultivated wisdom, philosophical inquiry, and the ethical pursuit of ìwà pẹ̀lẹ́ (balanced, noble character). Through the 256 Odù of Ifá, preserved orally across generations by babaláwo scholars, Yoruba thought transmits history, ethics, medicine, and decision wisdom.",
    regionalVariations:
      "Across Ile-Ife, Oyo, Ekiti, and Ijebu communities—and across Atlantic diasporic traditions in Cuba and Brazil—Ọ̀rúnmìlà is consistently revered as the fountainhead of Ifá wisdom, though regional chants (oríkì) and ritual lineages vary between communities.",
    modernDistinction:
      "In living Yoruba religion, Ifá is an initiated sacred discipline overseen by trained babaláwo and ìyánífá. This personality match draws strictly on Ọ̀rúnmìlà’s documented philosophical association with wisdom, study, and foresight as a secular cultural archetype.",
    sources: [
      {
        title: "Ifá: An Exposition of Ifá Literary Corpus",
        author: "Wándé Abímbọ́lá",
        year: "1976",
        note: "Foundational scholarship on Ọ̀rúnmìlà and the 256 Odù corpus.",
      },
      {
        title: "The Sixteen Great Poems of Ifá",
        author: "Wándé Abímbọ́lá",
        year: "1975",
        note: "UNESCO-published primary oral texts and commentary.",
      },
      {
        title: "Yoruba Art and Language: Seeking the African in African Art",
        author: "Rowland Abiodun",
        year: "2014",
        note: "Cambridge University Press analysis of Ifá visual and verbal aesthetics.",
      },
    ],
  },
  {
    id: "ogun",
    slug: "ogun",
    imagePath: "/illustrations/nigerian/ogun.svg",
    code: "OGUN",
    name: "Ogun",
    nativeName: "Ògún",
    alternativeNames: ["Ògún", "Ogun Onire", "Ogoun (diaspora variants)"],
    mythologyId: "nigerian",
    subTradition: "yoruba",
    culturalOrigin: "Yoruba (Southwestern Nigeria)",
    traditionLabel: "Yoruba Orisha Tradition",
    classification: "Orisha (Yoruba Tradition)",
    title: "The Forger of Paths",
    shortSummary:
      "You turn raw friction into finished work—clearing blocked ground through technical rigor, stubborn endurance, and oath-bound integrity.",
    domains: ["Iron & Metallurgy", "Craftsmanship", "Technology", "Pathfinding", "Truth & Oaths"],
    symbols: ["Forged iron blade", "Anvil & tools", "Mariwo (palm fronds)", "Blacksmith furnace"],
    accentColor: "#B3743B",
    emblemGlyph: "OG",
    traitWeights: {
      intellect: 62,
      leadership: 72,
      craftsmanship: 98,
      strategy: 64,
      ambition: 84,
      adaptability: 60,
      empathy: 42,
      courage: 95,
      independence: 78,
      justice: 82,
      diplomacy: 32,
      vision: 58,
    },
    distinctiveEssence:
      "Talk bores you when work remains undone. You trust calloused hands, functional craft, and promises kept under pressure more than polished speeches.",
    strengths: [
      "Building reliable systems and clearing obstacles everyone else calls impossible",
      "Relentless execution discipline when enthusiasm fades for others",
      "Deep personal accountability—your word functions like a sworn contract",
      "Mastering practical tools, engineering logic, and demanding crafts",
    ],
    blindSpots: [
      "Pushing through fatigue or friction when strategic delegation would be smarter",
      "Blunt directness that can bruise more consensus-driven collaborators",
      "Impatience with ambiguity, politics, or slow ceremonial process",
    ],
    leadershipStyle:
      "You lead from the front line by setting an unmistakable standard of effort, technical competence, and courage.",
    decisionStyle:
      "Direct, pragmatic, and action-tested. You prefer prototypes and proof over endless committee debates.",
    mythologicalStory:
      "In Yoruba oral narratives, when dense primordial forest separated the Orishas from humanity, Ògún forged iron tools and cut the first navigable path where others turned back. Associated closely with Ire-Ekiti and ancient Yoruba iron-smelting guilds, Ògún governs metalwork, engineering, agriculture, surgery, and modern machinery—any instrument that builds civilization or defends it. In traditional Yoruba courts, iron itself was used to swear solemn oaths because Ògún is intolerant of perjury.",
    regionalVariations:
      "Ògún is celebrated across Yorubaland—particularly in Ire-Ekiti, Ondo, and Ile-Ife—and also revered among neighboring Edo communities (as Ogun) and across Benin Republic and the Atlantic diaspora with localized festivals and praise lineages.",
    modernDistinction:
      "Traditional Ògún veneration belongs to Yoruba and Edo guild and ritual lineages. Here, Ògún represents a cultural archetype of engineering tenacity, directness, and path-clearing craftsmanship.",
    sources: [
      {
        title: "Africa’s Ogun: Old World and New",
        author: "Sandra T. Barnes (Ed.)",
        year: "1997",
        note: "Indiana University Press scholarly volume on Ògún across West Africa and the diaspora.",
      },
      {
        title: "Yoruba Art and Language",
        author: "Rowland Abiodun",
        year: "2014",
        note: "Examination of Ògún’s aesthetics, ironwork, and oríkì.",
      },
    ],
  },
  {
    id: "sango",
    slug: "sango",
    imagePath: "/illustrations/nigerian/sango.svg",
    code: "SANGO",
    name: "Sango",
    nativeName: "Ṣàngó",
    alternativeNames: ["Ṣàngó", "Shango", "Jakuta (earlier Oyo thunder deity)"],
    mythologyId: "nigerian",
    subTradition: "yoruba",
    culturalOrigin: "Yoruba — Oyo Kingdom (Southwestern Nigeria)",
    traditionLabel: "Yoruba Royal & Orisha Tradition",
    classification: "Orisha (Yoruba Tradition)",
    title: "The Sovereign of Thunder",
    shortSummary:
      "You bring magnetic authority, dramatic conviction, and decisive force—refusing timid half-measures when leadership or accountability is on the line.",
    domains: ["Thunder & Fire", "Royal Authority", "Charismatic Leadership", "Retributive Justice", "Vitality"],
    symbols: ["Oshe Ṣàngó (double-headed dance wand)", "Crimson & white beads", "Bàtá drums", "Thunderstones (edùn àrá)"],
    accentColor: "#9E352F",
    emblemGlyph: "SA",
    traitWeights: {
      intellect: 56,
      leadership: 98,
      craftsmanship: 46,
      strategy: 72,
      ambition: 90,
      adaptability: 58,
      empathy: 44,
      courage: 94,
      independence: 74,
      justice: 86,
      diplomacy: 62,
      vision: 66,
    },
    distinctiveEssence:
      "Rooms recalibrate when you decide to speak. You combine unapologetic presence with an instinctive hatred of cowardice, hypocrisy, and broken trust.",
    strengths: [
      "Rallying people out of hesitation into bold, unified momentum",
      "Confronting injustice or stagnation directly without hiding behind euphemisms",
      "Projecting natural confidence and gravitas in high-stakes arenas",
      "Turning pride in excellence into contagious ambition for your team",
    ],
    blindSpots: [
      "Letting intensity or righteous anger outpace cooler tactical reflection",
      "Dominating conversations when quieter specialists hold vital clues",
      "Taking dissent personally when someone challenges your authority",
    ],
    leadershipStyle:
      "Charismatic, commanding, and unmistakable. You energize people through stature, decisive judgment, and bold public ownership.",
    decisionStyle:
      "Fast, high-conviction, and willing to absorb heat. You would rather make a bold call and defend it than preside over timid drift.",
    mythologicalStory:
      "In Oyo oral history, Ṣàngó was the historic fourth Alaafin (king) of the Oyo Empire—celebrated for formidable military leadership, magnetism, and mastery of storm and fire—who was deified after his reign and merged with the older thunder tradition of Jàkúta. Revered across Oyo and beyond, Ṣàngó embodies sovereign command, rhythm (through bàtá drumming), and uncompromising retribution against liars and oath-breakers.",
    regionalVariations:
      "Historic Oyo accounts emphasize Ṣàngó as royal ancestor and empire-builder (with Koso as a central memory site), whereas broader Yoruba and Afro-Atlantic traditions focus predominantly on his role as Orisa of thunder, justice, and dynamic life-force.",
    modernDistinction:
      "Ṣàngó is an active sacred Orisa in traditional Yoruba practice. This profile uses Ṣàngó’s documented royal and symbolic narratives solely to explore bold leadership and moral intensity.",
    sources: [
      {
        title: "The History of the Yorubas",
        author: "Samuel Johnson",
        year: "1921",
        note: "Classic historiography documenting Alaafin Ṣàngó and early Oyo statecraft.",
      },
      {
        title: "Ṣàngó in Africa and the African Diaspora",
        author: "Joel E. Tishken, Toyin Falola & Akintunde Akinyemi (Eds.)",
        year: "2009",
        note: "Indiana University Press anthology on Ṣàngó’s history, art, and cultural presence.",
      },
    ],
  },
  {
    id: "obatala",
    slug: "obatala",
    imagePath: "/illustrations/nigerian/obatala.svg",
    code: "OBATALA",
    name: "Obatala",
    nativeName: "Ọbàtálá",
    alternativeNames: ["Ọbàtálá", "Òrìṣàálá", "Òrìṣà Ńlá (The Great Orisa)"],
    mythologyId: "nigerian",
    subTradition: "yoruba",
    culturalOrigin: "Yoruba — Ile-Ife (Southwestern Nigeria)",
    traditionLabel: "Yoruba Creation & Orisha Tradition",
    classification: "Orisha (Yoruba Tradition)",
    title: "The Architect of Clarity",
    shortSummary:
      "You pair sculptural patience with moral composure—shaping thoughtful, humane work while keeping a cool head when everyone else loses perspective.",
    domains: ["Creation & Form", "Ethical Clarity", "Patience", "Sculpture & Craft", "Compassion"],
    symbols: ["White cloth (aṣọ funfun)", "Chalk (efun)", "Silver & ivory", "Sculpted clay"],
    accentColor: "#D8CFC0",
    emblemGlyph: "OB",
    traitWeights: {
      intellect: 82,
      leadership: 68,
      craftsmanship: 92,
      strategy: 62,
      ambition: 42,
      adaptability: 56,
      empathy: 88,
      courage: 54,
      independence: 60,
      justice: 88,
      diplomacy: 80,
      vision: 84,
    },
    distinctiveEssence:
      "Your power lies in coolness (*ìtútù*) rather than spectacle. You refine ideas carefully, defend human dignity, and elevate quality without raising your voice.",
    strengths: [
      "Bringing poise, ethical clarity, and high standards to chaotic projects",
      "Combining artistic sensitivity with patient, disciplined craftsmanship",
      "Treating overlooked or vulnerable people with genuine steadiness and respect",
      "Building work designed to endure beyond momentary hype",
    ],
    blindSpots: [
      "Holding back too long in aggressive environments that reward loud urgency",
      "Perfectionism that slows down unfinished experiments",
      "Underestimating cynical or self-interested actors in negotiations",
    ],
    leadershipStyle:
      "Measured, dignified, and deeply principled. You cultivate trust through calm presence, fairness, and craftsmanship.",
    decisionStyle:
      "Reflective and conscience-guided. You ask whether an action preserves clarity, dignity, and long-term soundness.",
    mythologicalStory:
      "Revered in Yoruba cosmology as Òrìṣà Ńlá (the Great Orisa), Ọbàtálá is credited with molding human physical forms from clay under Olódùmarè’s authority. Symbolized by white cloth (*funfun*), cool water, and ethical purity, Ọbàtálá embodies self-restraint, creative patience, and special protective regard for people with physical differences—teaching that dignity and moral refinement outweigh raw force.",
    regionalVariations:
      "Known as Ọbàtálá in Ile-Ife and Oyo, and as Òrìṣàálá or Òrìṣà Ńlá across Ekiti, Ijebu, and Egba regions, with local festivals honoring coolness, renewal, and civic peace.",
    modernDistinction:
      "In Yoruba spirituality, Ọbàtálá is a central sacred divinity associated with strict ethical observances. Here, the figure reflects a personality pattern of serene creation, composure, and moral discernment.",
    sources: [
      {
        title: "Olódùmarè: God in Yoruba Belief",
        author: "E. Bọ́lájí Ìdòwú",
        year: "1962",
        note: "Classic study of Yoruba cosmology and the role of Ọbàtálá.",
      },
      {
        title: "Yoruba Art and Language",
        author: "Rowland Abiodun",
        year: "2014",
        note: "Analysis of funfun aesthetics, coolness (ìtútù), and sculptural form.",
      },
    ],
  },
  {
    id: "esu",
    slug: "esu",
    imagePath: "/illustrations/nigerian/esu.svg",
    code: "ESU",
    name: "Esu",
    nativeName: "Èṣù-Ẹlẹ́gbára",
    alternativeNames: [
      "Èṣù",
      "Èṣù-Ẹlẹ́gbára",
      "Elegba (Yoruba epithet; distinct from Fon Legba & Cuban Elegguá)",
    ],
    mythologyId: "nigerian",
    subTradition: "yoruba",
    culturalOrigin: "Yoruba (Southwestern Nigeria)",
    traditionLabel: "Yoruba Crossroads & Orisha Tradition",
    classification: "Orisha (Yoruba Tradition)",
    title: "The Arbiter of the Crossroads",
    shortSummary:
      "You read human incentives faster than anyone in the room, thriving at messy intersections where choices, language, and unexpected leverage collide.",
    domains: ["Crossroads & Choices", "Communication", "Negotiation", "Translation", "Dynamic Balance"],
    symbols: ["Ogo (carved hooked staff)", "Cowrie shells", "Crossroads (oríta)", "Red & black weave"],
    accentColor: "#B84735",
    emblemGlyph: "ES",
    traitWeights: {
      intellect: 84,
      leadership: 54,
      craftsmanship: 48,
      strategy: 94,
      ambition: 64,
      adaptability: 98,
      empathy: 48,
      courage: 66,
      independence: 92,
      justice: 66,
      diplomacy: 90,
      vision: 74,
    },
    distinctiveEssence:
      "You refuse rigid binaries. Wherever two worlds, dialects, or competing agendas meet, you spot the hidden doorway—testing assumptions so complacent systems cannot hide behind inertia.",
    strengths: [
      "Translating effortlessly between different groups, disciplines, and perspectives",
      "Spotting hidden trade-offs and subtle incentives during negotiations",
      "Improvising smart solutions when formal plans collapse",
      "Testing weak assumptions with sharp wit before they cause real damage",
    ],
    blindSpots: [
      "Playing devil’s advocate so skillfully that others wonder where you truly stand",
      "Growing restless inside predictable routines that require steady maintenance",
      "Testing boundaries for intellectual sport when simplicity would work better",
    ],
    leadershipStyle:
      "Catalytic, agile, and disarmingly sharp. You move systems forward through strategic brokerage, timing, and candid reframing.",
    decisionStyle:
      "Options-aware and multi-angled. You examine a dilemma from both sides of the road before choosing the hinge point.",
    mythologicalStory:
      "In authentic Yoruba cosmology, Èṣù (often invoked with the praise-name Èṣù-Ẹlẹ́gbára, 'master of vital force') is the divine messenger, guardian of the crossroads, and cosmic inspector of fairness and communication. Nothing moves between the human and divine realms without Èṣù’s mediation. Crucially, historians such as Toyin Falola and literary scholar Henry Louis Gates Jr. emphasize that Èṣù is NOT the Christian 'devil'—a 19th-century colonial mistranslation—but the indispensable principle of choice, interpretation, and dynamic balance.",
    regionalVariations:
      "Careful cultural distinction matters: Yoruba Èṣù-Ẹlẹ́gbára is distinct from Fon Legba in Benin Republic’s Vodun cosmology and from Atlantic diasporic traditions such as Cuban Elegguá and Brazilian Exu, though they share deep historical West African linguistic and philosophical roots.",
    modernDistinction:
      "Èṣù is a revered Yoruba Orisa of ritual order and accountability, never a comic villain. This personality match highlights threshold fluency, negotiation skill, and perceptive adaptability.",
    sources: [
      {
        title: "Èṣù: Yoruba God, Power, and the Imaginative Frontiers",
        author: "Toyin Falola (Ed.)",
        year: "2013",
        note: "Carolina Academic Press volume restoring Èṣù’s authentic Yoruba philosophical stature.",
      },
      {
        title: "The Signifying Monkey: A Theory of Afro-American Literary Criticism",
        author: "Henry Louis Gates Jr.",
        year: "1988",
        note: "Oxford University Press study of Esu-Elegbara as master of interpretation and language.",
      },
    ],
  },
  {
    id: "osun",
    slug: "osun",
    imagePath: "/illustrations/nigerian/osun.svg",
    code: "OSUN",
    name: "Osun",
    nativeName: "Ọ̀ṣun",
    alternativeNames: ["Ọ̀ṣun", "Oshun", "Yeye Ọ̀ṣun"],
    mythologyId: "nigerian",
    subTradition: "yoruba",
    culturalOrigin: "Yoruba — Osogbo & Osun River (Southwestern Nigeria)",
    traditionLabel: "Yoruba Riverine & Orisha Tradition",
    classification: "Orisha (Yoruba Tradition)",
    title: "The Sovereign of Diplomacy",
    shortSummary:
      "You win rooms without raising your voice—blending aesthetic intelligence, emotional grace, and unmistakable self-worth into quiet, decisive influence.",
    domains: ["Diplomacy", "Sweet Waters", "Art & Beauty", "Prosperity", "Quiet Power"],
    symbols: ["Polished brass mirror (àwòjíjì)", "Brass bangles (ide)", "Peacock-feather fan (abẹ̀bẹ̀)", "Flowing river"],
    accentColor: "#D4A84E",
    emblemGlyph: "OS",
    traitWeights: {
      intellect: 66,
      leadership: 70,
      craftsmanship: 78,
      strategy: 76,
      ambition: 72,
      adaptability: 78,
      empathy: 84,
      courage: 58,
      independence: 68,
      justice: 62,
      diplomacy: 98,
      vision: 64,
    },
    distinctiveEssence:
      "People mistake your warmth for softness only once. Like river water, you curve effortlessly around hard obstacles until you reshape the entire landscape.",
    strengths: [
      "Dissolving deadlock through charm, emotional intelligence, and dignified persuasion",
      "Elevating aesthetics, hospitality, and quality so everything you touch feels considered",
      "Attracting alliances and prosperity by knowing your value clearly",
      "Knowing exactly when to withdraw support to make indispensable work visible",
    ],
    blindSpots: [
      "Withholding direct confrontation until silent frustration builds underneath",
      "Measuring outcomes too heavily by harmony or external refinement",
      "Expecting others to read subtle diplomatic cues without explicit spelling-out",
    ],
    leadershipStyle:
      "Relational, persuasive, and magnetic. You cultivate loyalty through taste, empathy, and quiet strategic poise.",
    decisionStyle:
      "Attuned to human dynamics and aesthetic wholeness—choosing paths that generate genuine buy-in and lasting flourishing.",
    mythologicalStory:
      "Revered along the Osun River and centered historically at the UNESCO-listed Osun-Osogbo Sacred Grove, Ọ̀ṣun is the Orisa of sweet waters, fertility, artistry, diplomacy, and prosperity. In a foundational Ifá narrative, the male Orishas initially excluded Ọ̀ṣun from building the earth—only to watch every enterprise fail until they returned to honor her indispensable creative power (*àṣẹ*). Her story underscores that refinement, diplomacy, and life-giving care are foundational powers, not ornaments.",
    regionalVariations:
      "Centered in Osogbo, Ijesa, and Ekiti communities across southwestern Nigeria—where the annual Osun-Osogbo festival draws global heritage visitors—and cherished across Brazil and Cuba as Oxum and Ochún.",
    modernDistinction:
      "Ọ̀ṣun is a sacred Orisa honored at the Osun-Osogbo grove and across Yoruba lineages. This match reflects her literary and cultural legacy of diplomacy, refinement, and quiet strength.",
    sources: [
      {
        title: "Ọ̀ṣun Across the Waters: A Yoruba Goddess in Africa and the Americas",
        author: "Joseph M. Murphy & Mei-Mei Sanford (Eds.)",
        year: "2001",
        note: "Indiana University Press scholarship on Ọ̀ṣun’s history, art, and cultural presence.",
      },
      {
        title: "Osun-Osogbo Sacred Grove World Heritage Dossier",
        author: "UNESCO World Heritage Centre",
        year: "2005",
        note: "Documentation of the historic sacred grove and Osogbo heritage.",
      },
    ],
  },
  {
    id: "oya",
    slug: "oya",
    imagePath: "/illustrations/nigerian/oya.svg",
    code: "OYA",
    name: "Oya",
    nativeName: "Ọya",
    alternativeNames: ["Ọya", "Ọya-Ìyánsàn-án", "Odò Ọya (River Niger)"],
    mythologyId: "nigerian",
    subTradition: "yoruba",
    culturalOrigin: "Yoruba — Ira & River Niger (Nigeria)",
    traditionLabel: "Yoruba Orisha Tradition",
    classification: "Orisha (Yoruba Tradition)",
    title: "The Catalyst of Transformation",
    shortSummary:
      "You clear away dead structures without flinching—bringing fierce independence, emotional honesty, and the nerve to rebuild from clean ground.",
    domains: ["Winds & Tempests", "Transformation", "Independence", "Thresholds of Change", "Marketplaces"],
    symbols: ["Horse-tail flywhisk (ìrùkẹ̀rẹ̀)", "Copper armlets", "Whirlwind", "Buffalo horns"],
    accentColor: "#9B3D38",
    emblemGlyph: "OY",
    traitWeights: {
      intellect: 64,
      leadership: 78,
      craftsmanship: 50,
      strategy: 68,
      ambition: 76,
      adaptability: 90,
      empathy: 54,
      courage: 95,
      independence: 99,
      justice: 78,
      diplomacy: 46,
      vision: 76,
    },
    distinctiveEssence:
      "You cannot tolerate stagnant air or polite decay. When an era, institution, or habit has outlived its truth, you are the first person brave enough to name it and open the next chapter.",
    strengths: [
      "Thriving through abrupt transitions that paralyze more cautious people",
      "Fierce self-possession—you cannot be cornered by social pressure",
      "Clearing obsolete systems decisively so authentic renewal can begin",
      "Unapologetic truth-telling paired with protective loyalty to your people",
    ],
    blindSpots: [
      "Tearing down flawed structures before a stable replacement is ready",
      "Moving faster than consensus-minded peers can emotionally absorb",
      "Resisting well-meaning counsel when it feels like constraint",
    ],
    leadershipStyle:
      "Transformational, bold, and electric. You lead best during turnarounds, reinventions, and decisive cultural pivots.",
    decisionStyle:
      "Instinctive, clear-cut, and fearless—willing to end what no longer works rather than negotiate with decline.",
    mythologicalStory:
      "Associated with the mighty River Niger (known in Yoruba as Odò Ọya) and the town of Ira, Ọya is the Orisa of sweeping winds, sudden storms, marketplaces, and radical transition. In Yoruba praise poetry (*oríkì*), Ọya is celebrated as both majestic and untamable—the wind that bends towering trees yet clears stale air before rain brings renewal. She guards thresholds between endings and new beginnings.",
    regionalVariations:
      "Strongly tied to Ira (in present-day Kwara State) and the Niger corridor in Nigeria, as well as Oyo royal narratives; in Afro-Brazilian Candomblé she is honored as Iansã.",
    modernDistinction:
      "Ọya is a sacred Orisa in traditional Yoruba religion. Here, her documented symbolism as wind of change and sovereign marketplace guardian frames an archetype of fearless independence and renewal.",
    sources: [
      {
        title: "Oya: In Praise of an African Goddess",
        author: "Judith Gleason",
        year: "1992",
        note: "Ethnographic and literary study of Ọya’s praise poetry and regional heritage in Nigeria.",
      },
      {
        title: "Yoruba Art and Language",
        author: "Rowland Abiodun",
        year: "2014",
        note: "Discussion of Ọya’s royal iconography and verbal arts.",
      },
    ],
  },
  {
    id: "yemoja",
    slug: "yemoja",
    imagePath: "/illustrations/nigerian/yemoja.svg",
    code: "YEMOJA",
    name: "Yemoja",
    nativeName: "Yemọja",
    alternativeNames: ["Yemọja", "Yemaya (Atlantic diaspora)", "Iemanjá (Brazil)"],
    mythologyId: "nigerian",
    subTradition: "yoruba",
    culturalOrigin: "Yoruba — Ogun River & Abeokuta (Southwestern Nigeria)",
    traditionLabel: "Yoruba Riverine & Orisha Tradition",
    classification: "Orisha (Yoruba Tradition)",
    title: "The Sanctuary of Stewardship",
    shortSummary:
      "You hold communities together through steady warmth, deep protective instinct, and the quiet endurance that turns fragile efforts into lasting homes.",
    domains: ["Nurturing", "Protection", "Maternal Waters", "Stewardship", "Continuity"],
    symbols: ["Ceremonial water pot", "Indigo adire cloth", "Clear crystal beads", "Silver bracelets"],
    accentColor: "#4F7496",
    emblemGlyph: "YE",
    traitWeights: {
      intellect: 58,
      leadership: 72,
      craftsmanship: 56,
      strategy: 58,
      ambition: 46,
      adaptability: 74,
      empathy: 99,
      courage: 76,
      independence: 48,
      justice: 72,
      diplomacy: 86,
      vision: 66,
    },
    distinctiveEssence:
      "Your strength is deep water: calm on the surface, fiercely protective underneath. People recover their footing in your presence because you anchor rooms with genuine care.",
    strengths: [
      "Building high-trust environments where people feel sheltered enough to grow",
      "Fierce protective resolve when someone you care for is threatened or overlooked",
      "Emotional steadiness and resilience during protracted crises",
      "Mediating conflicts with patience and deep human memory",
    ],
    blindSpots: [
      "Carrying other people’s burdens long after they need to carry them themselves",
      "Putting collective comfort ahead of your own boundaries or ambition",
      "Holding onto quiet hurts when your loyalty goes unreciprocated",
    ],
    leadershipStyle:
      "Protective, nurturing, and deeply cohesive. You lead through stewardship, mentoring, and unwavering loyalty to the whole.",
    decisionStyle:
      "People-centered and protective—weighing every choice by its human cost and long-term emotional stability.",
    mythologicalStory:
      "In Yorubaland—particularly along the Ogun River and in Abeokuta and Ibadan—Yemọja (short for *Yèyé ọmọ ẹja*, 'Mother whose children are like fishes') is revered as the Orisa of life-giving river waters, fertility, healing, and maternal protection. Her waters sustain life yet command deep respect, embodying care that is never passive and protection that rises fiercely when children or communities are endangered.",
    regionalVariations:
      "An important historical distinction: within Yorubaland in Nigeria, Yemọja is primarily a river deity associated with the Ogun River, whereas during the transatlantic crossing she became widely revered in Cuba (Yemayá) and Brazil (Iemanjá) as sovereign mother of the ocean.",
    modernDistinction:
      "Yemọja is an active Yoruba Orisa. This profile interprets her traditional symbolism purely as a personality archetype of protective empathy and enduring stewardship.",
    sources: [
      {
        title: "Yemọja: Gender, Sexuality, and Creativity in the Latina/o and Afro-Atlantic Diasporas",
        author: "Solimar Otero & Toyin Falola (Eds.)",
        year: "2013",
        note: "SUNY Press academic anthology tracing Yemọja from Abeokuta and Ibadan to the diaspora.",
      },
      {
        title: "Olódùmarè: God in Yoruba Belief",
        author: "E. Bọ́lájí Ìdòwú",
        year: "1962",
        note: "Documented riverine roots of Yemọja in southwestern Nigeria.",
      },
    ],
  },
  {
    id: "moremi",
    slug: "moremi",
    imagePath: "/illustrations/nigerian/moremi.svg",
    code: "MOREMI",
    name: "Moremi Ajasoro",
    nativeName: "Mọ́remí Àjàṣorò",
    alternativeNames: ["Queen Moremi", "Mọ́remí of Ile-Ife"],
    mythologyId: "nigerian",
    subTradition: "yoruba",
    culturalOrigin: "Yoruba — Ancient Ile-Ife (Southwestern Nigeria)",
    traditionLabel: "Yoruba Royal Legend & Civic History",
    classification: "Legendary Heroine & Queen",
    title: "The Strategist of Courage",
    shortSummary:
      "You walk straight into uncertainty to decode what terrifies everyone else—pairing undercover intelligence with rare civic bravery.",
    domains: ["Civic Courage", "Intelligence Gathering", "Selfless Strategy", "Liberation", "Resolve"],
    symbols: ["Lit torch of Ile-Ife", "Coral beads", "Edi Festival flames"],
    accentColor: "#C47541",
    emblemGlyph: "MO",
    traitWeights: {
      intellect: 78,
      leadership: 82,
      craftsmanship: 46,
      strategy: 90,
      ambition: 64,
      adaptability: 84,
      empathy: 84,
      courage: 98,
      independence: 72,
      justice: 86,
      diplomacy: 78,
      vision: 76,
    },
    distinctiveEssence:
      "You don’t merely endure threats—you study them up close until their illusion breaks. Your courage is never reckless; it is calm, observant, and anchored in love for your community.",
    strengths: [
      "Keeping extraordinary composure inside high-pressure or unfamiliar environments",
      "Turning close observation into tactical breakthroughs that liberate whole groups",
      "Willingness to take real personal risk so others do not have to live in fear",
      "Combining sharp strategic poise with genuine compassion",
    ],
    blindSpots: [
      "Absorbing heavy personal sacrifices without asking others to share the cost",
      "Keeping plans tightly guarded until the moment of execution",
      "Setting an exhausting moral bar for yourself during every crisis",
    ],
    leadershipStyle:
      "Courageous, mission-first, and tactically observant. People trust your leadership because you never ask of others what you will not brave yourself.",
    decisionStyle:
      "Investigative and resolute—gathering the crucial truth first, then acting cleanly when timing is decisive.",
    mythologicalStory:
      "Remembered in Ile-Ife oral history—not as an Orisa, but as a legendary 12th-century Yoruba queen and heroine—Mọ́remí Àjàṣorò stepped forward when masked raiders from the neighboring Ugbo community repeatedly terrorized Ife’s markets. Convinced they were mortal rather than invincible spirits, Moremi intentionally allowed herself to be captured, earned trust inside their camp, and discovered their frightening costumes were made of raffia palm fronds vulnerable to fire. Returning home, she armed Ife’s defenders with torches, ending the raids—an event still commemorated annually at the Edi Festival in Ile-Ife.",
    regionalVariations:
      "Celebrated across Ile-Ife and Offa (her documented birthplace in Kwara State) through oral poetry, civic theatre, and the annual Edi Festival.",
    modernDistinction:
      "Moremi Ajasoro is explicitly distinguished here as a legendary historical queen and civic heroine of Ile-Ife rather than a deity.",
    sources: [
      {
        title: "The History of the Yorubas",
        author: "Samuel Johnson",
        year: "1921",
        note: "Early written preservation of the Ile-Ife oral tradition of Queen Moremi.",
      },
      {
        title: "The Sociology of the Yoruba",
        author: "N. A. Fadipe",
        year: "1970",
        note: "Ibadan University Press context on Ile-Ife civic memory and social institutions.",
      },
    ],
  },

  // =========================================================================
  // B. IGBO TRADITIONS
  // =========================================================================
  {
    id: "agwu",
    slug: "agwu",
    imagePath: "/illustrations/nigerian/agwu.svg",
    code: "AGWU",
    name: "Agwu",
    nativeName: "Agwụ / Agwụ Nsi",
    alternativeNames: ["Agwụ", "Agwụ Nsi", "Agwu Isi"],
    mythologyId: "nigerian",
    subTradition: "igbo",
    culturalOrigin: "Igbo (Southeastern Nigeria)",
    traditionLabel: "Igbo Cosmology & Dibia Tradition",
    classification: "Alusi (Igbo Cosmology)",
    title: "The Seer of Hidden Systems",
    shortSummary:
      "Your mind works like a specialist’s lens—drawn to intricate puzzles, healing crafts, unorthodox insights, and knowledge others overlook.",
    domains: ["Divination (Afa)", "Specialized Knowledge", "Healing & Herbs", "Creative Insight", "Complexity"],
    symbols: ["Afa divination beads", "White kaolin chalk (nzu)", "Carved dibia staff", "Medicinal herbs"],
    accentColor: "#C57C47",
    emblemGlyph: "AG",
    traitWeights: {
      intellect: 98,
      leadership: 44,
      craftsmanship: 84,
      strategy: 80,
      ambition: 54,
      adaptability: 86,
      empathy: 68,
      courage: 56,
      independence: 92,
      justice: 60,
      diplomacy: 56,
      vision: 94,
    },
    distinctiveEssence:
      "Ordinary explanations rarely satisfy you. You connect medicine, art, pattern, and intuition into rare expertise—turning apparent chaos into usable insight.",
    strengths: [
      "Developing deep, specialized mastery in complex or subtle disciplines",
      "Seeing original links between ideas that others treat as unrelated",
      "Diagnosing hidden root causes rather than treating surface symptoms",
      "Thriving outside rigid conventional tracks when given intellectual freedom",
    ],
    blindSpots: [
      "Over-complicating straightforward situations or retreating too deeply into inner thoughts",
      "Experiencing mental restlessness when forced into uninspiring routine work",
      "Struggling to translate intuitive leaps into step-by-step explanations for skeptics",
    ],
    leadershipStyle:
      "Specialist and visionary rather than bureaucratic—you elevate teams through rare diagnostic brilliance and original craft.",
    decisionStyle:
      "Investigative, unconventional, and deeply curious—testing subtle signals until an underlying pattern clicks into place.",
    mythologicalStory:
      "Within traditional Igbo cosmology (*Uwa Igbo*), Agwụ is the complex *alusi* (cosmological spirit-force) governing Afa divination, herbal healing, esoteric knowledge, poetry, and specialized intellect. Agwụ is intimately tied to the *dibịa* (traditional physician, philosopher, and diviner). Igbo elders recognize Agwụ’s dual nature: untamed, its restless brilliance can feel overwhelming (*isi Agwụ*), yet disciplined through training and mentorship it yields extraordinary diagnostic clarity and healing skill.",
    regionalVariations:
      "Revered across Anambra, Imo, Enugu, Abia, and Ebonyi communities with varied local shrines and Afa divinatory lineages, always distinct from Yoruba Ifá though serving a comparably sophisticated epistemic role.",
    modernDistinction:
      "Agwụ is part of living Igbo traditional cosmology and dibịa heritage. Here, it is explored purely as a cultural archetype of specialized intellect, originality, and deep diagnostic insight.",
    sources: [
      {
        title: "Igbo Arts: Community and Cosmos",
        author: "Herbert M. Cole & Chike C. Aniakor",
        year: "1984",
        note: "UCLA Museum of Cultural History monograph documenting Igbo cosmology and dibịa arts.",
      },
      {
        title: "The Supreme God as Stranger in Igbo Religious Thought",
        author: "Donatus Ibe Nwoga",
        year: "1984",
        note: "Influential philosophical analysis of Igbo ontology, Chi, and Alusi.",
      },
    ],
  },
  {
    id: "ikenga",
    slug: "ikenga",
    imagePath: "/illustrations/nigerian/ikenga.svg",
    code: "IKENGA",
    name: "Ikenga",
    nativeName: "Ìkenga",
    alternativeNames: ["Ìkenga", "Aka Ikenga (The Right Hand of Strength)"],
    mythologyId: "nigerian",
    subTradition: "igbo",
    culturalOrigin: "Igbo (Southeastern Nigeria)",
    traditionLabel: "Igbo Philosophy & Cultural Archetype",
    classification: "Personal Spirit-Force & Cultural Archetype",
    title: "The Engine of Achievement",
    shortSummary:
      "You believe agency is earned through grit, enterprise, and finished results—measuring yourself by what your own hands build and overcome.",
    domains: ["Personal Achievement", "Industry", "Self-Reliance", "Right-Hand Strength", "Enterprise"],
    symbols: ["Carved horned figure", "Twin ram horns", "Ceremonial blade", "Ivory tusk"],
    accentColor: "#C88A3B",
    emblemGlyph: "IK",
    traitWeights: {
      intellect: 68,
      leadership: 80,
      craftsmanship: 82,
      strategy: 78,
      ambition: 99,
      adaptability: 76,
      empathy: 42,
      courage: 88,
      independence: 84,
      justice: 66,
      diplomacy: 50,
      vision: 74,
    },
    distinctiveEssence:
      "You do not wait to be rescued or anointed. Rooted in earned momentum, you take pride in setting demanding targets, doing the hard repetitions, and letting tangible achievement speak.",
    strengths: [
      "Relentless self-starting drive that turns ideas into measurable outcomes",
      "High resilience after setbacks—you recalibrate quickly and push forward again",
      "Taking full ownership of your craft, reputation, and trajectory",
      "Inspiring standards of industry and excellence among peers",
    ],
    blindSpots: [
      "Equating personal worth too tightly with visible output or trophies",
      "Struggling to rest, celebrate milestones, or accept help before burnout",
      "Judging slower or more relational teammates too harshly",
    ],
    leadershipStyle:
      "Performance-driven and meritocratic. You champion initiative, reward effort, and expect people to own their outcomes.",
    decisionStyle:
      "Goal-focused and pragmatic—evaluating choices by leverage, upward trajectory, and what they build over time.",
    mythologicalStory:
      "Crucially, Ikenga is NOT a distant sky deity: in Igbo thought and art, Ikenga is a personal spirit-force (*alusi*) and cultural archetype representing an individual’s *aka ikenga* (right hand)—the seat of enterprise, persistence, upright character, and self-authored accomplishment. Sculpted in hardwood with twin ram horns (symbolizing forward determination: 'the ram fights with its head first'), Ikenga reflects the celebrated Igbo maxim *Onye kwe, chi ya ekwe*—when a person affirms their resolve, their personal destiny aligns with them.",
    regionalVariations:
      "Ikenga carvings vary richly across Nri-Awka, Onitsha, Owerri, and Arochukwu art traditions—from minimalist abstract horned forms for young strivers to elaborate seated warrior-elder figures for titled achievers (*Ozo*).",
    modernDistinction:
      "Presented accurately as an Igbo personal philosophy and sculpted cultural archetype of individual agency rather than a mythic god.",
    sources: [
      {
        title: "Igbo Arts: Community and Cosmos",
        author: "Herbert M. Cole & Chike C. Aniakor",
        year: "1984",
        note: "Definitive art-historical chapter on Ikenga iconography and Igbo achievement culture.",
      },
      {
        title: "Ikenga Figures Among the North-West Igbo and the Igala",
        author: "John Boston",
        year: "1977",
        note: "Ethnographica classic field documentation of Ikenga carving traditions.",
      },
    ],
  },
  {
    id: "amadioha",
    slug: "amadioha",
    imagePath: "/illustrations/nigerian/amadioha.svg",
    code: "AMADIOHA",
    name: "Amadioha",
    nativeName: "Amadịọha",
    alternativeNames: ["Amadịọha", "Kamalu (Southern/Rivers Igbo)", "Igwe (Northern Igbo sky-thunder parallel)"],
    mythologyId: "nigerian",
    subTradition: "igbo",
    culturalOrigin: "Igbo (Southeastern Nigeria)",
    traditionLabel: "Igbo Sky & Justice Cosmology",
    classification: "Alusi (Igbo Cosmology)",
    title: "The Arbiter of Reckoning",
    shortSummary:
      "Your moral compass does not bend for convenience—when trust is betrayed or power abuses the weak, you bring clear, uncompromising accountability.",
    domains: ["Thunder & Lightning", "Justice", "Oath-Keeping", "Moral Order", "Protection"],
    symbols: ["White ram", "Forged iron spear", "Lightning flash", "Chalk & camwood"],
    accentColor: "#B84933",
    emblemGlyph: "AM",
    traitWeights: {
      intellect: 60,
      leadership: 86,
      craftsmanship: 46,
      strategy: 66,
      ambition: 68,
      adaptability: 48,
      empathy: 54,
      courage: 94,
      independence: 72,
      justice: 99,
      diplomacy: 44,
      vision: 64,
    },
    distinctiveEssence:
      "You cannot look away from hypocrisy or quiet exploitation. People respect you—and occasionally fear your candor—because you refuse to trade integrity for social comfort.",
    strengths: [
      "Unshakeable moral backbone when institutions face ethical pressure",
      "Cutting straight through excuses to establish clear accountability",
      "Defending vulnerable colleagues or community norms without flinching",
      "Commanding immediate seriousness when stakes turn grave",
    ],
    blindSpots: [
      "Viewing gray areas in stark black-and-white terms too rapidly",
      "Delivering hard truths so sharply that people get defensive rather than reformed",
      "Carrying anger longer than necessary when fairness feels unaddressed",
    ],
    leadershipStyle:
      "Principled, decisive, and protective of standards. You establish clear ethical lines and hold everyone—yourself first—to them.",
    decisionStyle:
      "Conscience-driven and unambiguous. Right and wrong matter more to you than popularity or optics.",
    mythologicalStory:
      "In Igbo cosmology, Amadịọha is the sky *alusi* of thunder, lightning, oaths, and swift moral justice—historically linked with the renowned Ozuzu shrine in Etche/southern Igboland and honored widely across eastern Nigeria. Rather than random wrath, Amadịọha represents accountability: invoked when deceit, theft, or hidden oppression escapes ordinary human courts, while also bringing the sky’s rain that replenishes the land.",
    regionalVariations:
      "Known widely as Amadịọha across Imo, Abia, and Anambra, as Kamalu in parts of Rivers and southern Igboland, and paralleled by Igwe in northern Igbo traditions.",
    modernDistinction:
      "Amadịọha is a traditional Igbo cosmological *alusi*. This personality reflection draws on his documented association with moral order, oath-keeping, and decisive integrity.",
    sources: [
      {
        title: "Igbo Arts: Community and Cosmos",
        author: "Herbert M. Cole & Chike C. Aniakor",
        year: "1984",
        note: "Documentation of Amadịọha shrines, Mbari art, and cosmology.",
      },
      {
        title: "African Traditional Religion in Biblical Perspective / Igbo Cosmology",
        author: "Emefie Ikenga-Metuh",
        year: "1981",
        note: "Academic examination of Igbo sky and earth divinities.",
      },
    ],
  },
  {
    id: "ala",
    slug: "ala",
    imagePath: "/illustrations/nigerian/ala.svg",
    code: "ALA",
    name: "Ala / Ani",
    nativeName: "Àlà / Ànị̀",
    alternativeNames: ["Àlà", "Ànị̀", "Ana", "Ale"],
    mythologyId: "nigerian",
    subTradition: "igbo",
    culturalOrigin: "Igbo (Southeastern Nigeria)",
    traditionLabel: "Igbo Earth & Omenala Cosmology",
    classification: "Alusi (Igbo Cosmology)",
    title: "The Guardian of Omenala",
    shortSummary:
      "You think in ecosystems and generations—grounding every ambition in communal ethics, shared flourishing, and respect for what sustains everyone.",
    domains: ["Earth & Fertility", "Morality (Omenala)", "Community Law", "Creativity", "Ancestral Continuity"],
    symbols: ["Rich earth & yam harvest", "Mbari ceremonial house", "Nzu chalk", "Sacred python (eke in select areas)"],
    accentColor: "#B36A3E",
    emblemGlyph: "AL",
    traitWeights: {
      intellect: 70,
      leadership: 78,
      craftsmanship: 72,
      strategy: 68,
      ambition: 50,
      adaptability: 62,
      empathy: 94,
      courage: 70,
      independence: 50,
      justice: 96,
      diplomacy: 84,
      vision: 82,
    },
    distinctiveEssence:
      "You measure success not by isolated triumph, but by whether the ground beneath the community stays healthy and just. Your authority is rooted, patient, and deeply trustworthy.",
    strengths: [
      "Anchoring groups in ethical traditions that protect both trust and fairness",
      "Balancing compassion with clear communal accountability",
      "Thinking sustainably—preserving culture, relationships, and shared foundations",
      "Resolving disputes by restoring harmony rather than merely scoring points",
    ],
    blindSpots: [
      "Resisting necessary disruption when a tradition genuinely needs modernization",
      "Carrying quiet responsibility for group cohesion at personal expense",
      "Disliking self-promotion even when your stewardship deserves visibility",
    ],
    leadershipStyle:
      "Custodial, principled, and community-anchored. People look to you as the moral center of gravity when stakes affect everyone.",
    decisionStyle:
      "Communal and durable—testing choices against fairness, ecological or social impact, and generational stewardship.",
    mythologicalStory:
      "Àlà (or Ànị̀ / Ana depending on Igbo dialect) is the supreme earth *alusi* in Igbo cosmology—custodian of the land, agricultural abundance, creative arts (celebrated in elaborate Owerri *Mbari* mud-sculpture houses), and *Omenala* (the moral and civic law of the community). Because humans live upon Àlà, eat from her soil, and return to her in burial, grave breaches of community ethics are called *nso àlà* or *alụ*—offenses against the earth itself.",
    regionalVariations:
      "Dialectal names include Àlà (Central/Owerri), Ànị̀ (Anambra/Enugu/Delta Igbo), Ana (Awka/Onitsha), and Ale; across every region she remains the bedrock of Igbo moral philosophy.",
    modernDistinction:
      "Àlà is central to Igbo traditional religion and philosophy. Here, her legacy frames a personality profile grounded in community ethics, fairness, and restorative stewardship.",
    sources: [
      {
        title: "Igbo Arts: Community and Cosmos",
        author: "Herbert M. Cole & Chike C. Aniakor",
        year: "1984",
        note: "Extensive research on Àlà, Omenala, and Owerri Mbari shrine architecture.",
      },
      {
        title: "Things Fall Apart / Essays on Igbo Worldview",
        author: "Chinua Achebe",
        year: "1958 / 1988",
        note: "Literary and cultural essays illuminating Ani, Omenala, and Igbo communal ethics.",
      },
    ],
  },
  {
    id: "anyanwu",
    slug: "anyanwu",
    imagePath: "/illustrations/nigerian/anyanwu.svg",
    code: "ANYANWU",
    name: "Anyanwu",
    nativeName: "Anyanwụ",
    alternativeNames: ["Anyanwụ", "Anyanwụ Eze (Sun Sovereign)"],
    mythologyId: "nigerian",
    subTradition: "igbo",
    culturalOrigin: "Igbo (Southeastern Nigeria)",
    traditionLabel: "Igbo Solar Cosmology",
    classification: "Alusi (Igbo Cosmology)",
    title: "The Bearer of Illumination",
    shortSummary:
      "You bring lucid optimism, open-air honesty, and energizing clarity—helping teams see the true shape of things and move with renewed purpose.",
    domains: ["The Sun", "Light & Clarity", "Vitality", "Truth", "Renewal"],
    symbols: ["Morning sunrays", "Igbo-Ukwu bronze sun spiral", "White chalk (nzu)", "Open horizon"],
    accentColor: "#DDB66A",
    emblemGlyph: "AN",
    traitWeights: {
      intellect: 76,
      leadership: 74,
      craftsmanship: 60,
      strategy: 64,
      ambition: 70,
      adaptability: 68,
      empathy: 78,
      courage: 72,
      independence: 64,
      justice: 78,
      diplomacy: 80,
      vision: 94,
    },
    distinctiveEssence:
      "You refuse cynicism and dark-corner politics. By bringing clear language, steady hope, and daylight transparency to tangled problems, you help others see what is possible.",
    strengths: [
      "Clarifying messy debates into lucid, inspiring shared direction",
      "Maintaining vitality and constructive energy when morale drops",
      "Operating transparently—earning rapid trust across unfamiliar rooms",
      "Connecting big-picture vision with practical daily warmth",
    ],
    blindSpots: [
      "Underestimating hidden agendas in environments where people do not share your openness",
      "Feeling drained by cynical, secretive, or overly bureaucratic cultures",
      "Moving quickly toward bright solutions before lingering in difficult grief or doubt",
    ],
    leadershipStyle:
      "Illuminating, open, and energizing. You lead by making goals vivid, honest, and worth showing up for.",
    decisionStyle:
      "Clear-eyed and values-aligned—favoring paths you would feel proud defending in full daylight.",
    mythologicalStory:
      "Literally meaning 'Eye of the Sun' (*anya* = eye, *anwụ* = sun), Anyanwụ is the Igbo solar *alusi* associated with light, vitality, insight, truth, and the radiant presence of Chukwu (the Supreme Creator). In traditional Igbo morning prayers (*ịgọ ọfọ*), elders face the rising sun to invoke clarity, honest speech, and fruitful work—recognizing light as the precondition for seeing truly and living uprightly.",
    regionalVariations:
      "Venerated across northern and central Igboland (including Nri-Awka traditions where solar symbolism ties closely to purity and truth) and famously interpreted in modern Nigerian art through Ben Enwonwu’s iconic 1956 bronze sculpture *Anyanwu*.",
    modernDistinction:
      "Anyanwụ belongs to Igbo cosmological heritage. Here, it serves as a cultural archetype of clarity, open truth, and life-giving vision.",
    sources: [
      {
        title: "Igbo Arts: Community and Cosmos",
        author: "Herbert M. Cole & Chike C. Aniakor",
        year: "1984",
        note: "Analysis of solar symbolism and Anyanwụ in Igbo cosmology.",
      },
      {
        title: "The Supreme God as Stranger in Igbo Religious Thought",
        author: "Donatus Ibe Nwoga",
        year: "1984",
        note: "Examination of Anyanwụ’s conceptual place in Igbo philosophy.",
      },
    ],
  },

  // =========================================================================
  // C. HAUSA & NORTHERN NIGERIAN TRADITIONS
  // =========================================================================
  {
    id: "bayajidda",
    slug: "bayajidda",
    imagePath: "/illustrations/nigerian/bayajidda.svg",
    code: "BAYAJIDDA",
    name: "Bayajidda",
    nativeName: "Bayajidda (Abuyazidu)",
    alternativeNames: ["Bayajidda", "Abuyazidu"],
    mythologyId: "nigerian",
    subTradition: "hausa",
    culturalOrigin: "Hausa — Daura (Northern Nigeria)",
    traditionLabel: "Hausa Founding Legend & Chronicle",
    classification: "Legendary Founder & Hero",
    title: "The Pathfinder of Kingdoms",
    shortSummary:
      "You step into unfamiliar territory without waiting for permission—solving entrenched bottlenecks through bold nerve and institution-building ambition.",
    domains: ["Founding Legends", "Courageous Initiative", "State-Building", "Exploration", "Renewal"],
    symbols: ["Kusugu Well of Daura", "Forged northern blade", "Traveler’s saddle", "Seven Hausa states"],
    accentColor: "#C59348",
    emblemGlyph: "BA",
    traitWeights: {
      intellect: 66,
      leadership: 90,
      craftsmanship: 54,
      strategy: 84,
      ambition: 90,
      adaptability: 86,
      empathy: 54,
      courage: 94,
      independence: 78,
      justice: 72,
      diplomacy: 72,
      vision: 82,
    },
    distinctiveEssence:
      "Outsider status never intimidates you—it sharpens your eye. Where locals have grown resigned to an old bottleneck, you see a problem waiting to be broken open and rebuilt.",
    strengths: [
      "Entering unfamiliar contexts and quickly identifying the decisive leverage point",
      "Taking bold action to remove barriers everyone else assumed were permanent",
      "Turning hard-won credibility into enduring alliances and structures",
      "Blending adventurous adaptability with founder-level ambition",
    ],
    blindSpots: [
      "Underestimating the nuanced history behind customs you are eager to reform",
      "Preferring dramatic breakthroughs over slow day-to-day administration",
      "Carrying an urge to prove yourself through ever larger arenas",
    ],
    leadershipStyle:
      "Pioneering and founder-oriented. You earn authority by solving the crisis nobody else would touch, then organizing what follows.",
    decisionStyle:
      "Bold, opportunity-seeking, and decisive—combining traveler’s resourcefulness with long-term dynastic vision.",
    mythologicalStory:
      "Central to the founding oral chronicle of Hausaland, Bayajidda (also known as Abuyazidu) is a legendary hero—not a deity—who journeyed across the Sahel into Daura during a time when a great serpent (Sarki) guarded the Kusugu well, allowing residents water only one day a week. Slaying the serpent at night, Bayajidda freed the town’s water supply and married Queen Daurama; their lineage is traditionally linked to the founding of the *Hausa Bakwai* (the seven historical Hausa city-states: Daura, Kano, Katsina, Zazzau, Gobir, Rano, and Biram).",
    regionalVariations:
      "Historians including Mahdi Adamu and Abdullahi Smith read the Bayajidda chronicle as a symbolic political narrative preserving memory of ancient state formation, migration, and the transition from matrilineal queenship to patrilineal kingship in Hausaland.",
    modernDistinction:
      "Bayajidda is explicitly presented as a legendary founding hero of Hausa oral history, distinct from spiritual deities.",
    sources: [
      {
        title: "The Hausa Factor in West African History",
        author: "Mahdi Adamu",
        year: "1978",
        note: "Ahmadu Bello University Press historical analysis of the Bayajidda tradition and Hausa states.",
      },
      {
        title: "A Little New Light: Selected Historical Writings",
        author: "Abdullahi Smith",
        year: "1987",
        note: "Critical historiographical analysis of early Hausa state formation.",
      },
    ],
  },
  {
    id: "daurama",
    slug: "daurama",
    imagePath: "/illustrations/nigerian/daurama.svg",
    code: "DAURAMA",
    name: "Queen Daurama",
    nativeName: "Magajiya Daurama",
    alternativeNames: ["Magajiya Daurama", "Kabara Daurama of Daura"],
    mythologyId: "nigerian",
    subTradition: "hausa",
    culturalOrigin: "Hausa — Daura Kingdom (Northern Nigeria)",
    traditionLabel: "Hausa Royal Tradition & Legend",
    classification: "Legendary Queen & Stateswoman",
    title: "The Sovereign of Alliance",
    shortSummary:
      "You govern with institutional poise—knowing when to safeguard continuity, when to forge strategic alliances, and how to turn turning points into legacy.",
    domains: ["Sovereign Governance", "Statecraft", "Strategic Alliance", "Civic Stewardship", "Dignity"],
    symbols: ["Daura royal crest", "Arewa geometric weave", "Indigo royal cloak", "Kusugu well legacy"],
    accentColor: "#B88C4A",
    emblemGlyph: "DA",
    traitWeights: {
      intellect: 76,
      leadership: 94,
      craftsmanship: 54,
      strategy: 90,
      ambition: 74,
      adaptability: 70,
      empathy: 76,
      courage: 76,
      independence: 68,
      justice: 82,
      diplomacy: 94,
      vision: 86,
    },
    distinctiveEssence:
      "Power in your hands is never theatrical ego—it is statecraft. You recognize talent immediately, strike alliances that protect your people’s future, and guide eras through transition without losing sovereign dignity.",
    strengths: [
      "Exercising composed executive judgment during moments of political transition",
      "Recognizing capable partners and forging alliances that multiply collective reach",
      "Balancing deep respect for heritage with pragmatic adaptation",
      "Holding rooms with understated dignity and persuasive authority",
    ],
    blindSpots: [
      "Holding personal vulnerability tightly behind institutional composure",
      "Prioritizing civic stability so heavily that radical personal desires wait",
      "Expecting the same statesmanlike discretion from everyone around you",
    ],
    leadershipStyle:
      "Statesmanlike, strategic, and unifying. You lead through legitimacy, coalition-building, and steady long-term stewardship.",
    decisionStyle:
      "Institutional and measured—evaluating who benefits, what endures, and how alliances hold over decades.",
    mythologicalStory:
      "In Hausa royal tradition, Magajiya Daurama is remembered as the ninth and last ruling queen (*Kabara*) of a matrilineal succession in ancient Daura—a respected monarch who presided over the kingdom’s pivotal transformation. When Bayajidda freed the Kusugu well, Daurama honored her sovereign word, forged a political marriage that preserved Daura’s foundational primacy while inaugurating the era of the seven Hausa kingdoms (*Hausa Bakwai*), and established the enduring title of *Magajiya* in Daura royal governance.",
    regionalVariations:
      "Oral traditions of Daura emphasize Daurama’s agency as founder-matriarch of the city’s political heritage; historians view her figure as a vital window into early pre-Islamic northern Nigerian female sovereignty.",
    modernDistinction:
      "Queen Daurama is explicitly presented as a legendary monarch and stateswoman of Daura’s oral history, not a religious deity.",
    sources: [
      {
        title: "The Affairs of Daura: History and Change in a Hausa State",
        author: "M. G. Smith",
        year: "1978",
        note: "University of California Press landmark ethnography and history of Daura.",
      },
      {
        title: "The Hausa Factor in West African History",
        author: "Mahdi Adamu",
        year: "1978",
        note: "Historical context on Daura’s queenship and the Hausa Bakwai.",
      },
    ],
  },
  {
    id: "gizo",
    slug: "gizo",
    imagePath: "/illustrations/nigerian/gizo.svg",
    code: "GIZO",
    name: "Gizo",
    nativeName: "Gizo (Spider of Tatsuniya)",
    alternativeNames: ["Gizo", "Gizzo", "Gizo da Koki"],
    mythologyId: "nigerian",
    subTradition: "hausa",
    culturalOrigin: "Hausa (Northern Nigeria)",
    traditionLabel: "Hausa Oral Folklore (Tatsuniyoyi)",
    classification: "Folklore Trickster Figure",
    title: "The Weaver of Wit",
    shortSummary:
      "You outthink brute force every time—relying on lateral wit, storytelling flair, and nimble improvisation to turn tight corners into openings.",
    domains: ["Cleverness & Wit", "Storytelling", "Improvisation", "Social Satire", "Resourcefulness"],
    symbols: ["Woven geometric thread", "Storyteller’s calabash", "Northern desert twilight"],
    accentColor: "#C99A4E",
    emblemGlyph: "GI",
    traitWeights: {
      intellect: 84,
      leadership: 44,
      craftsmanship: 66,
      strategy: 88,
      ambition: 68,
      adaptability: 99,
      empathy: 50,
      courage: 58,
      independence: 92,
      justice: 48,
      diplomacy: 86,
      vision: 62,
    },
    distinctiveEssence:
      "Where larger forces rely on muscle or rank, you rely on timing, framing, and narrative agility. You spot the absurdities inside rigid hierarchies and slip cleanly through gaps nobody else noticed.",
    strengths: [
      "Thinking laterally on your feet when resources are scarce and rules are stacked",
      "Using humor, stories, and sharp social observation to disarm tense rooms",
      "Adapting rapidly across wildly different environments and audiences",
      "Seeing shortcuts and unconventional levers hidden inside complex constraints",
    ],
    blindSpots: [
      "Over-relying on clever workarounds when patient, transparent effort would earn deeper trust",
      "Getting bored once the clever puzzle is solved and routine upkeep begins",
      "Testing how far charm or improvisation can carry an under-prepared plan",
    ],
    leadershipStyle:
      "Inventive, nimble, and story-led. You rally people through wit, creative problem-solving, and breaking rigid groupthink.",
    decisionStyle:
      "Tactical and opportunistic—scanning for asymmetric advantage, fresh angles, and nimble exits.",
    mythologicalStory:
      "Gizo the Spider is the unmistakable centerpiece of Hausa *tatsuniyoyi* (traditional evening oral folktales)—a sharp-tongued, endlessly resourceful trickster who regularly outwits larger, more powerful beasts such as the lion, hyena, and elephant (and occasionally gets humbled when his own cleverness overreaches, often rescued by his wiser wife Koki). Storytellers traditionally invoke Gizo to open the imaginative space of satire, moral reflection, and wit.",
    regionalVariations:
      "While sharing thematic kinship with West African spider-trickster storytelling traditions like Akan Anansi, Gizo is distinctly rooted in Hausa language, northern Nigerian proverbs, and domestic *tatsuniya* performance.",
    modernDistinction:
      "Gizo is strictly a beloved literary and oral folklore character—never a deity or spiritual figure.",
    sources: [
      {
        title: "Hausa Tales and Traditions (Vols. 1–3)",
        author: "A. Neil Skinner (Trans. of Frank Edgar’s Tatsuniyoyi na Hausa)",
        year: "1969–1977",
        note: "University of Wisconsin / Frank Cass landmark scholarly translation of Hausa folklore.",
      },
      {
        title: "An Anthology of Hausa Literature",
        author: "A. Neil Skinner",
        year: "1980",
        note: "Northern Nigerian Publishing Company (Zaria) literary study of Gizo traditions.",
      },
    ],
  },
  {
    id: "amina",
    slug: "amina",
    imagePath: "/illustrations/nigerian/amina.svg",
    code: "AMINA",
    name: "Queen Amina",
    nativeName: "Sarauniya Amina ta Zazzau",
    alternativeNames: ["Queen Amina of Zazzau", "Aminatu", "Sarauniya Amina"],
    mythologyId: "nigerian",
    subTradition: "hausa",
    culturalOrigin: "Hausa — Zazzau / Zaria (Northern Nigeria)",
    traditionLabel: "Hausa Historical Chronicle & Royal Legend",
    classification: "Historical Warrior Queen",
    title: "The Builder of Citadels",
    shortSummary:
      "You combine commanding strategic ambition with formidable discipline—expanding horizons while building fortified foundations meant to outlive you.",
    domains: ["Military Strategy", "State Expansion", "Fortification", "Trade Corridors", "Sovereign Autonomy"],
    symbols: ["Ganuwar Amina (walled ramparts)", "Cavalry spear", "Northern indigo & gold armor trim", "Trade caravan roads"],
    accentColor: "#B97D3B",
    emblemGlyph: "AQ",
    traitWeights: {
      intellect: 74,
      leadership: 98,
      craftsmanship: 66,
      strategy: 96,
      ambition: 98,
      adaptability: 74,
      empathy: 44,
      courage: 96,
      independence: 92,
      justice: 72,
      diplomacy: 62,
      vision: 88,
    },
    distinctiveEssence:
      "You refuse small rooms and borrowed authority. Equally skilled at bold expansion and durable infrastructure, you think like a strategist who secures both the frontier and the supply lines.",
    strengths: [
      "Executing ambitious, multi-stage strategies with iron logistical discipline",
      "Claiming sovereign independence and authority in rooms that doubt newcomers",
      "Building durable walls, standards, and trade networks that outlast individual victories",
      "Making decisive high-stakes moves under intense pressure",
    ],
    blindSpots: [
      "Treating vulnerability or slow emotional consensus as tactical weakness",
      "Setting an unrelenting pace that exhausts less battle-hardened collaborators",
      "Guarding independence so fiercely that genuine partnership feels risky",
    ],
    leadershipStyle:
      "Commanding, strategic, and architecturally bold. You expand territory while reinforcing infrastructure behind every advance.",
    decisionStyle:
      "Long-range strategic and uncompromising—securing leverage, protecting flanks, and moving decisively.",
    mythologicalStory:
      "Documented in the *Kano Chronicle* and Zazzau oral history, Sarauniya Amina (16th century) ruled the Hausa kingdom of Zazzau (modern-day Zaria, Kaduna State) for over three decades. Celebrated as an unmatched military strategist and sovereign who declined marriage to preserve undivided rule, she expanded Zazzau’s influence across major trans-Saharan and regional trade routes and ordered monumental earthen city walls—*Ganuwar Amina*—whose remnants still stand across northern Nigeria.",
    regionalVariations:
      "While historical chronicles debate precise reign dates (mid-15th vs. mid-16th century), both written manuscripts and oral praise poetry in Zaria and Kano affirm her extraordinary stature as a real historical ruler and national icon.",
    modernDistinction:
      "Queen Amina is explicitly categorized as a documented historical warrior queen and legend of Zazzau, not a religious figure.",
    sources: [
      {
        title: "The Kano Chronicle (in Sudanese Memoirs)",
        author: "H. R. Palmer (Trans.)",
        year: "1908 / 1928",
        note: "Primary northern Nigerian chronicle recording Amina’s 34-year campaigns and fortifications.",
      },
      {
        title: "Government in Zazzau 1800–1950",
        author: "M. G. Smith",
        year: "1960",
        note: "Oxford University Press institutional history of Zazzau.",
      },
    ],
  },

  // =========================================================================
  // D. EDO / BENIN ROYAL TRADITION
  // =========================================================================
  {
    id: "idia",
    slug: "idia",
    imagePath: "/illustrations/nigerian/idia.svg",
    code: "IDIA",
    name: "Iyoba Idia",
    nativeName: "Ìyọ̀ba Idia of Benin",
    alternativeNames: ["Queen Mother Idia", "Iyoba Idia", "Idia ne Iye Esigie"],
    mythologyId: "nigerian",
    subTradition: "edo",
    culturalOrigin: "Edo — Benin Kingdom (South-South Nigeria)",
    traditionLabel: "Benin Royal History & Cultural Icon",
    classification: "Historical Queen Mother & Royal Archetype",
    title: "The Sovereign Strategist of Art & Power",
    shortSummary:
      "You pair razor-sharp political intelligence with cultural patronage—winning decisive battles behind the scenes and reshaping institutions permanently.",
    domains: ["Political Strategy", "Diplomatic Intelligence", "Arts & Patronage", "Institutional Reform", "Protective Fierceness"],
    symbols: ["16th-century ivory pendant mask", "Coral-bead crown (okuku)", "Benin royal brasses"],
    accentColor: "#A83B35",
    emblemGlyph: "ID",
    traitWeights: {
      intellect: 88,
      leadership: 90,
      craftsmanship: 82,
      strategy: 98,
      ambition: 84,
      adaptability: 78,
      empathy: 72,
      courage: 86,
      independence: 82,
      justice: 74,
      diplomacy: 88,
      vision: 92,
    },
    distinctiveEssence:
      "You see power, diplomacy, and cultural memory as one unified craft. When existing rules threaten what you love, you do not merely survive them—you rewrite the institution itself.",
    strengths: [
      "Orchestrating complex long-game strategies with composure and discretion",
      "Reforming outdated conventions through undeniable results rather than empty protest",
      "Championing art, symbolism, and excellence as instruments of enduring legacy",
      "Combining fierce protective devotion with cool diplomatic mastery",
    ],
    blindSpots: [
      "Operating several steps ahead while forgetting to explain your full rationale to allies",
      "Holding intensely high expectations for loyalty and discretion",
      "Carrying quiet vigilance long after a contest has already been won",
    ],
    leadershipStyle:
      "Strategic, cultured, and deeply authoritative. You build lasting institutional power while elevating craft and diplomacy.",
    decisionStyle:
      "Multi-layered and farsighted—aligning tactical victory with enduring institutional and cultural legitimacy.",
    mythologicalStory:
      "A documented 16th-century political strategist, scholar, and war leader of the Benin Kingdom, Idia guided her son Oba Esigie through contested succession and decisive defense against the neighboring Igala kingdom. Before Idia, court custom required the Oba’s mother to be put to death upon her son’s coronation; Esigie permanently abolished that custom in her honor, creating the prestigious royal office of *Iyoba* (Queen Mother) with her own palace at Uselu. Her likeness—carved in 16th-century ivory pendant masks held today in global museums and immortalized as the emblem of FESTAC ’77—stands among the supreme masterpieces of Nigerian art.",
    regionalVariations:
      "Celebrated across Benin City and Edo heritage as *Idia ne Iye Esigie* ('Idia, mother of Esigie'), bridging historical court chronicle, diplomatic memory, and artistic mastery.",
    modernDistinction:
      "Iyoba Idia is explicitly categorized as a documented 16th-century historical Queen Mother and Edo cultural icon, not a deity.",
    sources: [
      {
        title: "Benin: Kings and Rituals — Court Arts from Nigeria",
        author: "Barbara Plankensteiner (Ed.)",
        year: "2007",
        note: "Snoeck / Weltmuseum Wien & Art Institute of Chicago exhibition monograph on Benin court history.",
      },
      {
        title: "Queen Mother Pendant Mask: Iyoba (Collection Catalog)",
        author: "The Metropolitan Museum of Art & The British Museum",
        year: "16th century",
        note: "Archival documentation of the iconic 16th-century Benin ivory masks of Iyoba Idia.",
      },
    ],
  },
];
