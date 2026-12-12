import type {
  MythologyCategoryMeta,
  MythologyId,
  NigerianTraditionId,
  NigerianTraditionMeta,
  TestCategoryId,
} from "@/lib/types";

export const MYTHOLOGIES: MythologyCategoryMeta[] = [
  {
    id: "nigerian",
    name: "Nigerian Mythology",
    shortName: "Nigerian",
    subtitle: "Yoruba, Igbo, Hausa & Edo Traditions",
    region: "West Africa — Nigeria",
    description:
      "Our flagship personality reading draws across distinct Nigerian cultural worlds—Yoruba Orisha traditions, Igbo cosmology and personal archetypes, Hausa royal chronicles and oral folklore, and Benin court history—without blending them into a single religion.",
    accentHex: "#C69C4E",
    secondaryHex: "#A24A2E",
    motifKey: "nigerian",
    heroImage: "/images/hero/nigerian-pantheon-hero.jpg",
    featured: true,
    questionCount: 20,
    culturalNote:
      "Each figure is grounded in its own ethnic, historical, and linguistic lineage—distinguishing deities, Orishas, Alusi spirits, historical queens, legendary founders, and folkloric figures.",
  },
  {
    id: "greek",
    name: "Greek Mythology",
    shortName: "Greek",
    subtitle: "Olympian & Chthonic Traditions",
    region: "Ancient Mediterranean",
    description:
      "From Athena’s disciplined craft and Apollo’s luminous measure to Hermes’ threshold agility and Hades’ uncompromising sovereignty—twelve Hellenic archetypes shaped by tragedy, civic order, and human ambition.",
    accentHex: "#C7A15A",
    secondaryHex: "#4E6E7E",
    motifKey: "greek",
    featured: false,
    questionCount: 12,
    culturalNote:
      "Rooted in Hesiod’s Theogony, the Homeric Epics, and classical Attic tragedy, distinguishing civic cults from poetic narrative.",
  },
  {
    id: "egyptian",
    name: "Egyptian Mythology",
    shortName: "Egyptian",
    subtitle: "Netjeru of the Nile & Ma’at",
    region: "Ancient Kemet — Nile Valley",
    description:
      "Anchored in the principle of Ma’at—cosmic balance, truth, and rightful order—explore ten Netjeru spanning Thoth’s archival intellect, Isis’s restorative ingenuity, Sekhmet’s fierce resolve, and Ptah’s architectural creation.",
    accentHex: "#D4A847",
    secondaryHex: "#2C5E7A",
    motifKey: "egyptian",
    featured: false,
    questionCount: 12,
    culturalNote:
      "Informed by the Pyramid Texts, Coffin Texts, and Book of the Dead across Old, Middle, and New Kingdom traditions.",
  },
  {
    id: "norse",
    name: "Norse Mythology",
    shortName: "Norse",
    subtitle: "Æsir, Vanir & the Nine Realms",
    region: "Scandinavia & North Atlantic",
    description:
      "Forged in a cosmos aware of its own finite horizon: Odin’s relentless hunger for insight, Tyr’s oath-bound sacrifice, Freyja’s sovereign independence, Loki’s disruptive wit, and Heimdall’s unblinking watch.",
    accentHex: "#B58E58",
    secondaryHex: "#627A8A",
    motifKey: "norse",
    featured: false,
    questionCount: 12,
    culturalNote:
      "Drawn from the Poetic Edda and Snorri Sturluson’s Prose Edda, distinguishing Æsir, Vanir, and Jötunn lineages.",
  },
  {
    id: "hindu",
    name: "Hindu Mythology",
    shortName: "Hindu",
    subtitle: "Vedic, Epic & Puranic Archetypes",
    region: "Indian Subcontinent",
    description:
      "A vast philosophical tapestry of creation, preservation, wisdom, craft, and dharma—spanning Saraswati’s luminous scholarship, Vishwakarma’s sacred architecture, Krishna’s strategic clarity, Durga’s protective strength, and Ganesha’s threshold wisdom.",
    accentHex: "#D4A143",
    secondaryHex: "#B54A28",
    motifKey: "hindu",
    featured: false,
    questionCount: 12,
    culturalNote:
      "Informed by Vedic hymns, the Mahabharata, Ramayana, and Puranic literature; presented respectfully as philosophical and cultural archetypes.",
  },
  {
    id: "chinese",
    name: "Chinese Mythology",
    shortName: "Chinese",
    subtitle: "Culture Heroes, Sages & Immortals",
    region: "East Asia — China",
    description:
      "Where cosmic invention meets civic virtue and spirited rebellion: Fuxi’s foundational order, Lu Ban’s master engineering, Wenchang Wang’s scholarly discipline, Guan Yu’s steadfast oath, and Sun Wukong’s irrepressible audacity.",
    accentHex: "#C99A49",
    secondaryHex: "#9E312B",
    motifKey: "chinese",
    featured: false,
    questionCount: 12,
    culturalNote:
      "Spans classical texts including the Shanhaijing, Yijing, Romance of the Three Kingdoms, and Journey to the West, distinguishing historical-deified figures from mythic sovereigns.",
  },
  {
    id: "korean",
    name: "Korean Mythology",
    shortName: "Korean",
    subtitle: "Foundational Chronicles & Shamanic Epics",
    region: "Korean Peninsula & Jeju",
    description:
      "From Hwanung and Dangun’s founding humanist ideal of Hongik Ingan to Jeju Island’s formidable agricultural heroine Jacheongbi, Princess Bari’s devoted resilience, and Yongwang’s maritime sovereignty.",
    accentHex: "#C49B4E",
    secondaryHex: "#4F7D6E",
    motifKey: "korean",
    featured: false,
    questionCount: 12,
    culturalNote:
      "Draws from the 13th-century Samguk Yusa alongside Jeju Island’s oral shamanic bonpuri epics.",
  },
  {
    id: "japanese",
    name: "Japanese Mythology",
    shortName: "Japanese",
    subtitle: "Kami of the Kojiki & Folk Tradition",
    region: "Japanese Archipelago",
    description:
      "Illuminating the interplay of radiance, storm, craft, and harvest: Amaterasu’s unifying clarity, Susanoo’s untamed valor, Tsukuyomi’s reflective measure, Inari’s industrious abundance, and Raijin’s elemental force.",
    accentHex: "#C5974D",
    secondaryHex: "#A6382E",
    motifKey: "japanese",
    featured: false,
    questionCount: 12,
    culturalNote:
      "Grounded in the Kojiki (712 CE), Nihon Shoki (720 CE), and regional Shinto kami traditions.",
  },
];

