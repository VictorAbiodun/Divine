import type { QuizQuestion } from "@/lib/types";

/**
 * 20 scenario-based questions for the flagship Nigerian Mythology reading.
 * Deliberately free of obvious mythological clues and rotated across A/B/C/D
 * positions so repetitive selection cannot collapse onto a single figure.
 */
export const NIGERIAN_QUESTIONS: QuizQuestion[] = [
  {
    id: "ng-01",
    category: "nigerian",
    scenarioContext: "A Broken Foundation",
    prompt:
      "You discover that an important system your community relies on is quietly failing, while most people are still pretending it works. What is your first move?",
    options: [
      {
        id: "ng-01-a",
        label: "A",
        text: "Trace the failure back to its structural root cause and map what will break next if nothing changes.",
        weights: { intellect: 3, vision: 3, strategy: 2 },
        insightTag:
          "You stepped back to diagnose root causes and long-range ripples before reacting.",
      },
      {
        id: "ng-01-b",
        label: "B",
        text: "Roll up your sleeves immediately, rebuild the broken mechanism yourself, and show working proof.",
        weights: { craftsmanship: 3, courage: 2, ambition: 2 },
        insightTag:
          "You trusted hands-on repair and working proof over waiting for permission.",
      },
      {
        id: "ng-01-c",
        label: "C",
        text: "Call a public reckoning—name the neglect openly so accountability can no longer be avoided.",
        weights: { justice: 3, leadership: 3, courage: 2 },
        insightTag:
          "You insisted on open accountability rather than polite silence around decay.",
      },
      {
        id: "ng-01-d",
        label: "D",
        text: "Check who is being hurt most by the breakdown and quietly organize protection while mediating a fix.",
        weights: { empathy: 3, diplomacy: 3, justice: 1 },
        insightTag:
          "You prioritized the human impact first, sheltering vulnerable people while building consensus.",
      },
    ],
  },
  {
    id: "ng-02",
    category: "nigerian",
    scenarioContext: "Uncertain Knowledge",
    prompt:
      "You gain early access to rare insight that could reshape the next five years for you and the people around you. How do you handle it?",
    options: [
      {
        id: "ng-02-a",
        label: "A",
        text: "Share it strategically with key allies to forge a durable coalition before competitors notice.",
        weights: { diplomacy: 3, strategy: 3, leadership: 2 },
        insightTag:
          "You treated foresight as diplomatic capital for building stronger alliances.",
      },
      {
        id: "ng-02-b",
        label: "B",
        text: "Test it privately from multiple unconventional angles until you understand every hidden edge case.",
        weights: { intellect: 3, independence: 3, vision: 2 },
        insightTag:
          "You refused to accept rare insight at face value, stress-testing its subtle edges independently.",
      },
      {
        id: "ng-02-c",
        label: "C",
        text: "Turn it into a concrete advantage fast—launch an initiative while everyone else is still debating.",
        weights: { ambition: 3, adaptability: 2, courage: 2 },
        insightTag:
          "You converted early insight directly into ambitious, first-mover execution.",
      },
      {
        id: "ng-02-d",
        label: "D",
        text: "Distill it into clear, accessible guidance so your wider community is prepared rather than blindsided.",
        weights: { empathy: 2, vision: 3, justice: 2, diplomacy: 1 },
        insightTag:
          "You used foresight to illuminate and prepare the broader community.",
      },
    ],
  },
  {
    id: "ng-03",
    category: "nigerian",
    scenarioContext: "Deadlock in the Room",
    prompt:
      "Two capable factions in a project you care about are locked in bitter disagreement, and progress has stalled completely. What role do you naturally take?",
    options: [
      {
        id: "ng-03-a",
        label: "A",
        text: "Read what each side actually fears losing, reframe the trade-off, and broker a clever third option.",
        weights: { diplomacy: 3, adaptability: 3, strategy: 2 },
        insightTag:
          "You decoded unspoken incentives to unlock a third path neither faction saw.",
      },
      {
        id: "ng-03-b",
        label: "B",
        text: "Step to the front, weigh the arguments cleanly, and make a decisive call so momentum resumes.",
        weights: { leadership: 3, courage: 2, ambition: 2 },
        insightTag:
          "You absorbed the pressure of command to break paralysis with a decisive call.",
      },
      {
        id: "ng-03-c",
        label: "C",
        text: "Strip away personal ego and evaluate both proposals strictly against fairness and long-term soundness.",
        weights: { justice: 3, intellect: 2, vision: 2 },
        insightTag:
          "You anchored the dispute in impartial principles rather than louder personalities.",
      },
      {
        id: "ng-03-d",
        label: "D",
        text: "Challenge the shared assumption both factions are clinging to—even if it rattles everyone at first.",
        weights: { independence: 3, courage: 2, intellect: 2 },
        insightTag:
          "You disrupted stale framing rather than choosing between two flawed options.",
      },
    ],
  },
  {
    id: "ng-04",
    category: "nigerian",
    scenarioContext: "Building from Nothing",
    prompt:
      "You are handed a blank canvas and modest resources to build something entirely from scratch. What excites you most?",
    options: [
      {
        id: "ng-04-a",
        label: "A",
        text: "The craft itself—shaping every detail with precision until the work feels timeless and unmistakable.",
        weights: { craftsmanship: 3, intellect: 2, vision: 2 },
        insightTag:
          "You gravitated toward enduring craft, precision, and quiet permanence.",
      },
      {
        id: "ng-04-b",
        label: "B",
        text: "Proving how far grit and enterprise can carry an idea from humble ground to commanding scale.",
        weights: { ambition: 3, leadership: 2, courage: 2 },
        insightTag:
          "You viewed empty ground as an invitation to build undeniable scale through personal drive.",
      },
      {
        id: "ng-04-c",
        label: "C",
        text: "Improvising smartly with limited parts—finding creative shortcuts nobody with a big budget would invent.",
        weights: { adaptability: 3, independence: 2, strategy: 2 },
        insightTag:
          "Scarcity sharpened your lateral resourcefulness instead of slowing you down.",
      },
      {
        id: "ng-04-d",
        label: "D",
        text: "Creating a welcoming space or institution that genuinely shelters, uplifts, and connects people.",
        weights: { empathy: 3, diplomacy: 2, craftsmanship: 1, justice: 1 },
        insightTag:
          "You measured a new creation by how deeply it nourishes and connects people.",
      },
    ],
  },
  {
    id: "ng-05",
    category: "nigerian",
    scenarioContext: "Unfamiliar Terrain",
    prompt:
      "You arrive in an unfamiliar environment whose unwritten rules are totally different from yours, and an urgent challenge appears. What is your first instinct?",
    options: [
      {
        id: "ng-05-a",
        label: "A",
        text: "Observe quietly before speaking—study local customs, power lines, and patterns until you read the room.",
        weights: { intellect: 2, strategy: 3, vision: 2 },
        insightTag:
          "You gathered quiet intelligence on unwritten patterns before showing your hand.",
      },
      {
        id: "ng-05-b",
        label: "B",
        text: "Walk directly toward the hardest part of the challenge; direct testing teaches faster than caution.",
        weights: { courage: 3, adaptability: 2, ambition: 2 },
        insightTag:
          "You learned through direct confrontation with the real test rather than watching from safety.",
      },
      {
        id: "ng-05-c",
        label: "C",
        text: "Build quick rapport with local voices, using warmth and curiosity to unlock doors.",
        weights: { diplomacy: 3, empathy: 2, adaptability: 2 },
        insightTag:
          "You led with human curiosity and diplomatic rapport to turn strangers into allies.",
      },
      {
        id: "ng-05-d",
        label: "D",
        text: "Trust your own compass and reject local habits that look inefficient or unfair.",
        weights: { independence: 3, justice: 2, leadership: 2 },
        insightTag:
          "You stayed grounded in your own judgment even when surrounded by unfamiliar expectations.",
      },
    ],
  },
  {
    id: "ng-06",
    category: "nigerian",
    scenarioContext: "A Broken Promise",
    prompt:
      "Someone in a position of trust quietly breaks an agreement that harms people with less power. They offer a smooth private apology if you stay quiet. How do you respond?",
    options: [
      {
        id: "ng-06-a",
        label: "A",
        text: "Refuse the quiet bargain—insist on visible restitution so broken oaths carry real consequence.",
        weights: { justice: 3, courage: 3, leadership: 1 },
        insightTag:
          "You refused private convenience when public accountability and fairness were at stake.",
      },
      {
        id: "ng-06-b",
        label: "B",
        text: "Document everything carefully and restructure the safeguards so no single person can abuse trust again.",
        weights: { strategy: 3, intellect: 2, craftsmanship: 2, justice: 1 },
        insightTag:
          "You translated moral frustration into durable structural safeguards.",
      },
      {
        id: "ng-06-c",
        label: "C",
        text: "Leverage the situation shrewdly—negotiate concrete gains for the harmed group without burning the whole house down.",
        weights: { diplomacy: 3, adaptability: 2, strategy: 2 },
        insightTag:
          "You used tactical leverage to secure tangible repair rather than purely symbolic outrage.",
      },
      {
        id: "ng-06-d",
        label: "D",
        text: "Stand firmly beside the people who were hurt, ensuring they feel protected and made whole first.",
        weights: { empathy: 3, justice: 2, courage: 2 },
        insightTag:
          "Your instinct centered on shielding and restoring the people harmed by the breach.",
      },
    ],
  },
  {
    id: "ng-07",
    category: "nigerian",
    scenarioContext: "Outdated Tradition",
    prompt:
      "You inherit responsibility for an honored tradition or organization that still commands respect, yet parts of it clearly hold back the next generation. What do you do?",
    options: [
      {
        id: "ng-07-a",
        label: "A",
        text: "Sweep out the stagnant parts cleanly—genuine respect for the future requires fearless reinvention.",
        weights: { independence: 3, courage: 2, vision: 2, leadership: 1 },
        insightTag:
          "You chose bold renewal over letting nostalgia suffocate the future.",
      },
      {
        id: "ng-07-b",
        label: "B",
        text: "Preserve the ethical heart of the lineage while patiently re-crafting its outward forms.",
        weights: { craftsmanship: 2, justice: 2, empathy: 2, vision: 2 },
        insightTag:
          "You balanced reverence for moral roots with patient, deliberate evolution.",
      },
      {
        id: "ng-07-c",
        label: "C",
        text: "Study why the old rules originally existed before changing a single beam—history hides reasons.",
        weights: { intellect: 3, vision: 2, diplomacy: 2 },
        insightTag:
          "You honored deep context, studying origins before dismantling legacy structures.",
      },
      {
        id: "ng-07-d",
        label: "D",
        text: "Build a thriving modern venture alongside it so tangible results win skeptics over naturally.",
        weights: { ambition: 3, strategy: 2, craftsmanship: 2 },
        insightTag:
          "You let superior results and enterprise make the case for modernization.",
      },
    ],
  },
  {
    id: "ng-08",
    category: "nigerian",
    scenarioContext: "Sudden Scarcity",
    prompt:
      "Midway through an ambitious plan, half your expected resources disappear overnight. What happens inside you first?",
    options: [
      {
        id: "ng-08-a",
        label: "A",
        text: "A jolt of inventive energy—you immediately start spotting unconventional workarounds and overlooked assets.",
        weights: { adaptability: 3, intellect: 2, independence: 2 },
        insightTag:
          "Sudden constraint activated your agile improvisation and lateral problem-solving.",
      },
      {
        id: "ng-08-b",
        label: "B",
        text: "Iron resolve—you trim every luxury, double your personal focus, and refuse to lower the finish line.",
        weights: { ambition: 3, courage: 2, craftsmanship: 2 },
        insightTag:
          "You responded to scarcity with heightened discipline and stubborn determination.",
      },
      {
        id: "ng-08-c",
        label: "C",
        text: "Steady composure—you gather everyone calmly, redistribute essentials fairly, and keep morale intact.",
        weights: { empathy: 3, leadership: 2, justice: 2 },
        insightTag:
          "You prioritized calm morale, fairness, and collective steadiness under shock.",
      },
      {
        id: "ng-08-d",
        label: "D",
        text: "Strategic recalculation—you redraw the entire map, forging fresh external alliances to fill the gap.",
        weights: { strategy: 3, diplomacy: 2, leadership: 2 },
        insightTag:
          "You stepped back to reposition alliances and rewrite the broader game plan.",
      },
    ],
  },
  {
    id: "ng-09",
    category: "nigerian",
    scenarioContext: "What Earns Your Respect",
    prompt:
      "When you quietly assess whether someone deserves deep trust or influence, what carries the greatest weight with you?",
    options: [
      {
        id: "ng-09-a",
        label: "A",
        text: "Proof of craft and follow-through—what their hands have actually built and maintained.",
        weights: { craftsmanship: 3, ambition: 2, justice: 1 },
        insightTag:
          "You judge character by durable craftsmanship and tangible execution.",
      },
      {
        id: "ng-09-b",
        label: "B",
        text: "Clarity of mind—whether they stay lucid, well-read, and unswayed by cheap consensus.",
        weights: { intellect: 3, vision: 2, independence: 2 },
        insightTag:
          "Intellectual depth and independent discernment earn your highest regard.",
      },
      {
        id: "ng-09-c",
        label: "C",
        text: "How they treat people who can offer them nothing in return, especially when stakes are tight.",
        weights: { empathy: 3, justice: 3 },
        insightTag:
          "Compassion and moral integrity toward the vulnerable define trust for you.",
      },
      {
        id: "ng-09-d",
        label: "D",
        text: "Nerve and poise under pressure—whether they keep command of themselves when rooms turn hostile.",
        weights: { courage: 3, leadership: 2, diplomacy: 2 },
        insightTag:
          "You admire composure, backbone, and dignity when pressure peaks.",
      },
    ],
  },
  {
    id: "ng-10",
    category: "nigerian",
    scenarioContext: "Unpopular Truth",
    prompt:
      "Everyone in your circle is celebrating a popular choice that you strongly believe will backfire badly within a year. What do you do?",
    options: [
      {
        id: "ng-10-a",
        label: "A",
        text: "Say it plainly in the room—popularity is cheap compared to letting friends walk into harm.",
        weights: { courage: 3, justice: 2, independence: 2 },
        insightTag:
          "You chose candid truth-telling over comfortable applause.",
      },
      {
        id: "ng-10-b",
        label: "B",
        text: "Ask calm, pointed questions that guide people to spot the flaw themselves without triggering defensiveness.",
        weights: { diplomacy: 3, intellect: 2, strategy: 2 },
        insightTag:
          "You used Socratic poise and persuasive framing to surface hard truths cleanly.",
      },
      {
        id: "ng-10-c",
        label: "C",
        text: "Prepare a quiet contingency plan now so that when the wave hits, you can steady everyone.",
        weights: { vision: 3, strategy: 2, empathy: 2 },
        insightTag:
          "You combined long-range foresight with quiet protective preparation.",
      },
      {
        id: "ng-10-d",
        label: "D",
        text: "Build an alternative proof-of-concept on the side so they have a real exit when reality arrives.",
        weights: { craftsmanship: 3, independence: 2, ambition: 2 },
        insightTag:
          "Rather than only arguing, you built a concrete working alternative.",
      },
    ],
  },
  {
    id: "ng-11",
    category: "nigerian",
    scenarioContext: "The Shape of Ambition",
    prompt:
      "Imagine looking back decades from now on a life deeply well lived. Which legacy feels truest to your spirit?",
    options: [
      {
        id: "ng-11-a",
        label: "A",
        text: "An institution, enterprise, or territory you built from grit that reshaped standards for your era.",
        weights: { ambition: 3, leadership: 3, strategy: 1 },
        insightTag:
          "You aspire to unmistakable founder-scale impact and enduring institutions.",
      },
      {
        id: "ng-11-b",
        label: "B",
        text: "A body of timeless insight, art, or specialized mastery that people still study long after you.",
        weights: { intellect: 2, craftsmanship: 3, vision: 2 },
        insightTag:
          "Timeless craft, knowledge, and intellectual depth define a meaningful legacy for you.",
      },
      {
        id: "ng-11-c",
        label: "C",
        text: "Generations of people who stayed safer, wiser, and more rooted because you stood guard for them.",
        weights: { empathy: 3, justice: 2, leadership: 2 },
        insightTag:
          "Protecting and nourishing communities across generations is your north star.",
      },
      {
        id: "ng-11-d",
        label: "D",
        text: "A reputation for complete freedom—crossing worlds on your own terms and opening doors nobody thought possible.",
        weights: { independence: 3, adaptability: 3, courage: 1 },
        insightTag:
          "Sovereign autonomy and breaking narrow limits animate your deepest sense of purpose.",
      },
    ],
  },
  {
    id: "ng-12",
    category: "nigerian",
    scenarioContext: "Negotiating High Stakes",
    prompt:
      "You enter a delicate negotiation against a wealthier, more powerful counterpart who expects you to concede early. What is your strongest play?",
    options: [
      {
        id: "ng-12-a",
        label: "A",
        text: "Out-prepare them completely—expose the subtle blind spot in their assumptions and shift the terms.",
        weights: { strategy: 3, intellect: 3, vision: 1 },
        insightTag:
          "You used superior analysis and unseen leverage to tilt asymmetric stakes.",
      },
      {
        id: "ng-12-b",
        label: "B",
        text: "Hold serene, dignified poise and make clear you are wholly willing to walk away rather than accept indignity.",
        weights: { diplomacy: 2, independence: 3, courage: 2 },
        insightTag:
          "Unshakeable self-worth and calm boundary-holding gave you decisive leverage.",
      },
      {
        id: "ng-12-c",
        label: "C",
        text: "Use quick wit, timing, and reframing to turn their own vanity or haste into your opening.",
        weights: { adaptability: 3, diplomacy: 2, strategy: 2 },
        insightTag:
          "You read human psychology swiftly, turning rigid strength against itself.",
      },
      {
        id: "ng-12-d",
        label: "D",
        text: "Rally a united front of peers beforehand so you walk into the room backed by unmistakable collective weight.",
        weights: { leadership: 3, empathy: 2, justice: 2 },
        insightTag:
          "You multiplied leverage through coalition-building and collective solidarity.",
      },
    ],
  },
  {
    id: "ng-13",
    category: "nigerian",
    scenarioContext: "When Fatigue Sets In",
    prompt:
      "After months of intense effort, how do you naturally restore your sharpness and energy?",
    options: [
      {
        id: "ng-13-a",
        label: "A",
        text: "Quiet solitude—reading, observing patterns, or thinking deeply far from crowds and noise.",
        weights: { intellect: 2, vision: 3, independence: 2 },
        insightTag:
          "Solitude and contemplative distance recharge your clarity.",
      },
      {
        id: "ng-13-b",
        label: "B",
        text: "Making something tangible with your hands—music, design, craft, cooking, or fixing a real object.",
        weights: { craftsmanship: 3, adaptability: 2, empathy: 1 },
        insightTag:
          "Tactile creation grounds and restores your mental focus.",
      },
      {
        id: "ng-13-c",
        label: "C",
        text: "Gathering people you love around beauty, conversation, hospitality, and shared warmth.",
        weights: { empathy: 3, diplomacy: 3 },
        insightTag:
          "Warm relational presence and beauty replenish your spirit.",
      },
      {
        id: "ng-13-d",
        label: "D",
        text: "A fresh, bold physical or competitive challenge that shakes off stale routine completely.",
        weights: { courage: 3, ambition: 2, leadership: 2 },
        insightTag:
          "Momentum, challenge, and vigorous action keep your vitality sharp.",
      },
    ],
  },
  {
    id: "ng-14",
    category: "nigerian",
    scenarioContext: "Style of Intelligence",
    prompt:
      "Friends describe you as unusually sharp, yet intelligence comes in distinct flavors. Which description rings closest to the truth?",
    options: [
      {
        id: "ng-14-a",
        label: "A",
        text: "Foresight—you sense where a trend, relationship, or decision is heading long before evidence becomes obvious.",
        weights: { vision: 3, intellect: 2, strategy: 2 },
        insightTag:
          "Your intelligence shows up most vividly as long-arc foresight.",
      },
      {
        id: "ng-14-b",
        label: "B",
        text: "Streetwise agility—you read rooms instantly, improvise fluently, and never stay cornered for long.",
        weights: { adaptability: 3, diplomacy: 2, independence: 2 },
        insightTag:
          "Nimble reading of rooms and rapid improvisation define your sharpest edge.",
      },
      {
        id: "ng-14-c",
        label: "C",
        text: "Architectural mastery—you dissect how complex tools, crafts, or institutions actually work under the hood.",
        weights: { craftsmanship: 3, intellect: 3 },
        insightTag:
          "Deep technical and structural mastery anchors how you solve problems.",
      },
      {
        id: "ng-14-d",
        label: "D",
        text: "Moral and social radar—you immediately detect unfairness, unspoken hurt, and what restores balance.",
        weights: { justice: 3, empathy: 3 },
        insightTag:
          "Ethical perception and deep human empathy guide your sharpest judgments.",
      },
    ],
  },
  {
    id: "ng-15",
    category: "nigerian",
    scenarioContext: "Sudden Crisis",
    prompt:
      "An unexpected emergency hits a group event you are attending, and no designated authority is present. What do you do in the first sixty seconds?",
    options: [
      {
        id: "ng-15-a",
        label: "A",
        text: "Take command immediately—project calm authority, assign clear tasks, and get people moving.",
        weights: { leadership: 3, courage: 3, ambition: 1 },
        insightTag:
          "When authority vanished, you stepped naturally into decisive command.",
      },
      {
        id: "ng-15-b",
        label: "B",
        text: "Scan exits, bottlenecks, and overlooked hazards rapidly so the rescue plan doesn’t trigger a second mistake.",
        weights: { strategy: 3, vision: 2, intellect: 2 },
        insightTag:
          "Even under urgency, your mind scanned second-order hazards first.",
      },
      {
        id: "ng-15-c",
        label: "C",
        text: "Move straight to whoever is panicking or most vulnerable, calming them and guiding them to safety.",
        weights: { empathy: 3, courage: 2, diplomacy: 2 },
        insightTag:
          "Your reflex in chaos was shielding the vulnerable and steadying panicked hearts.",
      },
      {
        id: "ng-15-d",
        label: "D",
        text: "Improvise tools or fixes from whatever is physically at hand to solve the immediate hazard.",
        weights: { craftsmanship: 2, adaptability: 3, courage: 2 },
        insightTag:
          "Hands-on improvisation under pressure came naturally to you.",
      },
    ],
  },
  {
    id: "ng-16",
    category: "nigerian",
    scenarioContext: "Public Criticism",
    prompt:
      "Someone publicly challenges your work or judgment in front of an important audience, mixing one fair critique with two unfair exaggerations. How do you handle it?",
    options: [
      {
        id: "ng-16-a",
        label: "A",
        text: "Answer with poised grace—acknowledge the valid grain effortlessly while dismantling the exaggerations with charm.",
        weights: { diplomacy: 3, strategy: 2, intellect: 2 },
        insightTag:
          "You turned public friction into proof of poised diplomacy and intellectual command.",
      },
      {
        id: "ng-16-b",
        label: "B",
        text: "Meet the challenge head-on with unmistakable firmness—never allow falsehoods to stand unchallenged.",
        weights: { courage: 3, justice: 2, leadership: 2 },
        insightTag:
          "You confronted distortion cleanly and stood your ground without flinching.",
      },
      {
        id: "ng-16-c",
        label: "C",
        text: "Stay calm, extract the one useful lesson quietly, and let superior future execution answer louder than debate.",
        weights: { craftsmanship: 2, ambition: 3, vision: 2 },
        insightTag:
          "You channeled scrutiny into sharper craft and undeniable long-term results.",
      },
      {
        id: "ng-16-d",
        label: "D",
        text: "Flip the room with sharp, disarming wit that exposes the critic’s hidden angle.",
        weights: { adaptability: 3, independence: 3, diplomacy: 1 },
        insightTag:
          "Sharp wit and independent composure let you reframe the entire exchange.",
      },
    ],
  },
  {
    id: "ng-17",
    category: "nigerian",
    scenarioContext: "Risk & Timing",
    prompt:
      "You spot a rare opportunity that promises major upside, but moving now requires walking away from a comfortable, respected position. What tips your decision?",
    options: [
      {
        id: "ng-17-a",
        label: "A",
        text: "If staying means shrinking your potential, you leap—comfort is a slower trap than bold risk.",
        weights: { ambition: 3, independence: 2, courage: 2 },
        insightTag:
          "You chose growth and sovereign momentum over safe stagnation.",
      },
      {
        id: "ng-17-b",
        label: "B",
        text: "You map downside scenarios rigorously and stage the transition cleanly so one misstep cannot ruin everything.",
        weights: { strategy: 3, vision: 2, intellect: 2 },
        insightTag:
          "You treated major leaps as calculated campaigns rather than blind gambles.",
      },
      {
        id: "ng-17-c",
        label: "C",
        text: "You consider who relies on your current role and ensure they are protected before making any move.",
        weights: { empathy: 3, justice: 2, leadership: 2 },
        insightTag:
          "Your loyalty to dependents and commitments weighed heavily in personal leaps.",
      },
      {
        id: "ng-17-d",
        label: "D",
        text: "You test the waters creatively first—negotiating a hybrid arrangement that keeps multiple doors open.",
        weights: { adaptability: 3, diplomacy: 2, strategy: 2 },
        insightTag:
          "You engineered flexible options rather than forcing an all-or-nothing cliff.",
      },
    ],
  },
  {
    id: "ng-18",
    category: "nigerian",
    scenarioContext: "Mentoring a Younger Talent",
    prompt:
      "A gifted newcomer asks you for guidance on how to make their mark in a tough field. Which core truth do you emphasize most?",
    options: [
      {
        id: "ng-18-a",
        label: "A",
        text: "Master your tools so thoroughly that your work cannot be ignored, even by people who wish to overlook you.",
        weights: { craftsmanship: 3, ambition: 3 },
        insightTag:
          "You championed undeniable personal craft and self-authored excellence.",
      },
      {
        id: "ng-18-b",
        label: "B",
        text: "Guard your character and word fiercely—reputation and moral clarity outlive quick wins.",
        weights: { justice: 3, vision: 2, empathy: 2 },
        insightTag:
          "You centered enduring ethics and trustworthy character above shortcuts.",
      },
      {
        id: "ng-18-c",
        label: "C",
        text: "Learn to read people, timing, and rooms—brilliant work dies silently without alliances and persuasion.",
        weights: { diplomacy: 3, strategy: 3 },
        insightTag:
          "You emphasized human fluency, alliances, and strategic positioning.",
      },
      {
        id: "ng-18-d",
        label: "D",
        text: "Refuse borrowed ceilings—stay curious, question orthodox rules, and carve a path nobody else owns.",
        weights: { independence: 3, intellect: 2, courage: 2 },
        insightTag:
          "You urged sovereign curiosity and fearless originality over imitation.",
      },
    ],
  },
  {
    id: "ng-19",
    category: "nigerian",
    scenarioContext: "The Hidden Friction",
    prompt:
      "What quietly frustrates you more than almost anything else in group work or society?",
    options: [
      {
        id: "ng-19-a",
        label: "A",
        text: "Endless speeches without execution—people celebrating plans while nothing concrete gets forged.",
        weights: { craftsmanship: 3, ambition: 2, courage: 2 },
        insightTag:
          "Empty rhetoric without tangible craft or decisive execution wears thin with you.",
      },
      {
        id: "ng-19-b",
        label: "B",
        text: "Hypocrisy and double standards—rules bent quietly for the powerful while enforced harshly on everyone else.",
        weights: { justice: 3, leadership: 2, empathy: 2 },
        insightTag:
          "Double standards and moral hypocrisy provoke your sharpest resistance.",
      },
      {
        id: "ng-19-c",
        label: "C",
        text: "Short-sightedness—chasing loud applause today while ignoring obvious consequences coming tomorrow.",
        weights: { vision: 3, intellect: 3, strategy: 1 },
        insightTag:
          "Short-horizon thinking frustrates your instinct for depth and foresight.",
      },
      {
        id: "ng-19-d",
        label: "D",
        text: "Rigid conformity—shutting down fresh ideas simply because 'that is how it has always been done.'",
        weights: { independence: 3, adaptability: 3 },
        insightTag:
          "Stale conformity clashes directly with your instinct for agility and reinvention.",
      },
    ],
  },
  {
    id: "ng-20",
    category: "nigerian",
    scenarioContext: "Your Truest Element",
    prompt:
      "When you feel completely aligned—at the height of your natural strengths—what are you usually doing?",
    options: [
      {
        id: "ng-20-a",
        label: "A",
        text: "Guiding a complex enterprise, uniting strong minds, and steering an ambitious mission to completion.",
        weights: { leadership: 3, strategy: 2, ambition: 2 },
        insightTag:
          "You come alive orchestrating bold missions and commanding direction.",
      },
      {
        id: "ng-20-b",
        label: "B",
        text: "Uncovering hidden patterns, advising a hard decision, or refining an intricate craft in deep focus.",
        weights: { intellect: 3, vision: 2, craftsmanship: 2 },
        insightTag:
          "Deep focus, insight, and disciplined craftsmanship put you in your purest element.",
      },
      {
        id: "ng-20-c",
        label: "C",
        text: "Bringing beauty, harmony, and genuine care into people’s lives—making rooms warmer and more just.",
        weights: { empathy: 3, diplomacy: 3, justice: 1 },
        insightTag:
          "Relational grace, shelter, and communal fairness bring out your deepest vitality.",
      },
      {
        id: "ng-20-d",
        label: "D",
        text: "Standing at a bold threshold—breaking stale patterns, improvising freely, and daring what others hesitate to attempt.",
        weights: { independence: 3, courage: 3, adaptability: 2 },
        insightTag:
          "Bold thresholds, fearless agency, and creative reinvention are your truest element.",
      },
    ],
  },
];
