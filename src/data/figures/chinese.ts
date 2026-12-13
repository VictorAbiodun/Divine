import type { MythologicalFigure } from "@/lib/types";

export const CHINESE_FIGURES: MythologicalFigure[] = [
  {
    id: "wenchang-wang",
    slug: "wenchang-wang",
    imagePath: "/illustrations/world/wenchang-wang.svg",
    code: "WENCHANG",
    name: "Wenchang Wang",
    nativeName: "文昌王 (Wénchāng Dìjūn)",
    alternativeNames: ["Wenchang Dijun", "Lord of Culture & Literature", "Zhang Yazi"],
    mythologyId: "chinese",
    culturalOrigin: "China (Sichuan & Imperial Literati Tradition)",
    traditionLabel: "Chinese Literary & Scholarly Tradition",
    classification: "Chinese Deity & Cultural Archetype",
    title: "The Steward of Letters",
    shortSummary:
      "Disciplined, articulate, and deeply invested in merit—you sharpen thought through rigorous study and judge leadership by clarity of mind and moral conduct.",
    domains: ["Literature & Scholarship", "Merit & Examination", "Civic Ethics", "Eloquence"],
    symbols: ["Calligraphy brush", "Scholar’s scroll", "Ruyi scepter", "Six-star Wenchang asterism"],
    accentColor: "#B38A4C",
    emblemGlyph: "WC",
    traitWeights: {
      intellect: 99,
      leadership: 66,
      craftsmanship: 82,
      strategy: 82,
      ambition: 76,
      adaptability: 60,
      empathy: 66,
      courage: 56,
      independence: 64,
      justice: 86,
      diplomacy: 86,
      vision: 88,
    },
    distinctiveEssence:
      "You believe ideas deserve careful polish and merit deserves honest measurement. Your influence grows quietly through writing, study, and principled counsel.",
    strengths: [
      "Mastery of rigorous study, lucid prose, and structured argument",
      "Upholding meritocracy and ethical accountability in intellectual work",
      "Patient dedication to refining your craft over years",
      "Communicating complex principles with refined diplomatic poise",
    ],
    blindSpots: [
      "Measuring worth too closely by credentials or formal accuracy",
      "Hesitating in raw, unstructured contests that ignore formal rules",
      "Over-polishing ideas instead of sharing rough drafts earlier",
    ],
    leadershipStyle:
      "Scholarly, principled, and merit-based—elevating institutions through standards and clarity.",
    decisionStyle:
      "Studied and ethical—relying on precedent, precision, and thoughtful synthesis.",
    mythologicalStory:
      "Venerated across late imperial China—particularly by candidates preparing for the civil service examinations (*keju*)—Wenchang Wang evolved from the Sichuan hero Zhang Yazi into the patron sovereign of literature, scholarship, and moral cultivation (*Yinzhiwen*).",
    regionalVariations:
      "Rooted in Zitong County, Sichuan, and honored across China and Taiwan in Wenchang pavilions.",
    modernDistinction:
      "Presented from historical Chinese religious studies strictly as an archetype of scholarly excellence and civic merit.",
    sources: [
      { title: "A God’s Own Tale: The Book of Transformations of Wenchang", author: "Terry F. Kleeman", year: "1994" },
      { title: "Handbook of Chinese Mythology", author: "Lihui Yang & Deming An", year: "2005" },
    ],
  },
  {
    id: "lu-ban",
    slug: "lu-ban",
    imagePath: "/illustrations/world/lu-ban.svg",
    code: "LUBAN",
    name: "Lu Ban",
    nativeName: "魯班 (Gongshu Ban)",
    alternativeNames: ["Gongshu Ban", "Master Lu Ban"],
    mythologyId: "chinese",
    culturalOrigin: "Ancient China (State of Lu, Spring & Autumn Period)",
    traditionLabel: "Chinese Craft & Guild Tradition",
    classification: "Chinese Culture Hero & Sovereign",
    title: "The Master Joiner & Inventor",
    shortSummary:
      "Observant, inventive, and endlessly practical—you draw inspiration straight from nature’s mechanics to engineer elegant tools and lasting structures.",
    domains: ["Carpentry & Architecture", "Mechanical Invention", "Precision Tools", "Applied Ingenuity"],
    symbols: ["Lu Ban ruler", "Mortise-and-tenon joint", "Saw & ink-line", "Architectural lock"],
    accentColor: "#B87A42",
    emblemGlyph: "LB",
    traitWeights: {
      intellect: 88,
      leadership: 58,
      craftsmanship: 99,
      strategy: 78,
      ambition: 72,
      adaptability: 84,
      empathy: 60,
      courage: 62,
      independence: 78,
      justice: 72,
      diplomacy: 56,
      vision: 82,
    },
    distinctiveEssence:
      "You look at an everyday annoyance—like jagged grass cutting a palm—and invent the saw. You respect real constraints, clean joinery, and inventions that serve people for centuries.",
    strengths: [
      "Translating sharp everyday observation into ingenious practical tools",
      "Exacting technical craftsmanship and structural elegance",
      "Quiet pride in reliable, durable engineering over superficial flair",
      "Solving physical and procedural bottlenecks cleanly",
    ],
    blindSpots: [
      "Focusing so intently on engineering elegance that politics blindsides your work",
      "Impatience with imprecise thinkers who skip foundational mechanics",
      "Working intensely solo when shared tooling would scale faster",
    ],
    leadershipStyle:
      "Guild-master and pragmatic—mentoring real mastery through standards and inventive prototypes.",
    decisionStyle:
      "Empirical and material—testing whether something actually holds weight before scaling it.",
    mythologicalStory:
      "Originally a real 5th-century BCE master carpenter and engineer of the State of Lu (Gongshu Ban), Lu Ban became honored across Chinese architectural guilds as the legendary patron of builders, credited in tradition with inventing precision measuring tools, stone mills, and interlocking wooden puzzles.",
    regionalVariations:
      "Honored in Lu Ban Temples across Shandong, Hong Kong, and Southeast Asian Chinese building guilds.",
    modernDistinction:
      "Explicitly distinguished as a historical master craftsman elevated in folklore and guild tradition.",
    sources: [
      { title: "Craft Regulations and the Lu Ban Jing", author: "Klaas Ruitenbeek", year: "1993" },
      { title: "Science and Civilisation in China", author: "Joseph Needham", year: "1965" },
    ],
  },
  {
    id: "fuxi",
    slug: "fuxi",
    imagePath: "/illustrations/world/fuxi.svg",
    code: "FUXI",
    name: "Fuxi",
    nativeName: "伏羲",
    alternativeNames: ["Paoxi", "Taihao"],
    mythologyId: "chinese",
    culturalOrigin: "Ancient China (Yellow River & Chu Traditions)",
    traditionLabel: "Chinese Primordial Sovereign Tradition",
    classification: "Chinese Culture Hero & Sovereign",
    title: "The Framer of Patterns",
    shortSummary:
      "Foundational, pattern-literate, and civilizational in scope—you observe the grammar of nature and distill it into frameworks others build upon for generations.",
    domains: ["Foundational Systems", "Eight Trigrams (Bagua)", "Observation of Nature", "Invention of Order"],
    symbols: ["Bagua trigrams", "Carpenter’s square", "Silk-string guqin", "Woven fishing net"],
    accentColor: "#6B8B77",
    emblemGlyph: "FX",
    traitWeights: {
      intellect: 96,
      leadership: 82,
      craftsmanship: 84,
      strategy: 90,
      ambition: 64,
      adaptability: 74,
      empathy: 72,
      courage: 66,
      independence: 72,
      justice: 78,
      diplomacy: 74,
      vision: 99,
    },
    distinctiveEssence:
      "You see underlying order where everyone else sees raw wilderness. By codifying clear frameworks, you lift whole groups from guesswork into shared capability.",
    strengths: [
      "Spotting deep structural patterns across nature, data, and human behavior",
      "Designing foundational systems and frameworks that scale across generations",
      "Balancing philosophical depth with practical civilizing invention",
      "Quiet, dignified authority rooted in foresight",
    ],
    blindSpots: [
      "Spending more energy designing ideal architectures than handling messy daily friction",
      "Assuming others automatically grasp abstract systemic elegance",
      "Moving slowly while confirming first principles",
    ],
    leadershipStyle:
      "Foundational and architectural—creating enduring frameworks that empower generations.",
    decisionStyle:
      "First-principles and cosmological—aligning choices with deep structural realities.",
    mythologicalStory:
      "Honored alongside Nüwa in the *Yijing* (Book of Changes), *Shanhaijing*, and Han stone reliefs as one of the primordial Three Sovereigns, Fuxi observed heaven and earth to devise the Eight Trigrams (*Bagua*), woven nets, music, and ordered institutions.",
    regionalVariations:
      "Commemorated at historic shrines in Tianshui (Gansu) and Huaiyang (Henan).",
    modernDistinction:
      "Drawn from classical Chinese texts purely as a cultural archetype of first-principles pattern design.",
    sources: [
      { title: "Handbook of Chinese Mythology", author: "Lihui Yang & Deming An", year: "2005" },
      { title: "Chinese Mythology: An Introduction", author: "Anne Birrell", year: "1993" },
    ],
  },
  {
    id: "sun-wukong",
    slug: "sun-wukong",
    imagePath: "/illustrations/world/sun-wukong.svg",
    code: "WUKONG",
    name: "Sun Wukong",
    nativeName: "孫悟空",
    alternativeNames: ["The Monkey King", "Qitian Dasheng (Great Sage, Equal of Heaven)"],
    mythologyId: "chinese",
    culturalOrigin: "China (Ming Literary & Folk Tradition)",
    traditionLabel: "Chinese Literary & Folk Epic",
    classification: "Chinese Literary & Mythic Hero",
    title: "The Irrepressible Challenger",
    shortSummary:
      "Audacious, brilliantly inventive, and allergic to hollow hierarchy—you refuse to stay in small lanes, learning fast and turning rebellion into fierce loyalty.",
    domains: ["Audacity & Wit", "72 Transformations (Adaptability)", "Defiance of Stagnant Rank", "Fierce Protection"],
    symbols: ["Ruyi Jingu Bang (iron staff)", "Cloud-somersault", "Golden headband of discipline"],
    accentColor: "#C85A34",
    emblemGlyph: "WK",
    traitWeights: {
      intellect: 86,
      leadership: 70,
      craftsmanship: 62,
      strategy: 86,
      ambition: 94,
      adaptability: 99,
      empathy: 58,
      courage: 98,
      independence: 99,
      justice: 72,
      diplomacy: 54,
      vision: 70,
    },
    distinctiveEssence:
      "Nobody can patronize you into quiet compliance. You test every ceiling with dazzling skill and humor—and once you commit to a worthy quest, you guard your companions relentlessly.",
    strengths: [
      "Lightning-fast learning, improvisation, and fearless experimentation",
      "Challenging pompous, ineffective authority without blinking",
      "Unstoppable energy and ingenuity against seemingly impossible odds",
      "Fierce protective loyalty once your respect is genuinely earned",
    ],
    blindSpots: [
      "Letting pride or impatience provoke unnecessary battles with allies",
      "Chafing against structure even when discipline would sharpen your gifts",
      "Acting first at full velocity before checking collateral ripples",
    ],
    leadershipStyle:
      "Disruptive, spirited, and trailblazing—breaking impossible barriers by sheer nerve and wit.",
    decisionStyle:
      "Bold, agile, and unconventional—relying on quick wits and fearless initiative.",
    mythologicalStory:
      "Immortalized in Wu Cheng’en’s 16th-century masterpiece *Journey to the West*, Sun Wukong rises from stone-born outsider to challenge the celestial bureaucracy, before channeling his immense wit and discipline into protecting Tang Sanzang across eighty-one trials.",
    regionalVariations:
      "Beloved across Chinese opera, puppetry, and popular folklore as the quintessential symbol of resilience and disciplined mastery.",
    modernDistinction:
      "Explicitly identified as a classic Chinese literary and folk mythic hero rather than an ancient state deity.",
    sources: [
      { title: "The Journey to the West (4 Vols.)", author: "Wu Cheng’en (Trans. Anthony C. Yu)", year: "1592 / 2012" },
      { title: "Handbook of Chinese Mythology", author: "Lihui Yang & Deming An", year: "2005" },
    ],
  },
  {
    id: "nezha",
    slug: "nezha",
    imagePath: "/illustrations/world/nezha.svg",
    code: "NEZHA",
    name: "Nezha",
    nativeName: "哪吒",
    alternativeNames: ["Third Lotus Prince (San Taizi)"],
    mythologyId: "chinese",
    culturalOrigin: "China (Ming Literature & Folk Tradition)",
    traditionLabel: "Chinese Mythic & Folk Hero Tradition",
    classification: "Chinese Literary & Mythic Hero",
    title: "The Unyielding Flame",
    shortSummary:
      "Intense, principled, and radically self-authored—you refuse inherited injustice, remake yourself through sheer will, and confront bullies without flinching.",
    domains: ["Fierce Autonomy", "Rebirth & Reinvention", "Youthful Valor", "Defiance of Tyranny"],
    symbols: ["Wind-Fire Wheels", "Lotus rebirth", "Fire-tipped spear", "Cosmic bronze ring"],
    accentColor: "#B3392E",
    emblemGlyph: "NZ",
    traitWeights: {
      intellect: 64,
      leadership: 72,
      craftsmanship: 52,
      strategy: 68,
      ambition: 88,
      adaptability: 84,
      empathy: 58,
      courage: 99,
      independence: 98,
      justice: 90,
      diplomacy: 34,
      vision: 68,
    },
    distinctiveEssence:
      "You refuse to let unfair expectations define your ceiling. Even when forced to start completely over, you rebuild yourself cleaner, stronger, and fiercely accountable to your own conscience.",
    strengths: [
      "Unflinching nerve against powerful bullies and corrupt authority",
      "Extraordinary capacity for total personal reinvention after crisis",
      "Direct, incandescent honesty and swift decisive action",
      "Protecting ordinary people who lack political leverage",
    ],
    blindSpots: [
      "Escalating confrontations before exploring diplomatic exits",
      "Struggling with authority figures even when their advice is sound",
      "Carrying fierce inner intensity that burns hot under injustice",
    ],
    leadershipStyle:
      "Fearless, catalytic, and anti-conformist—driving rapid action when moral lines are crossed.",
    decisionStyle:
      "Swift, conviction-led, and self-authored—answering conscience over convention.",
    mythologicalStory:
      "Celebrated in *Investiture of the Gods* (*Fengshen Yanyi*) and *Journey to the West*, Nezha confronts oppressive sea powers to defend coastal people, surrenders his own mortal form rather than let his family suffer retaliation, and is reborn anew from lotus petals.",
    regionalVariations:
      "Widely honored in southern China, Fujian, and Taiwan as a spirited guardian deity (*San Taizi*).",
    modernDistinction:
      "Presented from Ming literary and regional folk tradition purely as an archetype of fierce reinvention and courage.",
    sources: [
      { title: "Creation of the Gods (Fengshen Yanyi)", author: "Xu Zhonglin / Lu Xixing (Trans. Gu Zhizhong)", year: "c. 16th century" },
      { title: "The Chinese Gods", author: "Keith Stevens", year: "1997" },
    ],
  },
  {
    id: "guan-yu",
    slug: "guan-yu",
    imagePath: "/illustrations/world/guan-yu.svg",
    code: "GUANYU",
    name: "Guan Yu",
    nativeName: "關羽 (Guan Gong)",
    alternativeNames: ["Guan Gong", "Guan Di", "Lord of Magnificent Beard"],
    mythologyId: "chinese",
    culturalOrigin: "China (Late Han Dynasty History & Folk Veneration)",
    traditionLabel: "Chinese Historical-Deified Tradition",
    classification: "Chinese Deity & Cultural Archetype",
    title: "The Pillar of Righteous Loyalty",
    shortSummary:
      "Rock-solid, honorable, and unbuyable—once you give your word, neither wealth nor intimidation can bend your loyalty or moral code.",
    domains: ["Righteousness (Yi)", "Sworn Loyalty", "Courage", "Honest Commerce", "Steadfastness"],
    symbols: ["Green Dragon Crescent Blade", "Spring & Autumn Annals scroll", "Red-faced composure"],
    accentColor: "#9E332B",
    emblemGlyph: "GY",
    traitWeights: {
      intellect: 72,
      leadership: 90,
      craftsmanship: 54,
      strategy: 78,
      ambition: 72,
      adaptability: 52,
      empathy: 70,
      courage: 98,
      independence: 72,
      justice: 99,
      diplomacy: 62,
      vision: 72,
    },
    distinctiveEssence:
      "Your currency is trust (*yì*). You study history quietly, keep your oaths transparently, and command respect from friends and rivals alike because everyone knows you cannot be bought.",
    strengths: [
      "Unshakeable fidelity to allies, oaths, and ethical standards",
      "Calm gravitas under intense danger or temptation",
      "Balancing martial discipline with lifelong reading and self-cultivation",
      "Building high-trust partnerships and honest trade",
    ],
    blindSpots: [
      "Pride in personal honor that can make tactical retreat or compromise difficult",
      "Underestimating sly opponents who do not share your code of fairness",
      "Holding uncompromising standards that intimidate more flexible peers",
    ],
    leadershipStyle:
      "Honorable, steady, and formidable—earning unbreakable allegiance through integrity.",
    decisionStyle:
      "Principled and oath-bound; you ask first whether an action upholds honor and loyalty.",
    mythologicalStory:
      "A real historical general of the late Eastern Han Dynasty (d. 220 CE) whose fidelity to Liu Bei was immortalized in *Romance of the Three Kingdoms*, Guan Yu was revered across subsequent centuries as *Guan Di*—patron of righteousness, honest merchants, and sworn trust.",
    regionalVariations:
      "Venerated across China, Hong Kong, Taiwan, and global Chinese communities as a rare figure honored across Confucian, Daoist, and Buddhist temples.",
    modernDistinction:
      "Explicitly noted as a historical figure subsequently elevated in cultural and religious tradition.",
    sources: [
      { title: "Records of the Three Kingdoms (Sanguozhi)", author: "Chen Shou", year: "3rd century CE" },
      { title: "Romance of the Three Kingdoms", author: "Luo Guanzhong (Trans. Moss Roberts)", year: "14th century / 1991" },
    ],
  },
  {
    id: "nuwa",
    slug: "nuwa",
    imagePath: "/illustrations/world/nuwa.svg",
    code: "NUWA",
    name: "Nüwa",
    nativeName: "女媧",
    alternativeNames: ["Nügua", "Empress Wa"],
    mythologyId: "chinese",
    culturalOrigin: "Ancient China (Huainanzi & Shanhaijing)",
    traditionLabel: "Chinese Primordial Creation Tradition",
    classification: "Chinese Culture Hero & Sovereign",
    title: "The Mender of Heavens",
    shortSummary:
      "Deeply compassionate yet extraordinarily capable in crisis—when foundations fracture, you gather the right elements patiently and repair the sky itself.",
    domains: ["Creation", "Restorative Stewardship", "Repairing Crises", "Human Compassion", "Harmony"],
    symbols: ["Five-colored stones", "Compass of measure", "Reed flute (sheng)"],
    accentColor: "#6F8F7A",
    emblemGlyph: "NW",
    traitWeights: {
      intellect: 78,
      leadership: 80,
      craftsmanship: 92,
      strategy: 76,
      ambition: 54,
      adaptability: 80,
      empathy: 98,
      courage: 84,
      independence: 68,
      justice: 82,
      diplomacy: 84,
      vision: 86,
    },
    distinctiveEssence:
      "You combine creator’s hands with rescuer’s calm. When catastrophe hits and everyone else despairs, you smelt the five-colored stones and restore stability quietly.",
    strengths: [
      "Hands-on craftsmanship paired with profound humanitarian empathy",
      "Remaining calm, methodical, and inventive during systemic emergencies",
      "Creating inclusive structures where people can flourish safely",
      "Taking quiet responsibility for repairing broken foundations",
    ],
    blindSpots: [
      "Stepping in automatically to patch crises other people caused",
      "Under-celebrating your own vital behind-the-scenes repair work",
      "Prioritizing communal repair over personal rest",
    ],
    leadershipStyle:
      "Restorative, skilled, and deeply caring—mending fragile structures with quiet mastery.",
    decisionStyle:
      "Humane and practical—fixing what sustains life first.",
    mythologicalStory:
      "In the *Huainanzi* and classical Chinese lore, Nüwa shaped humanity from yellow clay and—when cosmic pillars collapsed, tearing the sky open—smelted five-colored stones to patch the heavens and restore peace to the earth.",
    regionalVariations:
      "Paired across Han stone art with Fuxi—Fuxi holding the carpenter’s square and Nüwa holding the compass.",
    modernDistinction:
      "Drawn from classical Chinese texts strictly as an archetype of compassionate craftsmanship and crisis repair.",
    sources: [
      { title: "The Huainanzi", author: "Trans. John S. Major et al.", year: "139 BCE / 2010" },
      { title: "Handbook of Chinese Mythology", author: "Lihui Yang & Deming An", year: "2005" },
    ],
  },
];