export const NIGERIAN_TRADITIONS: NigerianTraditionMeta[] = [
  {
    id: "yoruba",
    name: "Yoruba Traditions",
    region: "Southwestern Nigeria & Benin Republic",
    tagline: "Ifá, Àṣẹ, and the Royal Orisha Heritage",
    description:
      "Rooted in the ancient urban center of Ile-Ife and the Oyo Kingdom, Yoruba cosmology weaves oral philosophy (Ifá), praise poetry (Oríkì), ethical character (Ìwà pẹ̀lẹ́), and civic legends like Queen Moremi alongside revered Orishas.",
    artisticHeritage:
      "Classical Ife cast brass and terracotta naturalism, indigo adire resist-dyed textiles, hand-woven aso-oke, and sacred beaded regalia.",
    accentHex: "#C69C4E",
    secondaryHex: "#314F73",
    motifKey: "yoruba",
    hasDedicatedTest: true,
  },
  {
    id: "igbo",
    name: "Igbo Traditions",
    region: "Southeastern & South-Central Nigeria",
    tagline: "Omenala, Personal Agency, and the Cosmic Earth",
    description:
      "Built around decentralized village republics, moral consensus (Omenala), and the interplay between communal ethics (Ala) and individual enterprise (Ikenga)—expressing an ethos where personal resolve shapes destiny.",
    artisticHeritage:
      "Ninth-century Igbo-Ukwu lost-wax bronze spirals, fluid Uli linear painting, carved hardwood Ikenga figures, and akwete woven cloth.",
    accentHex: "#C69C4E",
    secondaryHex: "#B5522F",
    motifKey: "igbo",
    hasDedicatedTest: true,
  },
  {
    id: "hausa",
    name: "Hausa & Northern Folklore",
    region: "Northern Nigeria (Daura, Zazzau, Kano, Katsina)",
    tagline: "State Chronicles, Sovereign Queens, and Tatsuniya Wit",
    description:
      "Preserved through royal chronicles such as the Kano Chronicle, dynastic founding legends of the Hausa Bakwai, documented monarchs like Queen Amina of Zazzau, and the sharp social satire of Gizo tales.",
    artisticHeritage:
      "Sculpted Hausa earthen architecture (tubali relief facades), indigo-dyed Kano textiles, and intricate Northern geometric knotwork.",
    accentHex: "#C89542",
    secondaryHex: "#3A546E",
    motifKey: "hausa",
    hasDedicatedTest: true,
  },
  {
    id: "edo",
    name: "Edo / Benin Royal Tradition",
    region: "South-South Nigeria — Benin Kingdom",
    tagline: "Brass Chronicles, Royal Statecraft, and Strategists",
    description:
      "Home to one of Africa’s most documented historic kingdoms, preserving centuries of royal lineage, diplomatic brilliance, and iconic figures like Iyoba Idia—the 16th-century Queen Mother and war strategist.",
    artisticHeritage:
      "Royal Benin guild cast brasses, finely carved ceremonial ivories, and beaded coral regalia (ivie).",
    accentHex: "#C69C4E",
    secondaryHex: "#8F2D2A",
    motifKey: "edo",
    hasDedicatedTest: false,
  },
];

