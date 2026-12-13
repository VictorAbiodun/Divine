import type { MythologicalFigure } from "@/lib/types";

export const KOREAN_FIGURES: MythologicalFigure[] = [
  {
    id: "dangun",
    slug: "dangun",
    imagePath: "/illustrations/world/dangun.svg",
    code: "DANGUN",
    name: "Dangun",
    nativeName: "단군왕검 (Dangun Wanggeom)",
    alternativeNames: ["Dangun Wanggeom", "Tangun"],
    mythologyId: "korean",
    culturalOrigin: "Korea (Gojoseon Founding Tradition)",
    traditionLabel: "Korean Foundational Chronicle (Samguk Yusa)",
    classification: "Korean Foundational Sovereign",
    title: "The Founder of Shared Good",
    shortSummary:
      "Unifying, grounded, and civic-minded—you bring disparate groups into one durable community built around human dignity and long-term stewardship.",
    domains: ["State Founding", "Hongik Ingan (Broadly Benefiting Humanity)", "Civic Unity", "Enduring Law"],
    symbols: ["Sacred sandalwood tree (Sindansu)", "Mount Baekdu", "Bronze mirror & bell"],
    accentColor: "#C49B4E",
    emblemGlyph: "DG",
    traitWeights: {
      intellect: 78,
      leadership: 96,
      craftsmanship: 62,
      strategy: 86,
      ambition: 82,
      adaptability: 72,
      empathy: 84,
      courage: 80,
      independence: 66,
      justice: 90,
      diplomacy: 90,
      vision: 94,
    },
    distinctiveEssence:
      "You bridge divided tribes rather than playing them off one another. Leadership for you means building institutions anchored in *Hongik Ingan*—broadly benefiting humanity.",
    strengths: [
      "Uniting diverse factions under a shared, dignified founding purpose",
      "Combining executive authority with genuine civic empathy",
      "Building institutions designed for centuries rather than quarters",
      "Mediating between tradition and progressive governance",
    ],
    blindSpots: [
      "Carrying an enormous sense of institutional obligation quietly",
      "Moving cautiously when rapid, polarizing disruption might be needed",
      "Putting collective harmony ahead of personal freedom",
    ],
    leadershipStyle:
      "Unifying, principled, and founder-minded—building shared legitimacy across communities.",
    decisionStyle:
      "Civic and generational—testing every policy against whether it uplifts the whole community.",
    mythologicalStory:
      "Recorded in the 13th-century *Samguk Yusa* by monk Ilyeon, Dangun Wanggeom—son of Hwanung and Ungnyeo—founded Gojoseon (traditionally dated 2333 BCE), uniting distinct ancient clans under the enduring Korean humanist ethos of *Hongik Ingan* ('to broadly benefit humankind').",
    regionalVariations:
      "Commemorated annually across Korea on Gaecheonjeol (National Foundation Day).",
    modernDistinction:
      "Presented from the *Samguk Yusa* strictly as a historical founding archetype of civic unity.",
    sources: [
      { title: "Samguk Yusa: Legends and History of the Three Kingdoms of Ancient Korea", author: "Ilyeon (Trans. Ha Tae-hung & Grafton K. Mintz)", year: "c. 1281 / 1972" },
      { title: "The Dangun Myth and Korean Cultural Identity", author: "National Folk Museum of Korea", year: "2018" },
    ],
  },
  {
    id: "hwanung",
    slug: "hwanung",
    imagePath: "/illustrations/world/hwanung.svg",
    code: "HWANUNG",
    name: "Hwanung",
    nativeName: "환웅",
    alternativeNames: ["Cheonwang Hwanung"],
    mythologyId: "korean",
    culturalOrigin: "Korea (Taebaek Founding Tradition)",
    traditionLabel: "Korean Foundational Chronicle",
    classification: "Korean Celestial & Shamanic Deity",
    title: "The Architect of Civic Order",
    shortSummary:
      "Idealistic yet relentlessly organized—you step down from comfortable heights to teach practical arts, law, agriculture, and medicine where they are needed most.",
    domains: ["Governance & Law", "Agriculture & Medicine", "Humanism", "Mentorship", "Order"],
    symbols: ["Three Heavenly Seals (Cheonbuin)", "Wind, Rain & Cloud ministers", "Sacred peak"],
    accentColor: "#5E8B7A",
    emblemGlyph: "HW",
    traitWeights: {
      intellect: 92,
      leadership: 88,
      craftsmanship: 76,
      strategy: 88,
      ambition: 74,
      adaptability: 74,
      empathy: 86,
      courage: 72,
      independence: 68,
      justice: 94,
      diplomacy: 86,
      vision: 96,
    },
    distinctiveEssence:
      "Abstract theory is never enough for you—you bring systems down to earth, organizing law, health, craft, and ethics into an ordered, humane society.",
    strengths: [
      "Translating lofty humanist ideals into concrete, workable systems",
      "Assembling specialized teams to tackle complex public challenges",
      "Fair, structured governance rooted in education and health",
      "Patient mentorship of people striving to transform themselves",
    ],
    blindSpots: [
      "Relying heavily on structured rules when spontaneous creativity is needed",
      "Expecting disciplined self-transformation from everyone at your own pace",
      "Over-organizing informal creative spaces",
    ],
    leadershipStyle:
      "Civic-architectural and mentoring—organizing practical institutions for human flourishing.",
    decisionStyle:
      "Systematic and humane—guided by law, competence, and social uplift.",
    mythologicalStory:
      "In the *Samguk Yusa*, Hwanung looked down from heaven with deep concern for the human world and descended to Mount Taebaek bearing the Three Heavenly Seals alongside ministers of wind, rain, and clouds—establishing governance over grain, life, medicine, law, and ethics.",
    regionalVariations:
      "Preserved across *Samguk Yusa* and *Jewang Ungi* as the civilizing bridge between heaven and earthly governance.",
    modernDistinction:
      "Used from classical Korean historical texts strictly as an archetype of civic architecture and mentorship.",
    sources: [
      { title: "Samguk Yusa", author: "Ilyeon", year: "c. 1281" },
      { title: "Korean Mythology and Folklore", author: "James Huntley Grayson", year: "2001" },
    ],
  },
  {
    id: "jacheongbi",
    slug: "jacheongbi",
    imagePath: "/illustrations/world/jacheongbi.svg",
    code: "JACHEONGBI",
    name: "Jacheongbi",
    nativeName: "자청비",
    alternativeNames: ["Segyeong-sin (Goddess of Agriculture)"],
    mythologyId: "korean",
    culturalOrigin: "Korea — Jeju Island (Segyeong Bonpuri)",
    traditionLabel: "Jeju Shamanic Oral Epic",
    classification: "Korean Mythic Heroine",
    title: "The Audacious Harvester",
    shortSummary:
      "Spirited, clever, and fiercely self-determining—you outmaneuver gatekeepers, pass impossible trials on your own merit, and bring back lasting abundance for your people.",
    domains: ["Agency & Wit", "Agriculture & Seeds", "Strategic Boldness", "Resilience", "Self-Authorship"],
    symbols: ["Five sacred grain seeds", "Scholar’s robe", "Jeju volcanic soil", "Spring harvest"],
    accentColor: "#B57842",
    emblemGlyph: "JC",
    traitWeights: {
      intellect: 86,
      leadership: 80,
      craftsmanship: 78,
      strategy: 92,
      ambition: 90,
      adaptability: 96,
      empathy: 74,
      courage: 94,
      independence: 96,
      justice: 80,
      diplomacy: 82,
      vision: 82,
    },
    distinctiveEssence:
      "When doors are shut because of who you are, you step through in disguise, outperform the critics, negotiate your own terms, and return with the seeds that feed everyone.",
    strengths: [
      "Extraordinary resourcefulness, nerve, and wit in unfair contests",
      "Refusing passive roles—actively authoring your own destiny",
      "Combining sharp strategic negotiation with practical nourishment for others",
      "Unstoppable perseverance across daunting setbacks",
    ],
    blindSpots: [
      "Pushing through obstacles solo instead of inviting allies earlier",
      "Growing impatient with timid or conventional gatekeepers",
      "Taking intense personal risks to prove your autonomy",
    ],
    leadershipStyle:
      "Bold, enterprising, and deeply resourceful—winning space through merit and grit.",
    decisionStyle:
      "Agile, fearless, and pragmatic—finding clever pathways straight to real results.",
    mythologicalStory:
      "Heroine of Jeju Island’s celebrated oral epic *Segyeong Bonpuri*, Jacheongbi disguises herself as a scholar to pursue education, outwits treacherous rivals, quells a rebellion through tactical brilliance, and wins the five sacred grain seeds for humanity—earning sovereignty as Jeju’s goddess of agriculture.",
    regionalVariations:
      "Uniquely preserved in Jeju Island’s indigenous oral shamanic epics (*bonpuri*), highlighting strong female agency distinct from mainland court chronicles.",
    modernDistinction:
      "Drawn from Jeju Island oral folklore strictly as a cultural archetype of bold agency and ingenuity.",
    sources: [
      { title: "Myths of Jeju Island (Segyeong Bonpuri)", author: "Hyun Yong-joon / National Folk Museum of Korea", year: "2005" },
      { title: "Shamans, Housewives, and Other Restless Spirits", author: "Laurel Kendall", year: "1985" },
    ],
  },
  {
    id: "yongwang",
    slug: "yongwang",
    imagePath: "/illustrations/world/yongwang.svg",
    code: "YONGWANG",
    name: "Yongwang",
    nativeName: "용왕 (Dragon King)",
    alternativeNames: ["Yongwang-nim", "Sovereign of the Sea"],
    mythologyId: "korean",
    culturalOrigin: "Korea (Coastal & Maritime Folk Tradition)",
    traditionLabel: "Korean Maritime & Musok Tradition",
    classification: "Korean Celestial & Shamanic Deity",
    title: "The Sovereign of Deep Waters",
    shortSummary:
      "Deep, dignified, and commanding—you hold vast quiet reserves beneath a serene exterior, safeguarding travelers and rewarding honest stewardship.",
    domains: ["Maritime Sovereignty", "Weather & Rain", "Hidden Depth", "Stewardship", "Abundance"],
    symbols: ["Celadon dragon crest", "Tidal wave scroll", "Crystal palace", "Coastal lantern"],
    accentColor: "#3F6D78",
    emblemGlyph: "YW",
    traitWeights: {
      intellect: 78,
      leadership: 90,
      craftsmanship: 62,
      strategy: 82,
      ambition: 76,
      adaptability: 78,
      empathy: 72,
      courage: 82,
      independence: 78,
      justice: 82,
      diplomacy: 74,
      vision: 86,
    },
    distinctiveEssence:
      "Like deep ocean currents, your influence moves below the noise. Generous to respectful stewards yet formidable when tested, you guard vast emotional and material depth.",
    strengths: [
      "Commanding calm and gravitas across unpredictable conditions",
      "Deep generosity and protective care for communities relying on your domain",
      "Strategic patience—understanding tides, cycles, and timing",
      "Maintaining sovereign dignity under pressure",
    ],
    blindSpots: [
      "Remaining hard to read until strong currents suddenly surface",
      "Expecting formal respect before opening your deepest trust",
      "Holding onto slights quietly beneath a calm facade",
    ],
    leadershipStyle:
      "Sovereign, composed, and protective—governing vast scopes with calm authority.",
    decisionStyle:
      "Cyclical and measured—reading long tides before releasing full force.",
    mythologicalStory:
      "Honored across Korea’s fishing villages and islands through coastal *Yongwang-gut* rituals and classic folktales such as *The Tale of Sim Cheong* and *Sugungga* (Song of the Underwater Palace), Yongwang presides over ocean depths, rain, and safe maritime passage.",
    regionalVariations:
      "Localized deeply into Korean coastal village ritual and pansori musical storytelling, distinct from its continental origins.",
    modernDistinction:
      "Presented from Korean folklore strictly as a cultural archetype of calm depth and sovereign stewardship.",
    sources: [
      { title: "Encyclopedia of Korean Folk Culture", author: "National Folk Museum of Korea", year: "2014" },
      { title: "Myths and Legends from Korea", author: "James Huntley Grayson", year: "2001" },
    ],
  },
  {
    id: "princess-bari",
    slug: "princess-bari",
    imagePath: "/illustrations/world/princess-bari.svg",
    code: "BARI",
    name: "Princess Bari",
    nativeName: "바리공주 (Baridegi)",
    alternativeNames: ["Baridegi", "Bari Gongju"],
    mythologyId: "korean",
    culturalOrigin: "Korea (Pan-Korean Oral Epic Tradition)",
    traditionLabel: "Korean Shamanic Oral Epic",
    classification: "Korean Mythic Heroine",
    title: "The Healer Beyond Borders",
    shortSummary:
      "Quietly indomitable and extraordinarily compassionate—you cross daunting thresholds to heal wounds even when you owe nothing to those who overlooked you.",
    domains: ["Compassion", "Healing & Resilience", "Crossing Thresholds", "Quiet Courage", "Devotion"],
    symbols: ["Elixir of life", "Willow branch", "Traveler’s lantern", "Lotus blossom"],
    accentColor: "#789282",
    emblemGlyph: "PB",
    traitWeights: {
      intellect: 72,
      leadership: 64,
      craftsmanship: 66,
      strategy: 66,
      ambition: 50,
      adaptability: 84,
      empathy: 99,
      courage: 92,
      independence: 76,
      justice: 82,
      diplomacy: 84,
      vision: 80,
    },
    distinctiveEssence:
      "Rejection never turned you bitter—it forged quiet steel. You endure journeys others refuse to attempt, bringing back genuine healing and guiding people peacefully through hard passages.",
    strengths: [
      "Unmatched empathy paired with astonishing personal endurance",
      "Walking calmly into hard emotional or practical terrain others flee",
      "Healing broken relationships through grace without losing inner dignity",
      "Quiet, selfless bravery that earns universal reverence",
    ],
    blindSpots: [
      "Extending endless grace to people who rarely reciprocate equally",
      "Carrying exhausting journeys alone without asking for fair burden-sharing",
      "Subordinating personal ambition to others’ urgent needs",
    ],
    leadershipStyle:
      "Compassionate, resilient, and restorative—guiding people gently across daunting transitions.",
    decisionStyle:
      "Heart-centered and courageous—choosing healing and mercy over resentment.",
    mythologicalStory:
      "In one of Korea’s most cherished oral epics (*Barigongju*), abandoned as a seventh daughter yet raised with kindness, Princess Bari volunteers when every favored sibling refuses—journeying to the Western Heaven to endure years of hardship and bring back life-restoring medicine.",
    regionalVariations:
      "Recited in regional musical variations across Seoul, Hamgyong, and Jeolla provinces.",
    modernDistinction:
      "Drawn from Korean oral literature strictly as a cultural archetype of compassionate endurance and healing.",
    sources: [
      { title: "Princess Bari and Korean Oral Narrative", author: "National Folk Museum of Korea / Boudewijn Walraven", year: "1994" },
      { title: "Encyclopedia of Korean Folk Literature", author: "National Folk Museum of Korea", year: "2014" },
    ],
  },
];
