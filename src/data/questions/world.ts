import type { MythologyId, QuizQuestion } from "@/lib/types";

type WorldMythologyId = Exclude<MythologyId, "nigerian">;

interface PromptTemplate {
  suffix: string;
  context: string;
  prompt: string;
  options: [
    { text: string; weights: QuizQuestion["options"][0]["weights"]; insightTag: string },
    { text: string; weights: QuizQuestion["options"][0]["weights"]; insightTag: string },
    { text: string; weights: QuizQuestion["options"][0]["weights"]; insightTag: string },
    { text: string; weights: QuizQuestion["options"][0]["weights"]; insightTag: string },
  ];
}

const WORLD_TEMPLATES: Record<WorldMythologyId, PromptTemplate[]> = {
  greek: [
    {
      suffix: "01",
      context: "The City Assembly",
      prompt: "Your city faces an urgent diplomatic ultimatum from a rival power. Before the assembly votes, how do you shape the outcome?",
      options: [
        { text: "Map the rival’s supply lines and unspoken weaknesses to propose a disciplined strategic countermove.", weights: { strategy: 3, intellect: 3, vision: 2 }, insightTag: "You answered pressure with cool strategic architecture." },
        { text: "Deliver a commanding speech that unifies citizens around clear resolve and sovereign stature.", weights: { leadership: 3, courage: 2, ambition: 2 }, insightTag: "You stepped to the center to unify resolve through authority." },
        { text: "Slip quietly between envoys to broker a clever commercial pact neither side anticipated.", weights: { diplomacy: 3, adaptability: 3, strategy: 1 }, insightTag: "You unlocked nimble back-channel diplomacy where deadlock reigned." },
        { text: "Insist the assembly weigh the human cost on ordinary households before choosing pride over harvest.", weights: { empathy: 3, justice: 3 }, insightTag: "You defended ordinary livelihoods and civic fairness first." },
      ],
    },
    {
      suffix: "02",
      context: "The Artisan’s Guild",
      prompt: "You are commissioned to create a civic monument meant to stand for centuries. What guides your hand?",
      options: [
        { text: "Engineering ingenuity—hidden joinery and flawless metallurgy that outlast storms and fashion.", weights: { craftsmanship: 3, intellect: 2, independence: 2 }, insightTag: "Enduring structural craft outweighed surface ornament." },
        { text: "Luminous proportion and clarity—a work whose beauty immediately elevates everyone who beholds it.", weights: { craftsmanship: 2, vision: 3, diplomacy: 2 }, insightTag: "You sought luminous harmony and refined aesthetic clarity." },
        { text: "Monumental scale—an unmistakable testament to civic ambition and triumph.", weights: { ambition: 3, leadership: 2, courage: 2 }, insightTag: "You aimed for unmistakable scale and bold permanence." },
        { text: "A welcoming sanctuary whose courtyard nourishes gatherings, trade, and refuge.", weights: { empathy: 3, diplomacy: 2, craftsmanship: 1 }, insightTag: "You shaped space around warmth, shelter, and connection." },
      ],
    },
    {
      suffix: "03",
      context: "At Sea Beyond the Map",
      prompt: "A sudden gale drives your vessel past familiar charts. The crew looks tense. What surfaces first in you?",
      options: [
        { text: "Exhilaration and nerve—you grip the helm and face the swell head-on.", weights: { courage: 3, leadership: 2, independence: 2 }, insightTag: "Turbulence awakened your fierce front-line nerve." },
        { text: "Keen observation of stars, wind shifts, and currents to recalculate an exact bearing.", weights: { intellect: 3, vision: 3, strategy: 1 }, insightTag: "You relied on calm celestial reading and foresight." },
        { text: "Rapid improvisation—re-rigging torn canvas and redistributing weight with whatever lies on deck.", weights: { adaptability: 3, craftsmanship: 2, courage: 2 }, insightTag: "Inventive resourcefulness kept the vessel alive under shock." },
        { text: "Steadying frightened deckhands first so solidarity holds while the storm passes.", weights: { empathy: 3, leadership: 2, diplomacy: 2 }, insightTag: "Keeping human trust steady anchored your crisis response." },
      ],
    },
    {
      suffix: "04",
      context: "A Sacred Oath Tested",
      prompt: "A prominent ally breaks a solemn pledge of hospitality to seize quick advantage. What is your verdict?",
      options: [
        { text: "Enforce impartial consequence without exceptions—covenants mean nothing if the strong escape them.", weights: { justice: 3, leadership: 2, independence: 2 }, insightTag: "You upheld impartial law regardless of rank." },
        { text: "Confront them directly and immediately; betrayal deserves open reckoning, not whispers.", weights: { courage: 3, justice: 2, ambition: 1 }, insightTag: "You answered betrayal with direct, unflinching confrontation." },
        { text: "Turn their breach into diplomatic leverage that binds them to stronger future protections.", weights: { strategy: 3, diplomacy: 3 }, insightTag: "You converted moral failure into calculated diplomatic leverage." },
        { text: "Protect the harmed guests first and restore their standing with quiet dignity.", weights: { empathy: 3, justice: 2, diplomacy: 1 }, insightTag: "Restoring dignity to the harmed came ahead of spectacle." },
      ],
    },
    {
      suffix: "05",
      context: "The Untrodden Ridge",
      prompt: "You are invited into an influential inner circle, provided you soften your independent views. How do you respond?",
      options: [
        { text: "Decline cleanly—unbought autonomy matters far more than gilded proximity to power.", weights: { independence: 3, courage: 2, justice: 2 }, insightTag: "Sovereign freedom outweighed borrowed status." },
        { text: "Enter with open eyes, speak diplomatically, and quietly reshape the agenda from within.", weights: { strategy: 3, diplomacy: 2, ambition: 2 }, insightTag: "You chose patient inside-game leverage over loud exile." },
        { text: "Stay on the border—keep alliances fluid across multiple camps without belonging wholly to any.", weights: { adaptability: 3, independence: 2, intellect: 2 }, insightTag: "Threshold agility kept your options wider than any single faction." },
        { text: "Join only if the group serves a clear, enduring purpose worth lending your reputation to.", weights: { vision: 3, justice: 2, leadership: 2 }, insightTag: "Principled alignment governed where you lent authority." },
      ],
    },
    {
      suffix: "06",
      context: "Measure of Excellence",
      prompt: "Which form of power feels most genuinely enduring to you?",
      options: [
        { text: "Mastery of a craft or discipline nobody can fake or confiscate.", weights: { craftsmanship: 3, intellect: 2, ambition: 2 }, insightTag: "Inalienable personal craft defined true strength for you." },
        { text: "Magnetic persuasion that moves hearts without needing threats.", weights: { diplomacy: 3, empathy: 2, adaptability: 2 }, insightTag: "Emotional resonance and persuasion felt stronger than coercion." },
        { text: "Quiet, incorruptible authority over foundational truth and fairness.", weights: { justice: 3, vision: 2, independence: 2 }, insightTag: "Impartial stewardship outlasted loud spectacle in your eyes." },
        { text: "Commanding presence that rallies bold people to reshape an era.", weights: { leadership: 3, courage: 2, ambition: 2 }, insightTag: "Decisive leadership at grand scale resonated deepest." },
      ],
    },
    {
      suffix: "07",
      context: "A Rival’s Victory",
      prompt: "A rival wins public praise using polished theater over work far thinner than yours. How do you react?",
      options: [
        { text: "Return quietly to the forge and build something so extraordinary it makes their spectacle forgettable.", weights: { craftsmanship: 3, independence: 2, ambition: 2 }, insightTag: "You answered shallow hype with undeniable masterwork." },
        { text: "Study why the audience responded to them—then pair sharper storytelling with your superior substance.", weights: { strategy: 3, diplomacy: 2, adaptability: 2 }, insightTag: "You decoded audience psychology to sharpen your positioning." },
        { text: "Call out the hollow claims openly; standards rot when nobody challenges counterfeit work.", weights: { justice: 3, courage: 3 }, insightTag: "Defending authentic standards mattered more than polite silence." },
        { text: "Stay serene—time reveals proportion, and frantic applause fades faster than truth.", weights: { vision: 3, intellect: 2, empathy: 1 }, insightTag: "Long-horizon poise kept you steady past fleeting noise." },
      ],
    },
    {
      suffix: "08",
      context: "The Oracle’s Paradox",
      prompt: "You receive an ambiguous warning about a venture you are about to launch. What do you do?",
      options: [
        { text: "Examine every literal and hidden meaning until you uncover the unseen assumption.", weights: { intellect: 3, vision: 3, strategy: 1 }, insightTag: "Rigorous interpretation guided your response to ambiguity." },
        { text: "Proceed boldly anyway—fortune favors decisive nerve over paralyzed caution.", weights: { courage: 3, ambition: 3 }, insightTag: "Courageous momentum prevailed over hesitant hesitation." },
        { text: "Build nimble escape hatches and flexible terms so you can pivot mid-voyage.", weights: { adaptability: 3, strategy: 2, independence: 2 }, insightTag: "Agile optionality turned uncertainty into manageable terrain." },
        { text: "Consult trusted companions and safeguard the vulnerable before committing.", weights: { empathy: 3, diplomacy: 2, leadership: 2 }, insightTag: "Shared counsel and protection anchored your leap." },
      ],
    },
    {
      suffix: "09",
      context: "Hidden Resources",
      prompt: "Where do you instinctively look when a team claims a problem has no remaining solution?",
      options: [
        { text: "Beneath the surface—overlooked reserves, quiet specialists, or foundational truths others ignored.", weights: { intellect: 2, vision: 3, independence: 2 }, insightTag: "Depth and quiet observation uncovered hidden reserves." },
        { text: "Across borders—borrowing an unexpected idea or partner from a completely unrelated domain.", weights: { adaptability: 3, diplomacy: 2, intellect: 2 }, insightTag: "Cross-domain fluency broke the dead end open." },
        { text: "Inside your own will—pushing through resistance until the barrier cracks.", weights: { courage: 3, ambition: 2, craftsmanship: 2 }, insightTag: "Tenacious grit refused to accept an early surrender." },
        { text: "Into shared loyalty—mobilizing community care so burden splits across strong shoulders.", weights: { empathy: 3, leadership: 2, justice: 2 }, insightTag: "Collective solidarity carried what solo effort could not." },
      ],
    },
    {
      suffix: "10",
      context: "Restoring Harmony",
      prompt: "Two people you care about are tearing a shared project apart with ego. How do you intervene?",
      options: [
        { text: "Host them in an atmosphere of warmth and grace until emotional ice softens into honest speech.", weights: { diplomacy: 3, empathy: 3 }, insightTag: "Gracious human attunement melted entrenched pride." },
        { text: "Lay down clear boundaries and remind both of their solemn obligations to the whole.", weights: { leadership: 3, justice: 3 }, insightTag: "Clear covenants and firm leadership restored order." },
        { text: "Redesign the workflow so each owns a distinct domain with minimal collision.", weights: { strategy: 3, craftsmanship: 2, intellect: 2 }, insightTag: "Structural clarity solved what persuasion alone could not." },
        { text: "Step away from the drama cleanly and focus on delivering what actually matters.", weights: { independence: 3, ambition: 2, vision: 1 }, insightTag: "You refused to let ego theater drain your focus." },
      ],
    },
    {
      suffix: "11",
      context: "What Moves You Most",
      prompt: "Which moment gives you the deepest sense of quiet pride?",
      options: [
        { text: "Seeing an intricate plan unfold cleanly exactly as you foresaw months earlier.", weights: { strategy: 3, vision: 3, intellect: 1 }, insightTag: "Farsighted execution brought deep satisfaction." },
        { text: "Watching people thrive safely inside something nourishing you helped cultivate.", weights: { empathy: 3, craftsmanship: 2, justice: 2 }, insightTag: "Nurturing enduring abundance fulfilled you most." },
        { text: "Holding firm on principle when backing down would have been far easier.", weights: { courage: 3, justice: 2, independence: 2 }, insightTag: "Unbending integrity defined your proudest standard." },
        { text: "Outsmarting an impossible constraint with speed, elegance, and originality.", weights: { adaptability: 3, diplomacy: 2, ambition: 2 }, insightTag: "Agile mastery under tight constraints thrilled you." },
      ],
    },
    {
      suffix: "12",
      context: "Your Signature Stance",
      prompt: "If your natural temperament were cast into bronze, what posture would it hold?",
      options: [
        { text: "Composed, watchful, and precise—measuring the entire horizon before lifting a finger.", weights: { intellect: 2, vision: 3, strategy: 2 }, insightTag: "Measured foresight anchored your core temperament." },
        { text: "Upright, commanding, and unmistakable—claiming responsibility at the center.", weights: { leadership: 3, ambition: 3, courage: 1 }, insightTag: "Commanding authority shaped your signature presence." },
        { text: "Open-handed, radiant, and connecting—drawing distinct worlds into harmony.", weights: { diplomacy: 3, empathy: 2, adaptability: 2 }, insightTag: "Radiant connection and fluency defined your stance." },
        { text: "Self-possessed and untamed—eyes on your own mark, tools sharp in hand.", weights: { independence: 3, craftsmanship: 2, courage: 2 }, insightTag: "Autonomous mastery stood at the heart of your nature." },
      ],
    },
  ],

  egyptian: [
    {
      suffix: "01",
      context: "The Hall of Balance",
      prompt: "An institution you serve has drifted away from truth in favor of flattery. How do you restore Ma’at (rightful balance)?",
      options: [
        { text: "Compile an exact, undeniable record of facts so distortion has nowhere left to hide.", weights: { intellect: 3, justice: 3, craftsmanship: 1 }, insightTag: "Precision records and calm truth anchored your correction." },
        { text: "Reassert unmistakable executive direction from the top and enforce daily accountability.", weights: { leadership: 3, vision: 2, courage: 2 }, insightTag: "Clear sovereign authority restored discipline." },
        { text: "Quietly heal fractured alliances and rebuild trust piece by piece from the inside.", weights: { empathy: 3, strategy: 2, diplomacy: 2 }, insightTag: "Restorative ingenuity mended what force could only crack." },
        { text: "Shatter the polite illusion dramatically—sometimes only fierce disruption clears rot.", weights: { independence: 3, courage: 3, adaptability: 1 }, insightTag: "Fierce candor broke through stagnant complacency." },
      ],
    },
    {
      suffix: "02",
      context: "Before the Flood",
      prompt: "Signs indicate a lean season ahead along the river. How do you lead preparation?",
      options: [
        { text: "Engineer durable granaries and irrigation channels built to hold for generations.", weights: { craftsmanship: 3, vision: 2, strategy: 2 }, insightTag: "Architectural foresight turned preparation into permanence." },
        { text: "Organize fair rationing and protective community compacts so nobody is abandoned.", weights: { empathy: 3, justice: 3, leadership: 1 }, insightTag: "Stewardship and equity governed how you faced scarcity." },
        { text: "Negotiate new desert trade corridors and external agreements before prices spike.", weights: { adaptability: 3, diplomacy: 2, ambition: 2 }, insightTag: "Resourceful outward alliances expanded your margin of safety." },
        { text: "Stand watch relentlessly at the frontier so opportunists cannot exploit the lean season.", weights: { courage: 3, justice: 2, independence: 2 }, insightTag: "Fierce vigilance guarded vulnerable ground." },
      ],
    },
    {
      suffix: "03",
      context: "Conception and Execution",
      prompt: "A complex new venture is still only an idea in your head. What step matters most to you?",
      options: [
        { text: "Refining the blueprint cleanly until every word and proportion aligns before building.", weights: { craftsmanship: 3, intellect: 3, vision: 1 }, insightTag: "Disciplined conception preceded execution in your method." },
        { text: "Securing decisive sponsorship and authority so the enterprise moves at full scale.", weights: { leadership: 3, ambition: 3, strategy: 1 }, insightTag: "Executive backing and scale energized your launch." },
        { text: "Testing early with adaptable small experiments along the edges to discover what survives.", weights: { adaptability: 3, independence: 2, courage: 2 }, insightTag: "Frontier testing revealed truth faster than polished theory." },
        { text: "Weaving diverse talents together gently so everyone feels genuine ownership.", weights: { diplomacy: 3, empathy: 3 }, insightTag: "Human cohesion formed your starting cornerstone." },
      ],
    },
    {
      suffix: "04",
      context: "Threshold of Transition",
      prompt: "A deeply respected era or chapter is coming to a close, and people feel disoriented. What role do you naturally fulfill?",
      options: [
        { text: "Calm guardian—guiding people steadily through grief and change with honest care.", weights: { empathy: 3, justice: 2, vision: 2 }, insightTag: "Steadiness across solemn transitions defined your strength." },
        { text: "Chronicler—preserving essential wisdom and records so nothing vital is lost.", weights: { intellect: 3, craftsmanship: 2, vision: 2 }, insightTag: "Preserving enduring knowledge anchored the crossing." },
        { text: "Heir of renewal—stepping forward to claim the new horizon and rally renewed drive.", weights: { leadership: 3, ambition: 2, courage: 2 }, insightTag: "You turned endings into clear renewal and forward claim." },
        { text: "Graceful host—keeping warmth, joy, and sanctuary alive while worlds shift outside.", weights: { diplomacy: 3, adaptability: 2, empathy: 2 }, insightTag: "Keeping warmth and poise intact steadied everyone around you." },
      ],
    },
    {
      suffix: "05",
      context: "Contested Claim",
      prompt: "Someone brazenly attempts to take credit for rightful work you or a teammate built. How do you respond?",
      options: [
        { text: "Outlast them with disciplined strategy, clear documentation, and unwavering legitimacy.", weights: { strategy: 3, justice: 3, vision: 1 }, insightTag: "Patient legitimacy outlasted opportunistic theft." },
        { text: "Meet the challenge with immediate, unmistakable heat—predators retreat when met cleanly.", weights: { courage: 3, independence: 2, leadership: 2 }, insightTag: "Fierce, unapologetic boundaries shut down encroachment." },
        { text: "Quietly assemble allies and crucial missing pieces until their hollow claim collapses on its own.", weights: { diplomacy: 2, strategy: 3, adaptability: 2 }, insightTag: "Ingenuity and coalition quietly exposed the hollow claim." },
        { text: "Keep crafting superior work; builders outlive claimants every single time.", weights: { craftsmanship: 3, intellect: 2, ambition: 2 }, insightTag: "Superior craft remained your strongest proof." },
      ],
    },
    {
      suffix: "06",
      context: "The Night Voyage",
      prompt: "When facing a long stretch of invisible, unglamorous work with real risk of failure, what sustains you?",
      options: [
        { text: "Daily ritual and unshakeable belief that sunrise belongs to those who hold course.", weights: { leadership: 2, vision: 3, ambition: 2 }, insightTag: "Disciplined daily renewal carried you through dark water." },
        { text: "Stubborn competitive grit—refusing to let chaos or rivals claim the prow.", weights: { courage: 3, independence: 3, ambition: 1 }, insightTag: "Fierce frontier nerve kept you pushing through darkness." },
        { text: "Quiet devotion to the people whose flourishing depends on your steadiness.", weights: { empathy: 3, justice: 2, courage: 2 }, insightTag: "Protective love fueled quiet, unstoppable persistence." },
        { text: "Intellectual absorption in refining the craft one careful stone at a time.", weights: { craftsmanship: 3, intellect: 3 }, insightTag: "Patient absorption in precision sustained your focus." },
      ],
    },
    {
      suffix: "07",
      context: "Healing vs. Force",
      prompt: "A chronic dysfunction threatens a group you protect. Which approach feels truest to your instinct?",
      options: [
        { text: "Diagnose the root pathology precisely and prescribe a decisive cure—even if it stings.", weights: { courage: 2, intellect: 2, justice: 3 }, insightTag: "Surgical candor and healing strength drove your remedy." },
        { text: "Mend broken ties tenderly while quietly mastering the deeper skills needed to protect everyone.", weights: { empathy: 3, strategy: 2, adaptability: 2 }, insightTag: "Compassionate ingenuity guided your restoration." },
        { text: "Institute fair laws and transparent measures so balance becomes self-sustaining.", weights: { justice: 3, vision: 2, diplomacy: 2 }, insightTag: "Fair institutional measure prevented relapse." },
        { text: "Redesign the entire foundation from stone up rather than patching weak mortar.", weights: { craftsmanship: 3, strategy: 2, ambition: 2 }, insightTag: "Foundational redesign replaced temporary fixes." },
      ],
    },
    {
      suffix: "08",
      context: "Vigilance and Ease",
      prompt: "How do you balance watchfulness with enjoyment of life?",
      options: [
        { text: "Effortlessly—you savor beauty, music, and sanctuary while keeping quiet cat-like alertness.", weights: { diplomacy: 3, adaptability: 3, empathy: 1 }, insightTag: "Poised warmth paired seamlessly with quiet alertness." },
        { text: "You stay solemn and vigilant first; genuine peace comes after duty is fulfilled cleanly.", weights: { justice: 3, courage: 2, intellect: 2 }, insightTag: "Steadfast duty took precedence over easy comfort." },
        { text: "You channel intense vitality into bold arenas, thriving where stakes run high.", weights: { ambition: 3, independence: 2, courage: 2 }, insightTag: "High-voltage arenas kept your edge sharp." },
        { text: "You view life in long seasonal cycles—planting patiently, celebrating harvest generously.", weights: { vision: 3, empathy: 2, craftsmanship: 2 }, insightTag: "Patient seasonal rhythm guided your balance." },
      ],
    },
    {
      suffix: "09",
      context: "Arbitrating a Rivalry",
      prompt: "Two gifted leaders appeal to you to settle a bitter deadlock. How do you judge?",
      options: [
        { text: "Weigh every claim against impartial evidence and written precedent.", weights: { intellect: 3, justice: 3, diplomacy: 1 }, insightTag: "Impartial evidence guided your arbitration." },
        { text: "Judge by who holds the clearer long-term vision and rightful stewardship of the realm.", weights: { vision: 3, leadership: 3, strategy: 1 }, insightTag: "Long-horizon stewardship decided legitimacy." },
        { text: "Challenge both in a practical test—let real resourcefulness prove who deserves command.", weights: { adaptability: 3, ambition: 2, courage: 2 }, insightTag: "Practical merit under pressure settled the claim." },
        { text: "Seek a settlement that honors both strengths so civil peace endures afterward.", weights: { diplomacy: 3, empathy: 3 }, insightTag: "Lasting reconciliation guided your settlement." },
      ],
    },
    {
      suffix: "10",
      context: "The True Treasure",
      prompt: "Which inheritance would you guard above gold?",
      options: [
        { text: "A complete library of verified knowledge and lucid records.", weights: { intellect: 3, vision: 2, craftsmanship: 2 }, insightTag: "Preserved knowledge stood above material treasure." },
        { text: "An unbroken legacy of lawful, humane civic renewal.", weights: { empathy: 3, justice: 3, leadership: 1 }, insightTag: "Humane continuity defined lasting wealth for you." },
        { text: "Unmatched personal autonomy and the strength to thrive on any frontier.", weights: { independence: 3, courage: 2, adaptability: 2 }, insightTag: "Frontier self-reliance outweighed gilded comfort." },
        { text: "Mastery of sacred craft that turns thought into timeless form.", weights: { craftsmanship: 3, strategy: 2, ambition: 2 }, insightTag: "Architectural mastery remained your proudest inheritance." },
      ],
    },
    {
      suffix: "11",
      context: "When Boundaries Are Crossed",
      prompt: "Someone mistreats a person under your protection. What happens next?",
      options: [
        { text: "Swift, unmistakable protective force—they learn immediately never to repeat it.", weights: { courage: 3, leadership: 2, justice: 2 }, insightTag: "Fierce protective fire defended your circle." },
        { text: "Measured, inescapable accountability that ensures real restitution.", weights: { justice: 3, strategy: 2, intellect: 2 }, insightTag: "Exact accountability protected integrity cleanly." },
        { text: "Clever strategic countermeasures that strip away their leverage quietly.", weights: { strategy: 3, adaptability: 2, diplomacy: 2 }, insightTag: "Quiet strategic ingenuity neutralized the threat." },
        { text: "Immediate warmth and shelter for the harmed person, followed by firm, clear boundaries.", weights: { empathy: 3, diplomacy: 2, independence: 2 }, insightTag: "Sanctuary and firm boundaries worked hand in hand." },
      ],
    },
    {
      suffix: "12",
      context: "Inscribed on Stone",
      prompt: "Which principle best summarizes the compass you live by?",
      options: [
        { text: "Measure accurately, speak clearly, keep truth balanced.", weights: { intellect: 3, justice: 2, diplomacy: 2 }, insightTag: "Clarity and truthful measure guided your compass." },
        { text: "Rise each dawn, hold order, and renew the horizon.", weights: { leadership: 3, vision: 3, ambition: 1 }, insightTag: "Radiant discipline and vision anchored your path." },
        { text: "Mend what is broken through love, patience, and deep ingenuity.", weights: { empathy: 3, strategy: 2, craftsmanship: 2 }, insightTag: "Restorative wisdom shaped your deepest ethos." },
        { text: "Stay untamed, test stagnant order, and defend the prow when chaos rises.", weights: { independence: 3, courage: 3, adaptability: 1 }, insightTag: "Audacious frontier nerve defined your living ethos." },
      ],
    },
  ],

  norse: [
    {
      suffix: "01",
      context: "The Winter Horizon",
      prompt: "Signs point to a harsh, uncertain season ahead with no easy rescue. How do you face it?",
      options: [
        { text: "Seek rare insight relentlessly—travel, question, and pay whatever learning costs to see the deeper pattern.", weights: { intellect: 3, vision: 3, strategy: 2 }, insightTag: "Relentless inquiry guided your preparation for dark winters." },
        { text: "Stand squarely beside ordinary neighbors, shoulder the heaviest load, and keep spirits warm.", weights: { courage: 3, empathy: 2, leadership: 2 }, insightTag: "Stalwart front-line solidarity anchored your response." },
        { text: "Stock storehouses generously and broker peaceful trade compacts so everyone endures intact.", weights: { diplomacy: 3, empathy: 2, craftsmanship: 2 }, insightTag: "Constructive prosperity and peace-building steadied the season." },
        { text: "Improvise unconventional bargains and nimble detours no cautious council would dare try.", weights: { adaptability: 3, independence: 3, strategy: 1 }, insightTag: "Audacious lateral improvisation opened unseen escapes." },
      ],
    },
    {
      suffix: "02",
      context: "At the Assembly (Thing)",
      prompt: "A dangerous dispute threatens to fracture an oath-bound alliance. What stance do you take?",
      options: [
        { text: "Put your own credibility physically on the line to guarantee fair law holds.", weights: { justice: 3, courage: 3, leadership: 1 }, insightTag: "Oath-bound personal sacrifice anchored your sense of law." },
        { text: "Listen quietly to everything unspoken before offering one decisive piece of counsel.", weights: { vision: 3, diplomacy: 2, empathy: 2 }, insightTag: "Discreet perception shaped your counsel." },
        { text: "Expose hidden vanities with razor wit so entrenched bluster collapses into reality.", weights: { independence: 3, intellect: 2, adaptability: 2 }, insightTag: "Irreverent honesty punctured rigid posturing." },
        { text: "Broker a generous material settlement that restores practical goodwill and harvest.", weights: { diplomacy: 3, empathy: 2, justice: 2 }, insightTag: "Practical peace and shared prosperity won your vote." },
      ],
    },
    {
      suffix: "03",
      context: "The Watch on the Bridge",
      prompt: "What role do you naturally play inside a high-stakes team?",
      options: [
        { text: "Early-warning sentinel—spotting weak signals miles away before danger reaches camp.", weights: { vision: 3, intellect: 2, justice: 2 }, insightTag: "Vigilant foresight kept your team ahead of threats." },
        { text: "Master strategist—weaving narrative, long-term positioning, and specialized allies.", weights: { strategy: 3, leadership: 3, ambition: 1 }, insightTag: "Long-arc orchestration came naturally to you." },
        { text: "Fearless vanguard—clearing the toughest obstacle straight ahead without complaints.", weights: { courage: 3, ambition: 2, craftsmanship: 2 }, insightTag: "Direct valor and grit defined your contribution." },
        { text: "Sovereign magnet—drawing rare talent, richness, and fierce autonomy to the mission.", weights: { independence: 2, diplomacy: 3, empathy: 2 }, insightTag: "Vibrant autonomy and magnetism strengthened the team." },
      ],
    },
    {
      suffix: "04",
      context: "Price of Wisdom",
      prompt: "You discover a demanding discipline that could transform your mastery, yet it requires painful honesty and sustained sacrifice. What do you do?",
      options: [
        { text: "Pay the price willingly—deep sight is never handed to the comfortable.", weights: { intellect: 3, vision: 2, courage: 2 }, insightTag: "You accepted real sacrifice in pursuit of rare depth." },
        { text: "Test whether clever ingenuity can unlock the secret faster with half the suffering.", weights: { adaptability: 3, strategy: 3, independence: 1 }, insightTag: "Inventive cunning sought smarter leverage." },
        { text: "Commit patiently with steady hands—honest craft grows day by day.", weights: { craftsmanship: 3, justice: 2, ambition: 2 }, insightTag: "Steady craftsmanship won out over shortcuts." },
        { text: "Weigh how it affects the people who depend on your presence before taking the vow.", weights: { empathy: 3, diplomacy: 2, vision: 2 }, insightTag: "Stewardship of loved ones shaped personal vows." },
      ],
    },
    {
      suffix: "05",
      context: "Unspoken Knowledge",
      prompt: "You already foresee how a tense personal situation will unfold, though nobody has asked you directly. How do you handle what you know?",
      options: [
        { text: "Keep discreet counsel—speak only the precise words that protect without causing needless panic.", weights: { vision: 3, diplomacy: 3, empathy: 1 }, insightTag: "Discreet protective foresight guided your silence." },
        { text: "Sound the horn clearly and early so everyone has time to prepare properly.", weights: { justice: 3, courage: 2, leadership: 2 }, insightTag: "Clear, timely warning reflected your fidelity to duty." },
        { text: "Quietly maneuver behind the scenes to tilt outcomes in your preferred direction.", weights: { strategy: 3, intellect: 2, ambition: 2 }, insightTag: "Quiet strategic positioning preceded public speech." },
        { text: "Drop a sharp, playful hint that makes the complacent look twice.", weights: { adaptability: 3, independence: 3 }, insightTag: "Sly timing jarred complacency awake." },
      ],
    },
    {
      suffix: "06",
      context: "Dealing with Rivals",
      prompt: "A formidable rival challenges your standing openly. What is your instinct?",
      options: [
        { text: "Step forward with hearty confidence and settle it cleanly in daylight.", weights: { courage: 3, leadership: 2, justice: 2 }, insightTag: "Straightforward daylight nerve guided your answer." },
        { text: "Out-think them across three angles so their strength misses empty air.", weights: { strategy: 3, intellect: 2, adaptability: 2 }, insightTag: "Strategic agility turned brute force aside." },
        { text: "Hold sovereign pride and pick your battles only when the prize genuinely matters.", weights: { independence: 3, ambition: 2, diplomacy: 2 }, insightTag: "Discerning sovereignty chose only worthy contests." },
        { text: "Seek constructive peace if fair honor allows—war burns harvests everybody needs.", weights: { empathy: 3, diplomacy: 3 }, insightTag: "Peaceful abundance mattered more than prideful feuds." },
      ],
    },
    {
      suffix: "07",
      context: "Craft of the Treasure",
      prompt: "When creating something rare, what matters most to you?",
      options: [
        { text: "Reliable utility that protects ordinary people day after day.", weights: { craftsmanship: 3, empathy: 2, justice: 2 }, insightTag: "Practical, protective craft came first." },
        { text: "Breathtaking beauty and unmistakable richness worthy of sovereign taste.", weights: { craftsmanship: 2, diplomacy: 2, ambition: 3 }, insightTag: "Magnetic beauty and excellence drove your standards." },
        { text: "Clever design that folds, adapts, or surprises anyone expecting ordinary tools.", weights: { adaptability: 3, intellect: 3, craftsmanship: 1 }, insightTag: "Ingenious versatility defined your best work." },
        { text: "Symbolic meaning that carries story and foresight across generations.", weights: { vision: 3, intellect: 2, independence: 2 }, insightTag: "Deep narrative resonance elevated the work." },
      ],
    },
    {
      suffix: "08",
      context: "Keeping Your Word",
      prompt: "An earlier promise turns out to cost far more than anyone foresaw when you gave it. What do you do?",
      options: [
        { text: "Honor it to the letter regardless of personal cost—an oath is who you are.", weights: { justice: 3, courage: 3, independence: 1 }, insightTag: "Unbending honor outranked personal comfort." },
        { text: "Find an inventive loophole or renegotiation that satisfies the spirit without ruin.", weights: { adaptability: 3, strategy: 2, diplomacy: 2 }, insightTag: "Nimble reframing protected survival without collapse." },
        { text: "Speak candidly with the other party to reach a fair, humane adjustment.", weights: { diplomacy: 3, empathy: 3 }, insightTag: "Open, humane dialogue guided fair adjustment." },
        { text: "Assess the larger long-term stakes—sometimes a greater duty overrides a smaller pledge.", weights: { vision: 3, strategy: 2, leadership: 2 }, insightTag: "Macro strategic horizons weighed heavier than narrow letters." },
      ],
    },
    {
      suffix: "09",
      context: "Choosing Companions",
      prompt: "Which trait draws you fastest toward a lifelong ally?",
      options: [
        { text: "Sharp curiosity and love of layered conversation.", weights: { intellect: 3, vision: 2, independence: 2 }, insightTag: "Intellectual hunger drew your deepest respect." },
        { text: "Stalwart loyalty—someone who shows up in bad weather without needing persuasion.", weights: { courage: 3, empathy: 2, justice: 2 }, insightTag: "Dependable loyalty outweighed polished charm." },
        { text: "Fierce vitality, independence, and refined appreciation for life.", weights: { independence: 3, diplomacy: 2, ambition: 2 }, insightTag: "Vibrant sovereign spirit sparked genuine kinship." },
        { text: "Inventive wit and courage to laugh at rigid dogma.", weights: { adaptability: 3, intellect: 2, independence: 2 }, insightTag: "Quicksilver originality kept partnerships alive." },
      ],
    },
    {
      suffix: "10",
      context: "The Gathering Storm",
      prompt: "When a long-feared crisis finally arrives on schedule, how do you behave?",
      options: [
        { text: "Unshaken—you saw this hour coming and prepared every contingency cleanly.", weights: { vision: 3, strategy: 3, leadership: 1 }, insightTag: "Prepared foresight kept you serene in the storm." },
        { text: "Fierce and direct—you step to the front line and hold ground for your own.", weights: { courage: 3, justice: 2, leadership: 2 }, insightTag: "Front-line courage defined your crisis posture." },
        { text: "Warm and sheltering—keeping kin safe and cohesive beneath one roof.", weights: { empathy: 3, diplomacy: 2, craftsmanship: 2 }, insightTag: "Protective shelter anchored your household." },
        { text: "Fast and improvisational—turning shifting chaos into surprising tactical advantage.", weights: { adaptability: 3, ambition: 2, independence: 2 }, insightTag: "Rapid improvisation thrived amidst turbulence." },
      ],
    },
    {
      suffix: "11",
      context: "What Defines Good Fortune",
      prompt: "To you, what does genuine prosperity look like?",
      options: [
        { text: "Peaceful seasons, abundant harvests, and generous tables shared freely.", weights: { empathy: 3, diplomacy: 2, justice: 2 }, insightTag: "Shared abundance and peace embodied fortune." },
        { text: "Unfettered freedom to choose your own path, allies, and standards.", weights: { independence: 3, ambition: 2, courage: 2 }, insightTag: "Sovereign agency defined true wealth." },
        { text: "Deep wisdom and stories worth remembering centuries later.", weights: { intellect: 3, vision: 3, craftsmanship: 1 }, insightTag: "Insight and enduring story outlasted gold." },
        { text: "Unblemished honor and a community safeguarded on your watch.", weights: { justice: 3, leadership: 2, courage: 2 }, insightTag: "Steadfast watchkeeping and honor meant everything." },
      ],
    },
    {
      suffix: "12",
      context: "Final Horizon",
      prompt: "Even knowing every institution eventually changes, what keeps you committed?",
      options: [
        { text: "The dignity of how you meet the test—courage and honor never expire.", weights: { courage: 3, justice: 3, leadership: 1 }, insightTag: "Timeless honor fueled your endurance." },
        { text: "Curiosity to keep learning and weaving sharper patterns to the very last page.", weights: { intellect: 3, vision: 2, strategy: 2 }, insightTag: "Relentless curiosity kept every chapter luminous." },
        { text: "Love for the people and beauty worth guarding right here and now.", weights: { empathy: 3, diplomacy: 2, craftsmanship: 2 }, insightTag: "Warm devotion to living beauty sustained you." },
        { text: "The spark of reinvention—every ending is also raw clay for the bold.", weights: { adaptability: 3, independence: 3, ambition: 1 }, insightTag: "Fearless renewal energized your horizon." },
      ],
    },
  ],

  hindu: [
    {
      suffix: "01",
      context: "Crossroads of Duty",
      prompt: "A decisive moment demands choosing between comfortable loyalty and difficult rightful action. How do you find clarity?",
      options: [
        { text: "Step back above ego and anxiety to see what serves higher balance and rightful duty.", weights: { strategy: 3, vision: 3, justice: 2 }, insightTag: "Detached strategic clarity illuminated rightful action." },
        { text: "Study deeper principles quietly until truth separates cleanly from noise.", weights: { intellect: 3, craftsmanship: 2, vision: 2 }, insightTag: "Disciplined discernment cut through confusion." },
        { text: "Stand serene and unconquerable—protect the vulnerable decisively without flinching.", weights: { courage: 3, leadership: 3, justice: 2 }, insightTag: "Composed protective courage answered the test." },
        { text: "Look for a practical, warm-hearted path that clears obstacles without needless ruin.", weights: { empathy: 3, diplomacy: 3, adaptability: 1 }, insightTag: "Practical goodwill sought constructive resolution." },
      ],
    },
    {
      suffix: "02",
      context: "Beginning a Great Work",
      prompt: "You are launching an ambitious civic or creative undertaking. What is your very first priority?",
      options: [
        { text: "Exact blueprints, load-bearing craftsmanship, and reliable tooling.", weights: { craftsmanship: 3, intellect: 2, vision: 2 }, insightTag: "Architectural precision laid your foundation." },
        { text: "Spotting practical bottlenecks early and welcoming collaborators with warmth and clarity.", weights: { adaptability: 3, diplomacy: 2, empathy: 2 }, insightTag: "Clearing early obstacles with goodwill opened the path." },
        { text: "Establishing clean order, aesthetic grace, and generous flow so enterprise thrives.", weights: { ambition: 2, diplomacy: 3, craftsmanship: 2 }, insightTag: "Graceful order and flourishing set your tone." },
        { text: "Stripping away vanity and dead habits so the venture starts from authentic stillness.", weights: { independence: 3, vision: 2, courage: 2 }, insightTag: "Essentialist honesty cleared away false starts." },
      ],
    },
    {
      suffix: "03",
      context: "When Noise Overwhelms",
      prompt: "Public debate around an important issue turns shallow, polarized, and theatrical. How do you respond?",
      options: [
        { text: "Elevate the room through articulate scholarship, art, or lucid framing.", weights: { intellect: 3, craftsmanship: 2, diplomacy: 2 }, insightTag: "Eloquent clarity lifted discourse above noise." },
        { text: "Withdraw into calm solitude until deeper perspective matures—never chase empty clamor.", weights: { independence: 3, vision: 3, intellect: 1 }, insightTag: "Inner stillness protected your discernment." },
        { text: "Mediate with playful calm and sharp reframing so entrenched rivals remember shared purpose.", weights: { strategy: 3, diplomacy: 3, adaptability: 2 }, insightTag: "Disarming wit and strategic counsel cooled heat." },
        { text: "Hold the institutional center steady so vital daily work keeps serving everyone.", weights: { leadership: 3, empathy: 2, justice: 2 }, insightTag: "Steady preservation protected collective balance." },
      ],
    },
    {
      suffix: "04",
      context: "Facing Intimidation",
      prompt: "An entrenched, arrogant force tries to bully a team or community into submission. What rises in you?",
      options: [
        { text: "Calm, radiant fearlessness—integrating every skill you have to dismantle tyranny cleanly.", weights: { courage: 3, leadership: 3, justice: 2 }, insightTag: "Serene, unstoppable protective power stepped forward." },
        { text: "Clever asymmetric counsel—guiding allies to strike the exact hinge point.", weights: { strategy: 3, adaptability: 2, intellect: 2 }, insightTag: "Sharp strategic timing outweighed raw force." },
        { text: "Quiet radical detachment—refusing to play their status game at all.", weights: { independence: 3, courage: 2, vision: 2 }, insightTag: "Sovereign indifference stripped intimidation of power." },
        { text: "Patient systemic defense—strengthening lawful bonds until balance returns.", weights: { justice: 3, empathy: 2, leadership: 2 }, insightTag: "Steadfast institutional balance outlasted aggression." },
      ],
    },
    {
      suffix: "05",
      context: "The Nature of Abundance",
      prompt: "What does a genuinely flourishing life look like to you?",
      options: [
        { text: "Well-ordered enterprise, beauty, hospitality, and generous wealth shared widely.", weights: { diplomacy: 2, ambition: 3, empathy: 2, craftsmanship: 1 }, insightTag: "Generous, graceful abundance reflected your spirit." },
        { text: "Lifelong learning, eloquence, music, and serene clarity of mind.", weights: { intellect: 3, craftsmanship: 3, vision: 1 }, insightTag: "Intellectual and artistic clarity meant more than trophies." },
        { text: "Deep inner freedom unchained from vanity, paired with fierce authenticity.", weights: { independence: 3, vision: 2, courage: 2 }, insightTag: "Inner sovereignty outshone external applause." },
        { text: "Leaving enduring civic architecture and ingenious tools serving generations.", weights: { craftsmanship: 3, strategy: 2, ambition: 2 }, insightTag: "Enduring architectural utility anchored your ideal." },
      ],
    },
    {
      suffix: "06",
      context: "Guiding a Hesitant Ally",
      prompt: "A capable friend freezes right before a decisive moment of their life. How do you help them?",
      options: [
        { text: "Clarify the higher stakes calmly until fear dissolves into focused, steady action.", weights: { strategy: 2, vision: 3, diplomacy: 2 }, insightTag: "Lucid counsel turned doubt into composed action." },
        { text: "Stand squarely beside them with warm humor and clear practical first steps.", weights: { empathy: 3, adaptability: 3, intellect: 1 }, insightTag: "Approachable warmth and practical triage unlocked movement." },
        { text: "Remind them fiercely of their own strength until they stand tall on their own feet.", weights: { courage: 3, leadership: 2, independence: 2 }, insightTag: "Fierce belief rekindled their sovereign nerve." },
        { text: "Show them the clean craftsmanship of the process so results stop feeling overwhelming.", weights: { craftsmanship: 3, intellect: 2, empathy: 1 }, insightTag: "Breaking work into clean craft restored calm." },
      ],
    },
    {
      suffix: "07",
      context: "Cycles of Change",
      prompt: "An old structure has clearly reached the end of its natural season. What is your instinct?",
      options: [
        { text: "Release it cleanly without clinging—endings clear fertile ground for renewal.", weights: { independence: 3, vision: 3, courage: 1 }, insightTag: "Fearless release made room for authentic renewal." },
        { text: "Adapt its core purpose gracefully so continuity survives in a new form.", weights: { adaptability: 3, leadership: 2, empathy: 2 }, insightTag: "Adaptive preservation kept core harmony alive." },
        { text: "Salvage the finest engineering principles and draft an upgraded architecture.", weights: { craftsmanship: 3, strategy: 2, intellect: 2 }, insightTag: "Master-builder iteration elevated the next era." },
        { text: "Host a generous transition that honors past contributors while welcoming new abundance.", weights: { diplomacy: 3, empathy: 2, ambition: 2 }, insightTag: "Gracious transition preserved goodwill and flow." },
      ],
    },
    {
      suffix: "08",
      context: "Your Quiet Edge",
      prompt: "Which strength do people consistently discover in you only after working closely together?",
      options: [
        { text: "An unexpectedly playful, nimble strategic mind beneath calm warmth.", weights: { strategy: 3, adaptability: 3, diplomacy: 2 }, insightTag: "Nimble insight beneath warmth surprised collaborators." },
        { text: "Exacting engineering discipline and quiet mastery of complex tools.", weights: { craftsmanship: 3, intellect: 3 }, insightTag: "Rigorous technical depth stood behind your results." },
        { text: "Unbending courage and protective steel beneath serene poise.", weights: { courage: 3, justice: 3, empathy: 1 }, insightTag: "Serene strength held firm under real fire." },
        { text: "Deep, unhurried stillness immune to panic or ego.", weights: { independence: 3, vision: 3 }, insightTag: "Unshakeable inner composure steadied rooms." },
      ],
    },
    {
      suffix: "09",
      context: "Resolving Bottlenecks",
      prompt: "A project is tangled in red tape, competing egos, and missed details. How do you untangle it?",
      options: [
        { text: "Remove practical friction step by step with patience, humor, and clever shortcuts.", weights: { adaptability: 3, intellect: 2, empathy: 2 }, insightTag: "Grounded obstacle-clearing restored smooth flow." },
        { text: "Redraw the entire system architecture cleanly so responsibilities never collide.", weights: { craftsmanship: 3, strategy: 3 }, insightTag: "Clean structural design ended recurring chaos." },
        { text: "Align the leadership around fair stewardship and shared dharma.", weights: { leadership: 3, justice: 2, vision: 2 }, insightTag: "Shared ethical alignment unified scattered actors." },
        { text: "Refresh the environment with beauty, order, and clear incentives so pride returns.", weights: { diplomacy: 3, ambition: 2, craftsmanship: 2 }, insightTag: "Restoring order and pride re-energized performance." },
      ],
    },
    {
      suffix: "10",
      context: "Voice and Expression",
      prompt: "How do you most naturally leave a mark on people?",
      options: [
        { text: "Through lucid writing, learning, music, or thoughtful teaching.", weights: { intellect: 3, craftsmanship: 2, diplomacy: 2 }, insightTag: "Eloquence and study left an unmistakable imprint." },
        { text: "Through decisive, poised leadership when difficult stakes demand courage.", weights: { leadership: 3, courage: 3, ambition: 1 }, insightTag: "Commanding poise under stakes left deep respect." },
        { text: "Through steady reliability—preserving balance quietly year after year.", weights: { empathy: 3, justice: 3, vision: 1 }, insightTag: "Enduring stewardship earned quiet reverence." },
        { text: "Through radical authenticity that gives others permission to shed illusions.", weights: { independence: 3, vision: 2, courage: 2 }, insightTag: "Unfiltered authenticity awakened clarity in others." },
      ],
    },
    {
      suffix: "11",
      context: "Evaluating Success",
      prompt: "At the close of a demanding chapter, what question matters most to you?",
      options: [
        { text: "Did I act cleanly, wholeheartedly, and without clinging to vanity?", weights: { vision: 3, justice: 2, independence: 2 }, insightTag: "Integrity of action outranked applause." },
        { text: "Does what we built stand true, balanced, and useful for generations?", weights: { craftsmanship: 3, strategy: 2, vision: 2 }, insightTag: "Structural permanence measured true success." },
        { text: "Are the people and community genuinely more nourished, peaceful, and prosperous?", weights: { empathy: 3, diplomacy: 2, ambition: 2 }, insightTag: "Shared flourishing served as your true ledger." },
        { text: "Did we defend what was right without surrendering to intimidation?", weights: { courage: 3, leadership: 2, justice: 2 }, insightTag: "Fearless defense of standards crowned the work." },
      ],
    },
    {
      suffix: "12",
      context: "Center of Gravity",
      prompt: "Which image best mirrors how you move through complexity?",
      options: [
        { text: "A steady charioteer reading every angle of the field with serene composure.", weights: { strategy: 3, diplomacy: 2, vision: 2 }, insightTag: "Composed strategic clarity anchored your movement." },
        { text: "A clear river nourishing scholarship, art, and unhurried discernment.", weights: { intellect: 3, craftsmanship: 2, empathy: 2 }, insightTag: "Lucid flow and study reflected your spirit." },
        { text: "An unconquerable guardian standing calm on the ridge against storm clouds.", weights: { courage: 3, leadership: 3, justice: 1 }, insightTag: "Sovereign protective calm defined your bearing." },
        { text: "A warm lamp lighting an orderly threshold welcoming auspicious beginnings.", weights: { diplomacy: 2, adaptability: 3, empathy: 2 }, insightTag: "Auspicious warmth and pragmatism guided your presence." },
      ],
    },
  ],

  chinese: [
    {
      suffix: "01",
      context: "The Examination Hall",
      prompt: "An institution struggles between entrenched privilege and genuine merit. Where do you focus your energy?",
      options: [
        { text: "Elevate clear scholarship, rigorous prose, and fair standards that reward real mastery.", weights: { intellect: 3, justice: 3, diplomacy: 1 }, insightTag: "Scholarly merit and lucid ethics anchored your stance." },
        { text: "Challenge the smug hierarchy directly—shake up stagnant rooms through undeniable audacity.", weights: { independence: 3, courage: 3, ambition: 2 }, insightTag: "Irrepressible defiance confronted hollow rank." },
        { text: "Build practical, superior tools and structures that outperform credentials in the real world.", weights: { craftsmanship: 3, adaptability: 2, intellect: 2 }, insightTag: "Real-world engineering outshone empty rank." },
        { text: "Draft a foundational framework that clarifies order across the entire system.", weights: { vision: 3, strategy: 3, leadership: 1 }, insightTag: "First-principles architecture restructured the whole." },
      ],
    },
    {
      suffix: "02",
      context: "A Fractured Sky",
      prompt: "A major systemic breakdown hits unexpectedly, leaving people exposed and anxious. What do you do first?",
      options: [
        { text: "Gather the exact materials needed calmly and repair the breach with skilled, compassionate hands.", weights: { empathy: 3, craftsmanship: 3, courage: 2 }, insightTag: "Compassionate hands-on repair restored stability." },
        { text: "Hold the line fiercely so nobody exploits the chaos against your sworn allies.", weights: { courage: 3, justice: 3, leadership: 2 }, insightTag: "Unshakeable righteous loyalty guarded the breach." },
        { text: "Study the underlying pattern behind the failure so the fix prevents future cycles.", weights: { intellect: 3, vision: 3, strategy: 1 }, insightTag: "Pattern literacy shaped a lasting remedy." },
        { text: "Improvise dazzlingly fast—leap straight into the heart of the crisis and flip the odds.", weights: { adaptability: 3, courage: 2, independence: 2 }, insightTag: "Fearless agility turned crisis into momentum." },
      ],
    },
    {
      suffix: "03",
      context: "Observation in Nature",
      prompt: "You notice a subtle mechanical detail in the everyday world that nobody else paid attention to. What happens next?",
      options: [
        { text: "You turn it directly into a precision tool or joinery method that solves an old problem.", weights: { craftsmanship: 3, intellect: 2, adaptability: 2 }, insightTag: "Sharp observation sparked practical invention." },
        { text: "You distill it into an overarching symbolic model that explains wider human patterns.", weights: { vision: 3, intellect: 3, strategy: 2 }, insightTag: "Cosmological pattern-making turned observation into framework." },
        { text: "You test how it can give an underdog unexpected leverage in a tough contest.", weights: { strategy: 2, adaptability: 3, independence: 2 }, insightTag: "Clever lateral leverage energized your curiosity." },
        { text: "You record it cleanly so students and future makers can learn from it.", weights: { diplomacy: 2, empathy: 2, intellect: 2, justice: 1 }, insightTag: "Generous teaching preserved the insight." },
      ],
    },
    {
      suffix: "04",
      context: "A Tempting Bribe",
      prompt: "A powerful rival offers generous rewards and status if you abandon a struggling ally whose fortunes look bleak. How do you reply?",
      options: [
        { text: "Decline with quiet dignity—sworn loyalty and righteousness are not for sale at any price.", weights: { justice: 3, courage: 3, leadership: 1 }, insightTag: "Unbuyable righteousness defined your answer." },
        { text: "Play along just enough to gather vital intelligence, then outmaneuver the trap cleanly.", weights: { strategy: 3, adaptability: 3, independence: 1 }, insightTag: "Sharp tactical wit outfoxed the snare." },
        { text: "Refuse openly and call out their coercion—you will not let bullies rewrite the rules.", weights: { independence: 3, courage: 3 }, insightTag: "Incandescent refusal stood up to coercion." },
        { text: "Decline gracefully while protecting wider peace and avoiding unnecessary escalation.", weights: { diplomacy: 3, empathy: 2, vision: 2 }, insightTag: "Poised diplomacy preserved both honor and harmony." },
      ],
    },
    {
      suffix: "05",
      context: "Discipline vs. Freedom",
      prompt: "How do you relate to strict rules and inherited expectations?",
      options: [
        { text: "You test every ceiling fiercely—only discipline you freely respect can channel your energy.", weights: { independence: 3, ambition: 3, adaptability: 2 }, insightTag: "Self-authored discipline unlocked your full velocity." },
        { text: "You honor thoughtful structure because clear standards protect fairness and civilization.", weights: { justice: 3, intellect: 2, leadership: 2 }, insightTag: "Ethical order protected collective fairness." },
        { text: "You respect physical and structural laws—good joinery obeys reality, not empty pomp.", weights: { craftsmanship: 3, intellect: 2, independence: 1 }, insightTag: "Empirical craft laws guided your respect." },
        { text: "You treat rules as living frameworks meant to shelter and uplift human beings.", weights: { empathy: 3, vision: 2, diplomacy: 2 }, insightTag: "Human flourishing stayed above rigid formalism." },
      ],
    },
    {
      suffix: "06",
      context: "The Long Journey",
      prompt: "You commit to a grueling multi-year mission filled with eighty-one unexpected detours. What keeps you going?",
      options: [
        { text: "Irrepressible spirit, playful ingenuity, and fierce protection of your companions.", weights: { adaptability: 3, courage: 3, ambition: 1 }, insightTag: "Spirited resourcefulness carried the journey forward." },
        { text: "Unshakeable oath-keeping—once pledged, you see the road through to the end.", weights: { justice: 3, leadership: 2, courage: 2 }, insightTag: "Steadfast fidelity never wavered on long roads." },
        { text: "Steady daily study and refinement—growing wiser at every crossing.", weights: { intellect: 3, craftsmanship: 2, vision: 2 }, insightTag: "Quiet cultivation sustained long horizons." },
        { text: "Compassion for the people waiting at the far end of the road.", weights: { empathy: 3, diplomacy: 2, vision: 2 }, insightTag: "Deep empathy anchored your endurance." },
      ],
    },
    {
      suffix: "07",
      context: "Starting Completely Over",
      prompt: "Suppose an unfair setback strips away your title, tools, and support overnight. What do you do?",
      options: [
        { text: "Remake yourself from clean ground with fierce willpower—nobody owns your identity.", weights: { independence: 3, courage: 3, ambition: 2 }, insightTag: "Radical self-reinvention turned loss into rebirth." },
        { text: "Sit down calmly with raw wood and simple tools—true skill rebuilds wealth rapidly.", weights: { craftsmanship: 3, adaptability: 2, intellect: 2 }, insightTag: "Unshakeable craft skill guaranteed renewal." },
        { text: "Draw on your reputation for integrity and trusted friendships to rebuild together.", weights: { justice: 2, diplomacy: 3, empathy: 2 }, insightTag: "Trusted relationships formed your safety net." },
        { text: "Step back, read the shifting cycle clearly, and plan a stronger second architecture.", weights: { vision: 3, strategy: 3, leadership: 1 }, insightTag: "Cycle-literate strategy designed the comeback." },
      ],
    },
    {
      suffix: "08",
      context: "Craft of Persuasion",
      prompt: "When you need to win over skeptical elders or decision-makers, what works best for you?",
      options: [
        { text: "Clear, elegant written reasoning grounded in history and merit.", weights: { intellect: 3, diplomacy: 3, vision: 1 }, insightTag: "Scholarly clarity and elegance persuaded skeptics." },
        { text: "Setting a flawless physical prototype squarely on the table.", weights: { craftsmanship: 3, ambition: 2, strategy: 2 }, insightTag: "Tangible engineering settled debate instantly." },
        { text: "Quiet gravitas and an impeccable track record of kept promises.", weights: { leadership: 3, justice: 3 }, insightTag: "Earned moral gravitas commanded agreement." },
        { text: "Bold, disarming demonstration that shatters low expectations in seconds.", weights: { courage: 2, adaptability: 3, independence: 2 }, insightTag: "Audacious proof broke skeptical ceilings." },
      ],
    },
    {
      suffix: "09",
      context: "Role in the Guild",
      prompt: "Inside a creative workshop or council, how do others naturally rely on you?",
      options: [
        { text: "As master framer—seeing the deep symmetry connecting every piece.", weights: { vision: 3, intellect: 2, craftsmanship: 2 }, insightTag: "Structural vision unified the workshop." },
        { text: "As guardian of standards and fairness—keeping alliances honest.", weights: { justice: 3, leadership: 2, empathy: 2 }, insightTag: "Principled reliability guarded the group." },
        { text: "As wild card—solving impossible knots no textbook covers.", weights: { adaptability: 3, independence: 3, strategy: 1 }, insightTag: "Creative audacity solved unscripted puzzles." },
        { text: "As mender—stepping in tenderly whenever strain threatens collapse.", weights: { empathy: 3, craftsmanship: 2, diplomacy: 2 }, insightTag: "Restorative care held the guild whole." },
      ],
    },
    {
      suffix: "10",
      context: "Responding to Arrogance",
      prompt: "An overbearing authority mistreats ordinary craftspeople or townsfolk. What happens inside you?",
      options: [
        { text: "Immediate fiery defiance—you confront the bully without calculating polite odds.", weights: { courage: 3, independence: 3, justice: 2 }, insightTag: "Fierce moral fire rose instantly against bullying." },
        { text: "Measured, formidable intervention—establishing clear accountability and protection.", weights: { leadership: 3, justice: 3, courage: 1 }, insightTag: "Dignified righteous authority stepped in." },
        { text: "Playful subversion—humiliating hollow arrogance through sharp wit until they back down.", weights: { adaptability: 3, strategy: 2, diplomacy: 2 }, insightTag: "Clever subversion punctured pompous abuse." },
        { text: "Quietly organizing protection and lasting institutional reform so abuse cannot return.", weights: { empathy: 2, vision: 3, intellect: 2 }, insightTag: "Durable institutional reform replaced fragile outrage." },
      ],
    },
    {
      suffix: "11",
      context: "Enduring Symbols",
      prompt: "Which tool feels closest to how you shape the world?",
      options: [
        { text: "A fine ink brush and scroll—crystallizing clarity, merit, and wisdom.", weights: { intellect: 3, diplomacy: 2, vision: 2 }, insightTag: "Lucid letters and scholarship shaped your path." },
        { text: "A carpenter’s square and compass—giving durable pattern and repair to raw chaos.", weights: { craftsmanship: 3, strategy: 2, empathy: 2 }, insightTag: "Measure, craft, and repair defined your hands." },
        { text: "A balanced ceremonial blade—guarding sworn trust and righteous courage.", weights: { courage: 3, justice: 3, leadership: 1 }, insightTag: "Honor and steadfast courage stood first." },
        { text: "A shifting iron staff—expanding or shrinking effortlessly to match any challenge.", weights: { adaptability: 3, ambition: 3, independence: 2 }, insightTag: "Boundless adaptability and audacity defined your edge." },
      ],
    },
    {
      suffix: "12",
      context: "Measure of a Life",
      prompt: "What verdict from future generations would mean the most to you?",
      options: [
        { text: "They kept every oath and stood unbuyable in turbulent times.", weights: { justice: 3, courage: 2, leadership: 2 }, insightTag: "Unblemished righteousness crowned your ideal." },
        { text: "They built foundational patterns and tools humanity still uses.", weights: { craftsmanship: 3, vision: 3, intellect: 1 }, insightTag: "Civilizational invention outlived your era." },
        { text: "They mended broken skies and sheltered life with skilled compassion.", weights: { empathy: 3, diplomacy: 2, craftsmanship: 2 }, insightTag: "Restorative care defined a worthy legacy." },
        { text: "They refused every cage and turned bold spirit into legendary mastery.", weights: { independence: 3, ambition: 3, adaptability: 2 }, insightTag: "Untamed mastery and freedom anchored your story." },
      ],
    },
  ],

  korean: [
    {
      suffix: "01",
      context: "Founding a Settlement",
      prompt: "Disparate clans with different habits must unite to build a thriving valley settlement. How do you guide the founding?",
      options: [
        { text: "Anchor everyone in a shared humanist ethos—building laws and harvests that broadly benefit all.", weights: { leadership: 3, vision: 3, justice: 2 }, insightTag: "Unifying civic humanism guided your foundation." },
        { text: "Organize clear ministries of craft, medicine, grain, and learning so practical competence thrives.", weights: { intellect: 3, strategy: 3, craftsmanship: 2 }, insightTag: "Structured civic architecture turned ideals into daily order." },
        { text: "Step directly into hard trials to win new seeds and alliances on your own daring merit.", weights: { courage: 3, adaptability: 3, ambition: 2 }, insightTag: "Audacious personal enterprise brought home new abundance." },
        { text: "Ensure forgotten or marginalized voices are welcomed warmly so quiet wounds heal early.", weights: { empathy: 3, diplomacy: 3 }, insightTag: "Compassionate inclusion formed your foundation." },
      ],
    },
    {
      suffix: "02",
      context: "A Closed Gate",
      prompt: "You are barred from a vital arena of learning or leadership because of rigid convention. What do you do?",
      options: [
        { text: "Disguise your approach, outwork every insider, and prove mastery nobody can deny.", weights: { adaptability: 3, ambition: 3, independence: 2 }, insightTag: "Audacious resourcefulness broke closed gates cleanly." },
        { text: "Reform the charter openly through calm reasoning and coalition-building.", weights: { justice: 3, diplomacy: 2, leadership: 2 }, insightTag: "Principled institutional reform widened the door." },
        { text: "Take the longer, harder outer road quietly until you return bearing medicine nobody inside possesses.", weights: { empathy: 2, courage: 3, vision: 2 }, insightTag: "Quiet indomitable endurance outlasted exclusion." },
        { text: "Build sovereign depth in your own domain until the gatekeepers eventually come to you.", weights: { intellect: 2, strategy: 2, independence: 3 }, insightTag: "Deep sovereign mastery inverted the balance." },
      ],
    },
    {
      suffix: "03",
      context: "Reading the Tides",
      prompt: "Before launching a major voyage or enterprise, what signal do you trust most?",
      options: [
        { text: "Deep cyclical tides—waiting calmly beneath the surface until timing turns auspicious.", weights: { vision: 3, strategy: 2, leadership: 2 }, insightTag: "Patient tidal timing governed your commitment." },
        { text: "Systematic preparation across skills, health, and logistics.", weights: { intellect: 3, craftsmanship: 3 }, insightTag: "Methodical preparation reduced blind luck." },
        { text: "Your own sharpened instincts and readiness to pivot mid-crossing.", weights: { adaptability: 3, courage: 2, independence: 2 }, insightTag: "Nimble self-reliance carried you across rough water." },
        { text: "Whether the whole community is aligned and protected for the crossing.", weights: { empathy: 3, diplomacy: 2, justice: 2 }, insightTag: "Shared readiness anchored every departure." },
      ],
    },
    {
      suffix: "04",
      context: "Forgiving an Old Wound",
      prompt: "Someone who once overlooked or mistreated you now faces an urgent crisis where only you can help. How do you respond?",
      options: [
        { text: "Cross the threshold anyway—compassion and healing are stronger than nursing bitterness.", weights: { empathy: 3, courage: 3, diplomacy: 1 }, insightTag: "Extraordinary grace overcame old injury." },
        { text: "Help cleanly, while negotiating clear, fair terms that establish mutual respect permanently.", weights: { strategy: 3, justice: 2, independence: 2 }, insightTag: "Clear-eyed boundaries paired with capability." },
        { text: "Step in with dignified civic stewardship—the broader community matters more than personal slights.", weights: { leadership: 3, justice: 2, vision: 2 }, insightTag: "Civic duty rose above personal grievance." },
        { text: "Diagnose what caused their failure so real reform accompanies the rescue.", weights: { intellect: 3, craftsmanship: 2, strategy: 2 }, insightTag: "Structural diagnosis ensured lasting repair." },
      ],
    },
    {
      suffix: "05",
      context: "Testing Patience",
      prompt: "Transformation demands enduring a long, quiet stretch of disciplined patience without shortcuts. How do you handle it?",
      options: [
        { text: "Hold steady with composed dignity—enduring foundations are never rushed.", weights: { vision: 3, leadership: 2, justice: 2 }, insightTag: "Patient dignity built lasting legitimacy." },
        { text: "Use the quiet season to study deeply and sharpen practical crafts.", weights: { intellect: 3, craftsmanship: 3 }, insightTag: "Disciplined study turned waiting into strength." },
        { text: "Stay resourceful and active—testing clever ways to turn waiting into real leverage.", weights: { adaptability: 3, ambition: 2, strategy: 2 }, insightTag: "Restless enterprise kept momentum alive." },
        { text: "Lean on quiet devotion to the people whose well-being makes endurance worthwhile.", weights: { empathy: 3, courage: 2, diplomacy: 2 }, insightTag: "Heartfelt devotion powered steadfast endurance." },
      ],
    },
    {
      suffix: "06",
      context: "Stewardship of Harvest",
      prompt: "After a hard-won success brings real abundance, what is your priority?",
      options: [
        { text: "Distribute seeds, craft, and knowledge widely so every household can grow its own future.", weights: { craftsmanship: 2, empathy: 3, ambition: 2 }, insightTag: "Sharing lasting capability multiplied abundance." },
        { text: "Codify fair institutions and education so prosperity lasts across generations.", weights: { leadership: 3, intellect: 2, justice: 2 }, insightTag: "Institutional stewardship protected the harvest." },
        { text: "Safeguard deep reserves calmly against unpredictable future storms.", weights: { strategy: 3, vision: 3 }, insightTag: "Deep farsighted stewardship buffered future shocks." },
        { text: "Keep traveling—seeking the next frontier where bold agency is needed.", weights: { independence: 3, courage: 2, adaptability: 2 }, insightTag: "Sovereign curiosity moved toward new horizons." },
      ],
    },
    {
      suffix: "07",
      context: "Confronting Treachery",
      prompt: "Midway through a delicate mission, an insider tries to sabotage your work from jealousy. How do you handle it?",
      options: [
        { text: "Outsmart the trap with sharper tactics and turn their scheme into your decisive victory.", weights: { strategy: 3, adaptability: 3, courage: 2 }, insightTag: "Nimble counter-strategy flipped treachery completely." },
        { text: "Bring calm, transparent accountability—let fair law and community consensus judge cleanly.", weights: { justice: 3, leadership: 2, diplomacy: 2 }, insightTag: "Transparent fairness neutralized intrigue." },
        { text: "Maintain deep, serene poise—strong currents outlast shallow disturbances.", weights: { vision: 2, independence: 2, leadership: 2, intellect: 1 }, insightTag: "Sovereign composure refused to stoop to chaos." },
        { text: "Protect innocent bystanders first and mend the fractured morale quietly.", weights: { empathy: 3, diplomacy: 3 }, insightTag: "Protective healing kept the group intact." },
      ],
    },
    {
      suffix: "08",
      context: "The Art of Governance",
      prompt: "What quality makes a leader truly worthy of trust?",
      options: [
        { text: "Broadening human well-being rather than hoarding privilege.", weights: { empathy: 3, justice: 3, leadership: 2 }, insightTag: "Humanist stewardship defined true authority." },
        { text: "Bringing disciplined knowledge—law, medicine, and craft—down to daily life.", weights: { intellect: 3, craftsmanship: 2, vision: 2 }, insightTag: "Practical civic wisdom anchored leadership." },
        { text: "Fearless initiative—refusing passive excuses and winning real results.", weights: { courage: 3, ambition: 3, adaptability: 1 }, insightTag: "Bold enterprise earned genuine authority." },
        { text: "Deep calm under unpredictable weather and generous stewardship of shared waters.", weights: { strategy: 2, diplomacy: 2, vision: 3 }, insightTag: "Deep cyclical poise inspired lasting respect." },
      ],
    },
    {
      suffix: "09",
      context: "Crossing Thresholds",
      prompt: "When asked to venture into daunting unknown territory for a vital cause, what motivates you most?",
      options: [
        { text: "Bringing back healing or comfort to someone who desperately needs it.", weights: { empathy: 3, courage: 3 }, insightTag: "Compassionate resolve carried you past fear." },
        { text: "Claiming your own full agency and refusing to let anyone shrink your story.", weights: { independence: 3, ambition: 3, adaptability: 1 }, insightTag: "Sovereign self-authorship propelled your stride." },
        { text: "Expanding durable alliances and foundations for generations ahead.", weights: { leadership: 3, vision: 2, diplomacy: 2 }, insightTag: "Generational founding purpose guided your mission." },
        { text: "Understanding hidden systems deeply so wisdom grows from the journey.", weights: { intellect: 3, strategy: 2, craftsmanship: 2 }, insightTag: "Deep understanding crowned the crossing." },
      ],
    },
    {
      suffix: "10",
      context: "Voice in Crisis",
      prompt: "How do people typically describe your presence when tension runs high?",
      options: [
        { text: "Unifying and dignified—people naturally straighten up and find shared purpose.", weights: { leadership: 3, diplomacy: 2, justice: 2 }, insightTag: "Dignified unifying presence calmed division." },
        { text: "Electric and resourceful—always three clever moves ahead of a dead end.", weights: { adaptability: 3, strategy: 3, courage: 1 }, insightTag: "Spirited tactical resourcefulness broke paralysis." },
        { text: "Deep and serene—holding vast calm beneath a restrained surface.", weights: { vision: 3, intellect: 2, independence: 2 }, insightTag: "Deep oceanic poise steadied turbulent rooms." },
        { text: "Gentle yet iron-willed—soft in tone, impossible to break in endurance.", weights: { empathy: 3, courage: 2, craftsmanship: 2 }, insightTag: "Gentle steel sustained those around you." },
      ],
    },
    {
      suffix: "11",
      context: "Choosing Your Legacy",
      prompt: "Which legacy feels closest to your nature?",
      options: [
        { text: "A thriving civic foundation uniting diverse people around human dignity.", weights: { leadership: 3, vision: 2, empathy: 2 }, insightTag: "Foundational civic unity mirrored your ideal." },
        { text: "Practical arts, education, and fair law handed cleanly to future stewards.", weights: { intellect: 3, justice: 3, craftsmanship: 1 }, insightTag: "Structured learning and law anchored your legacy." },
        { text: "A bold legend of outsmarting gatekeepers and bringing back rich harvests.", weights: { ambition: 3, independence: 2, adaptability: 2 }, insightTag: "Audacious enterprise and harvest defined your story." },
        { text: "Guiding weary travelers safely across hard passages with mercy and healing.", weights: { empathy: 3, diplomacy: 2, courage: 2 }, insightTag: "Healing stewardship across thresholds crowned your work." },
      ],
    },
    {
      suffix: "12",
      context: "Natural Element",
      prompt: "Where do your instincts feel sharpest and most alive?",
      options: [
        { text: "On a high mountain peak surveying the valley below in crisp morning light.", weights: { vision: 3, leadership: 2, intellect: 2 }, insightTag: "High-horizon civic clarity matched your temperament." },
        { text: "Along deep coastal tides reading shifting weather and hidden currents.", weights: { strategy: 3, vision: 2, diplomacy: 2 }, insightTag: "Deep tidal perception felt like home." },
        { text: "In fertile volcanic fields turning grit, wit, and seeds into real harvest.", weights: { craftsmanship: 2, ambition: 3, adaptability: 2 }, insightTag: "Resourceful enterprise on rugged soil energized you." },
        { text: "On a quiet lantern-lit road carrying real care across difficult borders.", weights: { empathy: 3, courage: 2, justice: 2 }, insightTag: "Devoted courage across thresholds echoed your heart." },
      ],
    },
  ],

  japanese: [
    {
      suffix: "01",
      context: "When Darkness Falls",
      prompt: "A bitter breach drives a vital contributor away, plunging a collective effort into gloom. How do you restore light?",
      options: [
        { text: "Gather specialists calmly and design an ingenious collaborative plan combining craft, humor, and timing.", weights: { intellect: 3, strategy: 3, diplomacy: 2 }, insightTag: "Thought-combining synthesis solved what force could not." },
        { text: "Hold warm, dignified clarity yourself until trust and shared purpose feel safe again.", weights: { leadership: 3, empathy: 2, vision: 2 }, insightTag: "Luminous steadiness restored civic confidence." },
        { text: "Charge straight at the underlying threat blocking everyone, clearing danger through raw nerve.", weights: { courage: 3, independence: 3, ambition: 1 }, insightTag: "Fearless direct valor cleared the real menace." },
        { text: "Keep daily harvest, trade, and craft running reliably so practical life never collapses.", weights: { craftsmanship: 3, adaptability: 2, ambition: 2 }, insightTag: "Industrious stewardship sustained daily life." },
      ],
    },
    {
      suffix: "02",
      context: "Night vs. Noon",
      prompt: "In which atmosphere does your clearest judgment emerge?",
      options: [
        { text: "Bright, open daylight—clear speech, shared harmony, and visible order.", weights: { leadership: 2, diplomacy: 3, justice: 2 }, insightTag: "Open daylight clarity aligned with your leadership." },
        { text: "Quiet moonlight—unhurried solitude where subtle cycles and hidden proportions reveal themselves.", weights: { intellect: 3, independence: 3, vision: 2 }, insightTag: "Nocturnal stillness sharpened your rare perception." },
        { text: "The crackling edge of a summer storm—urgent rhythm waking stagnant air.", weights: { courage: 3, ambition: 3, leadership: 1 }, insightTag: "Kinetic urgency brought out your boldest pulse." },
        { text: "A bustling artisan workshop and market where craft meets lively enterprise.", weights: { craftsmanship: 3, adaptability: 3, diplomacy: 1 }, insightTag: "Craftsmanship and lively trade energized your mind." },
      ],
    },
    {
      suffix: "03",
      context: "Outgrowing Friction",
      prompt: "You realize your own impatience or sharp standards once caused unintended harm. How do you respond?",
      options: [
        { text: "Channel that fierce energy outward into protecting the vulnerable and proving redemption through deeds.", weights: { courage: 3, empathy: 2, justice: 2 }, insightTag: "You turned raw intensity into fierce protective redemption." },
        { text: "Reflect quietly in solitude, refine your discipline, and honor clearer boundaries going forward.", weights: { intellect: 2, independence: 3, vision: 2 }, insightTag: "Reflective discipline sharpened your measure." },
        { text: "Convene honest counsel, listen carefully, and repair the system thoughtfully.", weights: { diplomacy: 3, strategy: 2, empathy: 2 }, insightTag: "Thoughtful dialogue mended strained ties." },
        { text: "Double down on diligent craft and reliable goodwill so daily reliability rebuilds trust.", weights: { craftsmanship: 3, adaptability: 2, ambition: 2 }, insightTag: "Steady diligence earned quiet restoration." },
      ],
    },
    {
      suffix: "04",
      context: "Mastering a Craft",
      prompt: "What pulls you most deeply into a lifelong discipline?",
      options: [
        { text: "Seeing diligent craft sustain thriving trade, artisans, and everyday prosperity.", weights: { craftsmanship: 3, ambition: 3, adaptability: 2 }, insightTag: "Industrious craft and enterprise motivated your mastery." },
        { text: "Weaving order, beauty, and warmth that allows an entire community to flourish.", weights: { empathy: 3, leadership: 2, diplomacy: 2 }, insightTag: "Nurturing communal radiance gave craft meaning." },
        { text: "Combining scattered fields of knowledge into one lucid master solution.", weights: { intellect: 3, strategy: 3, vision: 2 }, insightTag: "Interdisciplinary synthesis fascinated your intellect." },
        { text: "Honoring exacting quiet standards that refuse sloppy shortcuts.", weights: { independence: 3, justice: 3, craftsmanship: 1 }, insightTag: "Exacting personal standards elevated your work." },
      ],
    },
    {
      suffix: "05",
      context: "Facing an Eight-Headed Problem",
      prompt: "A massive, seemingly invincible obstacle threatens a smaller community. What is your plan?",
      options: [
        { text: "Pair audacious courage with a clever tactical trap—outwit the giant, then strike decisively.", weights: { courage: 3, strategy: 2, adaptability: 2 }, insightTag: "Daring nerve paired with sharp tactics won the day." },
        { text: "Convene diverse experts to combine insights into an airtight multi-step solution.", weights: { intellect: 3, strategy: 3, diplomacy: 2 }, insightTag: "Collective genius outmaneuvered brute scale." },
        { text: "Bring electrifying urgency and unmistakable presence to break paralysis instantly.", weights: { leadership: 3, courage: 2, ambition: 2 }, insightTag: "Kinetic urgency snapped the room into decisive motion." },
        { text: "Rally civic unity, steady morale, and disciplined order across every neighborhood.", weights: { empathy: 2, leadership: 3, justice: 2 }, insightTag: "Unifying poise steadied the entire community." },
      ],
    },
    {
      suffix: "06",
      context: "Handling Disrespect",
      prompt: "Someone repeatedly tramples careful work and standards you built with care. What is your authentic reaction?",
      options: [
        { text: "Step back with sovereign quiet—let them experience the absence of what they took for granted.", weights: { leadership: 2, vision: 2, independence: 3 }, insightTag: "Dignified boundary-setting made your value unmistakable." },
        { text: "Draw an immediate, crisp moral line—careless disrespect cannot share the same table.", weights: { justice: 3, independence: 2, intellect: 2 }, insightTag: "Exacting standards refused casual disrespect." },
        { text: "Answer with thunderous candor—wake the room up immediately so complacency shatters.", weights: { courage: 3, ambition: 2, leadership: 2 }, insightTag: "Unmistakable directness shook complacency loose." },
        { text: "Redirect energy agilely into partners who value craft and honest reciprocity.", weights: { adaptability: 3, diplomacy: 2, craftsmanship: 2 }, insightTag: "Pragmatic agility moved energy where it compounded." },
      ],
    },
    {
      suffix: "07",
      context: "Reading Time",
      prompt: "How do you sense when the moment is truly right to act?",
      options: [
        { text: "By reading subtle cycles, tides, and quiet shifts before louder voices notice.", weights: { vision: 3, intellect: 3, independence: 1 }, insightTag: "Cycle-literate foresight guided your timing." },
        { text: "By feeling the rising drumbeat of momentum—when energy peaks, strike now.", weights: { courage: 3, ambition: 3, adaptability: 1 }, insightTag: "Kinetic instinct caught peak momentum." },
        { text: "By weighing when all necessary allies and pieces click into clear alignment.", weights: { strategy: 3, diplomacy: 3, intellect: 1 }, insightTag: "Orchestrated alignment signaled the right hour." },
        { text: "By sensing when the community is nourished, calm, and ready to move together.", weights: { empathy: 3, leadership: 2, justice: 2 }, insightTag: "Collective readiness shaped wise timing." },
      ],
    },
    {
      suffix: "08",
      context: "Enterprise and Hospitality",
      prompt: "What role does practical commerce and material craft play in your worldview?",
      options: [
        { text: "Essential—diligent craft, fair trade, and adaptable enterprise keep communities thriving.", weights: { craftsmanship: 3, ambition: 3, adaptability: 2 }, insightTag: "Practical enterprise and craft felt foundational." },
        { text: "Meaningful when harmonized with civic clarity, grace, and ethical stewardship.", weights: { leadership: 2, empathy: 2, justice: 3, diplomacy: 1 }, insightTag: "Ethical harmony elevated material prosperity." },
        { text: "Secondary to quiet insight, beauty, and unhurried mastery of deeper rhythms.", weights: { intellect: 3, vision: 3, independence: 1 }, insightTag: "Reflective depth outweighed busy commerce." },
        { text: "Fuel for bold horizons—action and daring matter more than tidy ledgers.", weights: { courage: 3, independence: 2, ambition: 2 }, insightTag: "Bold momentum drove your ambition." },
      ],
    },
    {
      suffix: "09",
      context: "The Council Table",
      prompt: "When skilled thinkers disagree sharply at a crucial council, what do you contribute?",
      options: [
        { text: "Weaving the strongest threads from each viewpoint into one unexpectedly elegant strategy.", weights: { intellect: 3, strategy: 3, diplomacy: 2 }, insightTag: "Synthesizing brilliance united competing ideas." },
        { text: "Radiant steadiness that cools tempers and recalls the shared mission.", weights: { leadership: 3, empathy: 3, vision: 1 }, insightTag: "Warm unifying grace steadied the council." },
        { text: "Crisp, quiet observations pointing out subtle flaws everyone overlooked.", weights: { vision: 3, justice: 2, independence: 2 }, insightTag: "Exact quiet discernment spotted hidden flaws." },
        { text: "Bold urgency—pushing past polite circular talk into decisive action.", weights: { courage: 3, ambition: 2, leadership: 2 }, insightTag: "Decisive urgency broke endless debate." },
      ],
    },
    {
      suffix: "10",
      context: "A Mirror of Self",
      prompt: "When you look honestly at your own nature, which pairing fits best?",
      options: [
        { text: "Warmth paired with sovereign dignity and clear moral order.", weights: { leadership: 3, empathy: 2, justice: 2 }, insightTag: "Radiant warmth and order anchored your self-knowledge." },
        { text: "Wild nerve paired with surprising poetic depth and fierce protection.", weights: { courage: 3, independence: 3, empathy: 1 }, insightTag: "Fierce valor and honest emotion defined your spark." },
        { text: "Quiet precision paired with serene distance from noisy crowds.", weights: { intellect: 3, vision: 2, independence: 3 }, insightTag: "Reflective composure and high measure mirrored you." },
        { text: "Industrious craft paired with agile commercial instinct.", weights: { craftsmanship: 3, adaptability: 3, ambition: 2 }, insightTag: "Diligent craft and agility powered your stride." },
      ],
    },
    {
      suffix: "11",
      context: "Refreshing Parched Ground",
      prompt: "A creative culture has grown dry, cautious, and repetitive. What revives it?",
      options: [
        { text: "A bold electric pulse—unapologetic rhythm and nerve that wakes everyone up.", weights: { courage: 3, leadership: 2, ambition: 2 }, insightTag: "Electrifying urgency broke cultural drought." },
        { text: "Thoughtful cross-pollination—bringing fresh thinkers together to spark new synthesis.", weights: { intellect: 3, strategy: 2, diplomacy: 2 }, insightTag: "Collaborative synthesis refreshed stale habits." },
        { text: "Returning to honest foundational craft and serving real everyday needs again.", weights: { craftsmanship: 3, adaptability: 2, empathy: 2 }, insightTag: "Grounded craft reconnected culture with life." },
        { text: "Quietly illuminating enduring principles so clarity replaces frantic trends.", weights: { vision: 3, justice: 2, diplomacy: 2 }, insightTag: "Luminous clarity restored lasting orientation." },
      ],
    },
    {
      suffix: "12",
      context: "Enduring Emblem",
      prompt: "Which emblem feels truest to the way you leave the world better?",
      options: [
        { text: "A bronze mirror reflecting clear light, unity, and honest order.", weights: { leadership: 3, vision: 2, justice: 2 }, insightTag: "Illuminating clarity and harmony defined your emblem." },
        { text: "A vermilion gateway opening onto diligent craft and thriving abundance.", weights: { craftsmanship: 3, ambition: 2, adaptability: 2 }, insightTag: "Industrious stewardship and prosperity resonated deepest." },
        { text: "A silver crescent quietly measuring tides and hidden seasons.", weights: { intellect: 3, independence: 3, vision: 2 }, insightTag: "Serene nocturnal observation mirrored your spirit." },
        { text: "A storm-forged blade and rolling drum clearing stagnation with valor.", weights: { courage: 3, independence: 2, leadership: 2 }, insightTag: "Fearless renewal and kinetic drive captured your spark." },
      ],
    },
  ],
};