export const MYTHOLOGY_MAP: Record<MythologyId, MythologyCategoryMeta> =
  Object.fromEntries(MYTHOLOGIES.map((m) => [m.id, m])) as Record<
    MythologyId,
    MythologyCategoryMeta
  >;

export const NIGERIAN_TRADITION_MAP: Record<
  NigerianTraditionId,
  NigerianTraditionMeta
> = Object.fromEntries(
  NIGERIAN_TRADITIONS.map((t) => [t.id, t]),
) as Record<NigerianTraditionId, NigerianTraditionMeta>;

export function getTestCategoryMeta(category: TestCategoryId): {
  id: TestCategoryId;
  name: string;
  shortName: string;
  subtitle: string;
  accentHex: string;
  secondaryHex: string;
  description: string;
  culturalNote: string;
  backHref: string;
} {
  if (category === "yoruba" || category === "igbo" || category === "hausa") {
    const t = NIGERIAN_TRADITION_MAP[category];
    return {
      id: category,
      name: t.name,
      shortName: t.name.replace(" Traditions", "").replace(" & Northern Folklore", ""),
      subtitle: t.tagline,
      accentHex: t.accentHex,
      secondaryHex: t.secondaryHex,
      description: t.description,
      culturalNote: `Focused cultural reading drawn exclusively from ${t.name}. Presented as a reflective personality experience rather than a religious designation.`,
      backHref: `/tradition/${category}`,
    };
  }
  const m = MYTHOLOGY_MAP[category];
  return {
    id: m.id,
    name: m.name,
    shortName: m.shortName,
    subtitle: m.subtitle,
    accentHex: m.accentHex,
    secondaryHex: m.secondaryHex,
    description: m.description,
    culturalNote: m.culturalNote,
    backHref: m.id === "nigerian" ? "/" : `/mythology/${m.id}`,
  };
}