function buildQuestions(mythologyId: WorldMythologyId): QuizQuestion[] {
  return WORLD_TEMPLATES[mythologyId].map((tpl) => ({
    id: `${mythologyId}-${tpl.suffix}`,
    category: mythologyId,
    scenarioContext: tpl.context,
    prompt: tpl.prompt,
    options: [
      {
        id: `${mythologyId}-${tpl.suffix}-a`,
        label: "A",
        text: tpl.options[0].text,
        weights: tpl.options[0].weights,
        insightTag: tpl.options[0].insightTag,
      },
      {
        id: `${mythologyId}-${tpl.suffix}-b`,
        label: "B",
        text: tpl.options[1].text,
        weights: tpl.options[1].weights,
        insightTag: tpl.options[1].insightTag,
      },
      {
        id: `${mythologyId}-${tpl.suffix}-c`,
        label: "C",
        text: tpl.options[2].text,
        weights: tpl.options[2].weights,
        insightTag: tpl.options[2].insightTag,
      },
      {
        id: `${mythologyId}-${tpl.suffix}-d`,
        label: "D",
        text: tpl.options[3].text,
        weights: tpl.options[3].weights,
        insightTag: tpl.options[3].insightTag,
      },
    ],
  }));
}

export const WORLD_QUESTIONS: Record<WorldMythologyId, QuizQuestion[]> = {
  greek: buildQuestions("greek"),
  egyptian: buildQuestions("egyptian"),
  norse: buildQuestions("norse"),
  hindu: buildQuestions("hindu"),
  chinese: buildQuestions("chinese"),
  korean: buildQuestions("korean"),
  japanese: buildQuestions("japanese"),
};
