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
      context: "The assembly",
      prompt: "A rival issues a sharp ultimatum before a crucial vote. Your move?",
      options: [
        { text: "Map their weak spots and propose a disciplined counter.", weights: { strategy: 3, intellect: 3, vision: 2 }, insightTag: "You answered pressure with cool strategic architecture." },
        { text: "Deliver a bold speech that rallies everyone to stand firm.", weights: { leadership: 3, courage: 2, ambition: 2 }, insightTag: "You stepped to the front to unify resolve." },
        { text: "Work behind the scenes to broker an unexpected trade deal.", weights: { diplomacy: 3, adaptability: 3, strategy: 1 }, insightTag: "You unlocked nimble back-channel diplomacy." },
        { text: "Weigh the human cost on ordinary families before pride.", weights: { empathy: 3, justice: 3 }, insightTag: "You defended ordinary people and civic fairness first." },
      ],
    },
    {
      suffix: "02",
      context: "Masterwork",
      prompt: "You are building a landmark meant to outlast generations. What guides you?",
      options: [
        { text: "Flawless joinery and engineering that endures storms.", weights: { craftsmanship: 3, intellect: 2, independence: 2 }, insightTag: "Enduring structural craft outweighed surface display." },
        { text: "Clear proportion and grace that lifts every viewer.", weights: { craftsmanship: 2, vision: 3, diplomacy: 2 }, insightTag: "You sought luminous harmony and clarity." },
        { text: "Commanding scale that proves ambition without apology.", weights: { ambition: 3, leadership: 2, courage: 2 }, insightTag: "You aimed for bold permanence and scale." },
        { text: "A welcoming courtyard built for gathering and shelter.", weights: { empathy: 3, diplomacy: 2, craftsmanship: 1 }, insightTag: "You shaped space around warmth and community." },
      ],
    },
    {
      suffix: "03",
      context: "Open sea",
      prompt: "A sudden storm pushes your ship off familiar charts. What surfaces first?",
      options: [
        { text: "Steady nerve — grip the helm and face the swell.", weights: { courage: 3, leadership: 2, independence: 2 }, insightTag: "Turbulence awakened your front-line nerve." },
        { text: "Read the wind and stars to calculate a true bearing.", weights: { intellect: 3, vision: 3, strategy: 1 }, insightTag: "You relied on calm reading and foresight." },
        { text: "Improvise repairs fast with whatever is on deck.", weights: { adaptability: 3, craftsmanship: 2, courage: 2 }, insightTag: "Resourceful improvisation kept things alive." },
        { text: "Steady the panicked crew so trust holds together.", weights: { empathy: 3, leadership: 2, diplomacy: 2 }, insightTag: "Keeping human trust steady anchored your response." },
      ],
    },
    {
      suffix: "04",
      context: "Broken oath",
      prompt: "A powerful ally breaks a solemn pledge for quick gain. Your verdict?",
      options: [
        { text: "Enforce equal consequences — no exceptions for rank.", weights: { justice: 3, leadership: 2, independence: 2 }, insightTag: "You upheld impartial law regardless of rank." },
        { text: "Confront them openly right away.", weights: { courage: 3, justice: 2, ambition: 1 }, insightTag: "You met betrayal with direct confrontation." },
        { text: "Use the breach as leverage for tighter future terms.", weights: { strategy: 3, diplomacy: 3 }, insightTag: "You converted failure into diplomatic leverage." },
        { text: "Protect the people harmed and restore their dignity first.", weights: { empathy: 3, justice: 2, diplomacy: 1 }, insightTag: "Restoring dignity came ahead of spectacle." },
      ],
    },
    {
      suffix: "05",
      context: "Inner circle",
      prompt: "An elite circle invites you in if you soften your views. Your reply?",
      options: [
        { text: "Decline — real freedom beats borrowed status.", weights: { independence: 3, courage: 2, justice: 2 }, insightTag: "Autonomy outweighed proximity to power." },
        { text: "Enter calmly and reshape the agenda from within.", weights: { strategy: 3, diplomacy: 2, ambition: 2 }, insightTag: "You chose patient inside-game leverage." },
        { text: "Stay on the edge — trade with every camp, belong to none.", weights: { adaptability: 3, independence: 2, intellect: 2 }, insightTag: "Threshold agility kept your options open." },
        { text: "Join only if the mission truly earns my name.", weights: { vision: 3, justice: 2, leadership: 2 }, insightTag: "Principled alignment governed where you lent weight." },
      ],
    },
    {
      suffix: "06",
      context: "True power",
      prompt: "Which kind of strength lasts the longest?",
      options: [
        { text: "Mastery of a craft nobody can fake or take away.", weights: { craftsmanship: 3, intellect: 2, ambition: 2 }, insightTag: "Personal craft defined true strength for you." },
        { text: "Persuasion that wins hearts without threats.", weights: { diplomacy: 3, empathy: 2, adaptability: 2 }, insightTag: "Resonance felt stronger than coercion." },
        { text: "Quiet, incorruptible stewardship of fairness.", weights: { justice: 3, vision: 2, independence: 2 }, insightTag: "Impartial stewardship outlasted spectacle." },
        { text: "Commanding presence that rallies bold people.", weights: { leadership: 3, courage: 2, ambition: 2 }, insightTag: "Decisive leadership at scale resonated deepest." },
      ],
    },
    {
      suffix: "07",
      context: "Rival's applause",
      prompt: "A rival wins loud praise for thinner work than yours. How do you react?",
      options: [
        { text: "Go back to work and build something unforgettable.", weights: { craftsmanship: 3, independence: 2, ambition: 2 }, insightTag: "You answered hype with undeniable masterwork." },
        { text: "Study why the crowd loved it and sharpen my story.", weights: { strategy: 3, diplomacy: 2, adaptability: 2 }, insightTag: "You decoded audience psychology cleanly." },
        { text: "Challenge the hollow claims openly.", weights: { justice: 3, courage: 3 }, insightTag: "Defending real standards mattered more than silence." },
        { text: "Stay calm — time exposes thin work faster than debate.", weights: { vision: 3, intellect: 2, empathy: 1 }, insightTag: "Long-horizon poise carried you past noise." },
      ],
    },
    {
      suffix: "08",
      context: "Unclear warning",
      prompt: "You get a vague warning right before launching a big move. What next?",
      options: [
        { text: "Dissect every angle until I spot the hidden risk.", weights: { intellect: 3, vision: 3, strategy: 1 }, insightTag: "Rigorous analysis guided your response." },
        { text: "Move boldly anyway — momentum beats hesitation.", weights: { courage: 3, ambition: 3 }, insightTag: "Courageous momentum beat caution." },
        { text: "Build quick exit routes so I can pivot mid-way.", weights: { adaptability: 3, strategy: 2, independence: 2 }, insightTag: "Agile optionality tamed uncertainty." },
        { text: "Check with trusted allies and protect the vulnerable first.", weights: { empathy: 3, diplomacy: 2, leadership: 2 }, insightTag: "Shared counsel anchored your leap." },
      ],
    },
    {
      suffix: "09",
      context: "Dead end",
      prompt: "Everyone says a problem has no solution left. Where do you look?",
      options: [
        { text: "Under the surface — quiet experts or overlooked facts.", weights: { intellect: 2, vision: 3, independence: 2 }, insightTag: "Quiet observation uncovered hidden reserves." },
        { text: "Outside the field — borrow an idea from another world.", weights: { adaptability: 3, diplomacy: 2, intellect: 2 }, insightTag: "Cross-domain thinking broke the deadlock." },
        { text: "Inside my own grit — push until the wall cracks.", weights: { courage: 3, ambition: 2, craftsmanship: 2 }, insightTag: "Tenacious grit refused early surrender." },
        { text: "Into shared loyalty — split the weight across strong shoulders.", weights: { empathy: 3, leadership: 2, justice: 2 }, insightTag: "Collective solidarity carried the load." },
      ],
    },
    {
      suffix: "10",
      context: "Ego clash",
      prompt: "Two close collaborators are clashing hard over ego. How do you step in?",
      options: [
        { text: "Bring warmth and grace until both drop their guard.", weights: { diplomacy: 3, empathy: 3 }, insightTag: "Human attunement melted entrenched pride." },
        { text: "Set firm boundaries and remind both of their duty.", weights: { leadership: 3, justice: 3 }, insightTag: "Clear covenants and leadership restored order." },
        { text: "Redesign the roles so they stop colliding.", weights: { strategy: 3, craftsmanship: 2, intellect: 2 }, insightTag: "Structural clarity solved what talk could not." },
        { text: "Step back from the drama and deliver the actual work.", weights: { independence: 3, ambition: 2, vision: 1 }, insightTag: "You stayed focused past ego theater." },
      ],
    },
    {
      suffix: "11",
      context: "Quiet pride",
      prompt: "Which win makes you proudest?",
      options: [
        { text: "Watching a careful plan unfold months later as foreseen.", weights: { strategy: 3, vision: 3, intellect: 1 }, insightTag: "Farsighted execution brought deep satisfaction." },
        { text: "Seeing people thrive inside something I helped nurture.", weights: { empathy: 3, craftsmanship: 2, justice: 2 }, insightTag: "Nurturing lasting abundance fulfilled you most." },
        { text: "Holding firm on principle when folding was easier.", weights: { courage: 3, justice: 2, independence: 2 }, insightTag: "Unbending integrity defined your proudest moment." },
        { text: "Beating a tight constraint with speed and originality.", weights: { adaptability: 3, diplomacy: 2, ambition: 2 }, insightTag: "Agile mastery under constraints thrilled you." },
      ],
    },
    {
      suffix: "12",
      context: "Natural stance",
      prompt: "Which single posture fits your nature best?",
      options: [
        { text: "Watchful and exact — measuring the whole horizon first.", weights: { intellect: 2, vision: 3, strategy: 2 }, insightTag: "Measured foresight anchored your temperament." },
        { text: "Upright and commanding — owning responsibility upfront.", weights: { leadership: 3, ambition: 3, courage: 1 }, insightTag: "Commanding authority shaped your presence." },
        { text: "Open and magnetic — drawing distinct worlds together.", weights: { diplomacy: 3, empathy: 2, adaptability: 2 }, insightTag: "Connection and fluency defined your stance." },
        { text: "Self-possessed and untamed — tools sharp, own mark set.", weights: { independence: 3, craftsmanship: 2, courage: 2 }, insightTag: "Autonomous mastery sat at your core." },
      ],
    },
  ],

  egyptian: [
    {
      suffix: "01",
      context: "Restoring truth",
      prompt: "Your organization has drifted from truth into flattery. How do you fix it?",
      options: [
        { text: "Publish an exact record of facts nobody can spin.", weights: { intellect: 3, justice: 3, craftsmanship: 1 }, insightTag: "Exact records and calm truth anchored your correction." },
        { text: "Reset direction from the top with clear accountability.", weights: { leadership: 3, vision: 2, courage: 2 }, insightTag: "Clear authority restored discipline." },
        { text: "Confront the rot directly, even if it disrupts comfort.", weights: { courage: 3, independence: 2, justice: 2 }, insightTag: "Fierce clarity mattered more than polite illusion." },
        { text: "Rebuild quiet trust and healing across bruised teams.", weights: { empathy: 3, diplomacy: 3 }, insightTag: "Restorative care rebuilt lasting order." },
      ],
    },
    {
      suffix: "02",
      context: "Building to last",
      prompt: "You want your life's work to outlast trends. What do you focus on?",
      options: [
        { text: "Clean architecture and disciplined craft from base up.", weights: { craftsmanship: 3, intellect: 2, vision: 2 }, insightTag: "Structural craft anchored your sense of permanence." },
        { text: "An institution that runs steadily across generations.", weights: { leadership: 3, ambition: 2, strategy: 2 }, insightTag: "Stewarding enduring institutions defined permanence." },
        { text: "Preserving hard-won knowledge clearly for future minds.", weights: { intellect: 3, vision: 3 }, insightTag: "Curating clarity and wisdom outlasted stone for you." },
        { text: "Protecting family, home, and community warmth.", weights: { empathy: 3, justice: 2, diplomacy: 2 }, insightTag: "Living sanctuary and care defined true permanence." },
      ],
    },
    {
      suffix: "03",
      context: "Heavy crossing",
      prompt: "Someone you know faces a painful transition. How do you show up?",
      options: [
        { text: "Stand beside them with quiet steadiness and dignity.", weights: { empathy: 3, justice: 2, courage: 1 }, insightTag: "Calm guardian presence steadied those in transit." },
        { text: "Gather resources and clever solutions to rebuild them.", weights: { strategy: 3, adaptability: 2, empathy: 2 }, insightTag: "Resourceful care turned grief into renewal." },
        { text: "Help them see the wider horizon beyond today's shock.", weights: { vision: 3, leadership: 2, diplomacy: 2 }, insightTag: "Luminous perspective rekindled forward momentum." },
        { text: "Clear away obstacles fiercely so nobody takes advantage.", weights: { courage: 3, independence: 2, justice: 2 }, insightTag: "Protective fierceness shielded them from predators." },
      ],
    },
    {
      suffix: "04",
      context: "Testing limits",
      prompt: "A stale rule blocks real progress, yet everyone fears changing it. Your move?",
      options: [
        { text: "Shatter the taboo and force a sharper new reality.", weights: { independence: 3, adaptability: 3, courage: 2 }, insightTag: "Disruptive nerve broke stagnant certainty." },
        { text: "Trace the rule's history and draft a disciplined update.", weights: { intellect: 3, strategy: 2, justice: 2 }, insightTag: "Scholarly precision reformed tradition cleanly." },
        { text: "Win people over with grace and joy so change feels welcome.", weights: { diplomacy: 3, empathy: 2, adaptability: 2 }, insightTag: "Magnetic grace made renewal inviting." },
        { text: "Model a working better version quietly until it wins.", weights: { craftsmanship: 3, vision: 2, ambition: 2 }, insightTag: "Tangible craft led reform better than noise." },
      ],
    },
    {
      suffix: "05",
      context: "Weighing character",
      prompt: "You must judge a tough dispute with no easy winner. What guides your call?",
      options: [
        { text: "Impartial weight of facts — zero favoritism.", weights: { justice: 3, intellect: 2, independence: 2 }, insightTag: "Impartial balance governed your hardest verdicts." },
        { text: "Which outcome restores genuine harmony and healing.", weights: { empathy: 3, diplomacy: 2, vision: 2 }, insightTag: "Restorative wholeness mattered above cold scoring." },
        { text: "Which call protects the long-term order of the group.", weights: { leadership: 3, strategy: 2, justice: 2 }, insightTag: "Stewarding wider stability guided your judgment." },
        { text: "Who kept courage and loyalty when the pressure hit.", weights: { courage: 3, ambition: 2, leadership: 1 }, insightTag: "Proven nerve and loyalty carried decisive weight." },
      ],
    },
    {
      suffix: "06",
      context: "Sudden threat",
      prompt: "A hostile move threatens something you built. Your immediate reflex?",
      options: [
        { text: "Strike back decisively so the boundary stays unmistakable.", weights: { courage: 3, leadership: 2, ambition: 2 }, insightTag: "Swift, uncompromising defense protected what matters." },
        { text: "Outthink the threat — turn their own rush against them.", weights: { strategy: 3, intellect: 2, adaptability: 2 }, insightTag: "Calculated foresight outmaneuvered aggression." },
        { text: "Reinforce the foundation quietly until it cannot crack.", weights: { craftsmanship: 3, vision: 2, independence: 1 }, insightTag: "Quiet structural strength outlasted sudden storms." },
        { text: "Shield the vulnerable inside first before answering back.", weights: { empathy: 3, justice: 2, courage: 2 }, insightTag: "Protective vigilance centered on people first." },
      ],
    },
    {
      suffix: "07",
      context: "Daily rhythm",
      prompt: "How do you produce your best work?",
      options: [
        { text: "Quiet focus, clean notes, and zero distractions.", weights: { intellect: 3, craftsmanship: 3 }, insightTag: "Disciplined quiet focus powers your best output." },
        { text: "Clear daily rhythm leading a focused team.", weights: { leadership: 3, ambition: 2, vision: 2 }, insightTag: "Consistent sovereign rhythm drives your results." },
        { text: "Warm rooms filled with beauty, music, and lively peers.", weights: { diplomacy: 3, empathy: 2, adaptability: 2 }, insightTag: "Joyful, warm company sharpens your energy." },
        { text: "High-stakes sprints where bold instincts count.", weights: { courage: 3, independence: 3 }, insightTag: "High-voltage edges unlock your sharpest focus." },
      ],
    },
    {
      suffix: "08",
      context: "Hidden knowledge",
      prompt: "You uncover a complex truth most people overlook. What do you do?",
      options: [
        { text: "Document it cleanly so others can actually use it.", weights: { intellect: 3, vision: 2, diplomacy: 2 }, insightTag: "Turning complexity into clarity comes naturally." },
        { text: "Apply it directly to solve a real problem quietly.", weights: { craftsmanship: 2, strategy: 3, adaptability: 2 }, insightTag: "Practical ingenuity gave your insight real force." },
        { text: "Guard it carefully until people are ready to handle it.", weights: { justice: 2, vision: 3, independence: 2 }, insightTag: "Measured stewardship governed how you shared power." },
        { text: "Use it boldly to claim an edge before rivals wake up.", weights: { ambition: 3, courage: 2, leadership: 2 }, insightTag: "Decisive initiative turned insight into momentum." },
      ],
    },
    {
      suffix: "09",
      context: "After a setback",
      prompt: "A major venture collapses unexpectedly. How do you rise?",
      options: [
        { text: "Collect the surviving pieces patiently and rebuild stronger.", weights: { empathy: 2, strategy: 3, vision: 2 }, insightTag: "Patient restoration turned collapse into renewal." },
        { text: "Analyze what broke without ego and fix the blueprint.", weights: { intellect: 3, craftsmanship: 2, justice: 2 }, insightTag: "Honest diagnosis made the next build stronger." },
        { text: "Pivot fast into fresh terrain nobody else is watching.", weights: { adaptability: 3, independence: 2, courage: 2 }, insightTag: "Fast reinvention kept setbacks short." },
        { text: "Rally the team around a sharper, bolder mission.", weights: { leadership: 3, ambition: 3 }, insightTag: "Sovereign drive turned loss into a sharper climb." },
      ],
    },
    {
      suffix: "10",
      context: "Your sanctuary",
      prompt: "What must your personal space always feel like?",
      options: [
        { text: "Orderly, well-crafted, and built for deep focus.", weights: { craftsmanship: 3, intellect: 2, vision: 2 }, insightTag: "Precision and calm order restore your mind." },
        { text: "Warm, graceful, and welcoming to trusted friends.", weights: { empathy: 3, diplomacy: 3 }, insightTag: "Beauty and joyful shelter nourish your spirit." },
        { text: "Private, quiet, and firmly guarded from noise.", weights: { independence: 3, justice: 2, vision: 1 }, insightTag: "Quiet sovereignty protects your clarity." },
        { text: "Bright, elevated, and built for big plans.", weights: { leadership: 2, ambition: 3, courage: 2 }, insightTag: "Clarity and forward drive shape your surroundings." },
      ],
    },
    {
      suffix: "11",
      context: "Leading others",
      prompt: "People turn to you when things feel uncertain. Why?",
      options: [
        { text: "I see the whole board and plan three steps ahead.", weights: { strategy: 3, vision: 3 }, insightTag: "Foresight and command of the whole board draw trust." },
        { text: "I stay calm, fair, and steady when emotions spike.", weights: { justice: 3, empathy: 2, intellect: 2 }, insightTag: "Impartial steadiness reassures people in turbulence." },
        { text: "I act fiercely and protect my own without flinching.", weights: { courage: 3, leadership: 3 }, insightTag: "Fearless protection earns deep loyalty." },
        { text: "I find clever ways out of impossible corners.", weights: { adaptability: 3, diplomacy: 2, craftsmanship: 2 }, insightTag: "Agile problem-solving turns panic into action." },
      ],
    },
    {
      suffix: "12",
      context: "Core compass",
      prompt: "Which value would you never trade away?",
      options: [
        { text: "Truth and accurate judgment.", weights: { intellect: 3, justice: 3 }, insightTag: "Truth and clean measure sit at your core." },
        { text: "Fierce loyalty and protective strength.", weights: { courage: 3, empathy: 2, leadership: 2 }, insightTag: "Protective devotion anchors your identity." },
        { text: "Mastery of my craft and quiet excellence.", weights: { craftsmanship: 3, vision: 2, independence: 2 }, insightTag: "Enduring craft grounds everything you build." },
        { text: "Freedom to challenge stagnation whenever needed.", weights: { independence: 3, adaptability: 2, ambition: 2 }, insightTag: "Untamed agency keeps your path alive." },
      ],
    },
  ],

  norse: [
    {
      suffix: "01",
      context: "Hard truth",
      prompt: "You can learn a difficult truth, but it costs comfort. Do you take it?",
      options: [
        { text: "Yes — real insight is worth the price.", weights: { intellect: 3, vision: 3, independence: 2 }, insightTag: "Hunger for deep insight outweighed comfort." },
        { text: "Only if it protects the people counting on me.", weights: { empathy: 3, leadership: 2, justice: 2 }, insightTag: "Responsibility to others guided your sacrifice." },
        { text: "Only if I can turn it into a sharp tactical edge.", weights: { strategy: 3, adaptability: 2, ambition: 2 }, insightTag: "Practical leverage governed the risks you took." },
        { text: "Walk in head-first — I trust my own nerve.", weights: { courage: 3, leadership: 2, craftsmanship: 1 }, insightTag: "Direct courage met hard reality without flinching." },
      ],
    },
    {
      suffix: "02",
      context: "Keeping a vow",
      prompt: "Keeping your word will cost you personally, while breaking it stays hidden. Your call?",
      options: [
        { text: "Keep the oath — honor matters most when it hurts.", weights: { justice: 3, courage: 3, independence: 1 }, insightTag: "Oath-keeping under cost defined your integrity." },
        { text: "Keep it, then rebuild the terms so nobody traps me again.", weights: { strategy: 3, intellect: 2, justice: 2 }, insightTag: "You paired principle with sharper future foresight." },
        { text: "Find a clever loophole inside the exact wording.", weights: { adaptability: 3, diplomacy: 2, independence: 2 }, insightTag: "Nimble wit found breathing room inside rigid binds." },
        { text: "Speak openly with everyone involved to find a fair exit.", weights: { diplomacy: 3, empathy: 3 }, insightTag: "Honest diplomacy resolved tension without needless ruin." },
      ],
    },
    {
      suffix: "03",
      context: "Long watch",
      prompt: "Everyone relaxes after a long win, yet something feels slightly off. What do you do?",
      options: [
        { text: "Stay on watch quietly until I know for sure.", weights: { vision: 3, justice: 2, strategy: 2 }, insightTag: "Unblinking vigilance caught what celebration missed." },
        { text: "Check the weak points and tighten our defenses.", weights: { craftsmanship: 3, leadership: 2, courage: 2 }, insightTag: "Hands-on readiness protected the group." },
        { text: "Listen quietly around the room for small shifts in mood.", weights: { empathy: 2, diplomacy: 3, intellect: 2 }, insightTag: "Quiet social perception spotted early tremors." },
        { text: "Test the edges boldly to smoke out any hidden rival.", weights: { courage: 3, adaptability: 2, independence: 2 }, insightTag: "Direct probing turned shadows into clear facts." },
      ],
    },
    {
      suffix: "04",
      context: "Stiff rules",
      prompt: "A proud group has grown smug and blind to its own flaws. How do you respond?",
      options: [
        { text: "Poke holes in their pride with sharp, undeniable wit.", weights: { adaptability: 3, independence: 3, intellect: 2 }, insightTag: "Disruptive irony exposed blind arrogance." },
        { text: "Speak plainly — real allies don't flatter weakness.", weights: { courage: 3, justice: 3 }, insightTag: "Direct candor cut through comfortable vanity." },
        { text: "Quietly build a better standard elsewhere.", weights: { craftsmanship: 3, ambition: 2, vision: 2 }, insightTag: "Independent achievement answered complacency." },
        { text: "Steer them gently back toward humility and balance.", weights: { diplomacy: 3, empathy: 2, leadership: 2 }, insightTag: "Steady counsel restored balance without rupture." },
      ],
    },
    {
      suffix: "05",
      context: "Winter harvest",
      prompt: "Hard times are coming next season. What matters most to prepare?",
      options: [
        { text: "Generous reserves so nobody under my roof goes cold.", weights: { empathy: 3, craftsmanship: 2, justice: 2 }, insightTag: "Abundance and shelter came ahead of pride." },
        { text: "Long-range intelligence and alliances across borders.", weights: { vision: 3, strategy: 3, diplomacy: 1 }, insightTag: "Foresight and strong ties secured the horizon." },
        { text: "Toughness, discipline, and sharp tools.", weights: { courage: 3, ambition: 2, craftsmanship: 2 }, insightTag: "Direct strength and preparation met hardship head-on." },
        { text: "Staying light, mobile, and ready to improvise.", weights: { adaptability: 3, independence: 3 }, insightTag: "Agility outperformed heavy stockpiles in your eyes." },
      ],
    },
    {
      suffix: "06",
      context: "Choosing your path",
      prompt: "Two roads open ahead: a safe throne or an uncharted frontier. Which pulls you?",
      options: [
        { text: "The frontier — unknown ground makes me sharpest.", weights: { independence: 3, courage: 2, vision: 2 }, insightTag: "Uncharted ground drew out your deepest curiosity." },
        { text: "The throne — stability lets me protect more people.", weights: { leadership: 3, empathy: 2, justice: 2 }, insightTag: "Stewarding stability served more than personal thrill." },
        { text: "Take the frontier, map it, and build my own stronghold.", weights: { ambition: 3, strategy: 2, craftsmanship: 2 }, insightTag: "Ambitious building turned wild ground into mastery." },
        { text: "Keep a foot in both worlds — why pick one?", weights: { adaptability: 3, diplomacy: 2, intellect: 2 }, insightTag: "Crossing boundaries freely suited you best." },
      ],
    },
    {
      suffix: "07",
      context: "Your style of strength",
      prompt: "When pressure peaks, where does your real strength come from?",
      options: [
        { text: "Straightforward grit and refusing to back down.", weights: { courage: 3, leadership: 2, justice: 2 }, insightTag: "Direct, dependable grit anchored your strength." },
        { text: "Quiet foresight — knowing how the story ends early.", weights: { vision: 3, intellect: 3 }, insightTag: "Long sight kept you calm ahead of the storm." },
        { text: "Fierce self-respect and commanding personal grace.", weights: { independence: 3, ambition: 2, diplomacy: 2 }, insightTag: "Sovereign pride and magnetism powered you." },
        { text: "Outsmarting heavier opponents with speed and irony.", weights: { adaptability: 3, strategy: 3 }, insightTag: "Quick-footed wit outmaneuvered brute force." },
      ],
    },
    {
      suffix: "08",
      context: "Keeping counsel",
      prompt: "You know a secret that could destabilize your whole circle. What do you do?",
      options: [
        { text: "Hold it quietly and act only when the timing protects all.", weights: { vision: 3, empathy: 2, diplomacy: 2 }, insightTag: "Quiet discernment protected the household." },
        { text: "Investigate deeper until every thread is clear.", weights: { intellect: 3, strategy: 2, independence: 2 }, insightTag: "Relentless inquiry came before hasty speech." },
        { text: "Bring it into the light cleanly so truth governs.", weights: { justice: 3, courage: 2, leadership: 2 }, insightTag: "Open accountability beat buried secrets." },
        { text: "Use the leverage carefully to keep rivals off balance.", weights: { adaptability: 2, strategy: 3, ambition: 2 }, insightTag: "Strategic timing gave truth maximum weight." },
      ],
    },
    {
      suffix: "09",
      context: "What builds trust",
      prompt: "How does someone earn your lasting loyalty?",
      options: [
        { text: "Standing beside me when the fight gets ugly.", weights: { courage: 3, empathy: 2, leadership: 1 }, insightTag: "Steadfast nerve under fire earned your trust." },
        { text: "Keeping their word without fine print.", weights: { justice: 3, craftsmanship: 2, vision: 1 }, insightTag: "Clean integrity and follow-through won you over." },
        { text: "Matching my curiosity and speaking without fear.", weights: { intellect: 3, independence: 3 }, insightTag: "Fearless minds earned your deepest respect." },
        { text: "Bringing warmth, generosity, and genuine peace.", weights: { empathy: 3, diplomacy: 3 }, insightTag: "Generous care anchored your closest bonds." },
      ],
    },
    {
      suffix: "10",
      context: "Negotiating peace",
      prompt: "Two proud camps are close to open conflict. How do you handle it?",
      options: [
        { text: "Offer a generous trade pact that makes peace richer than war.", weights: { diplomacy: 3, empathy: 2, strategy: 2 }, insightTag: "Shared prosperity dissolved pride cleanly." },
        { text: "Hold firm law and draw an unmistakable line.", weights: { justice: 3, leadership: 3 }, insightTag: "Clear authority and law stopped escalation." },
        { text: "Spot who benefits from chaos and outmaneuver them.", weights: { intellect: 2, strategy: 3, adaptability: 2 }, insightTag: "Seeing hidden incentives disarmed the conflict." },
        { text: "Stand between them visibly so neither tests the line.", weights: { courage: 3, vision: 2, leadership: 2 }, insightTag: "Visible nerve held the threshold steady." },
      ],
    },
    {
      suffix: "11",
      context: "Craft & work",
      prompt: "What kind of work makes you lose track of time?",
      options: [
        { text: "Solving puzzles and decoding deep patterns.", weights: { intellect: 3, vision: 2, strategy: 2 }, insightTag: "Deep inquiry absorbed your full attention." },
        { text: "Building sturdy, useful things that endure.", weights: { craftsmanship: 3, ambition: 2, empathy: 2 }, insightTag: "Useful, enduring craft grounded your focus." },
        { text: "Leading bold ventures with high stakes.", weights: { leadership: 3, courage: 2, ambition: 2 }, insightTag: "High-stakes leadership energized you most." },
        { text: "Rethinking rules and inventing unexpected twists.", weights: { adaptability: 3, independence: 3 }, insightTag: "Inventive disruption kept your mind sharpest." },
      ],
    },
    {
      suffix: "12",
      context: "Facing endings",
      prompt: "Everything eventually changes. How does that make you live?",
      options: [
        { text: "Act boldly now and leave an unmistakable mark.", weights: { courage: 3, ambition: 3 }, insightTag: "Finite time sharpened your boldness." },
        { text: "Learn everything I can while the window is open.", weights: { intellect: 3, vision: 3 }, insightTag: "Relentless curiosity gave every season meaning." },
        { text: "Protect the people and hearth I love fiercely.", weights: { empathy: 3, justice: 2, diplomacy: 2 }, insightTag: "Devotion and care made life durable." },
        { text: "Stay free, light, and unattached to stale titles.", weights: { independence: 3, adaptability: 3 }, insightTag: "Sovereign freedom defined how you moved." },
      ],
    },
  ],

  hindu: [
    {
      suffix: "01",
      context: "Standing at a crossroads",
      prompt: "You face a hard choice where duty and personal comfort collide. What guides you?",
      options: [
        { text: "Clear perspective — see the whole purpose before acting.", weights: { vision: 3, strategy: 3, intellect: 2 }, insightTag: "Detached clarity shaped your toughest calls." },
        { text: "Hold firm to right action regardless of cost.", weights: { justice: 3, courage: 3 }, insightTag: "Unshakeable principle anchored your decision." },
        { text: "Look for the wise opening that removes unnecessary friction.", weights: { diplomacy: 3, adaptability: 2, intellect: 2 }, insightTag: "Threshold wisdom cleared blocked paths cleanly." },
        { text: "Protect the wellbeing and stability of everyone involved.", weights: { empathy: 3, leadership: 2, justice: 2 }, insightTag: "Stewarding collective wellbeing came first." },
      ],
    },
    {
      suffix: "02",
      context: "True craft",
      prompt: "What makes a piece of work feel genuinely complete to you?",
      options: [
        { text: "Precision structure where every joint serves a purpose.", weights: { craftsmanship: 3, intellect: 2, vision: 2 }, insightTag: "Sacred architectural craft defined excellence for you." },
        { text: "Lucid elegance — music, clarity, and timeless grace.", weights: { intellect: 3, craftsmanship: 2, diplomacy: 2 }, insightTag: "Refined scholarship and grace guided your eye." },
        { text: "Abundance — work that uplifts and prospers many homes.", weights: { empathy: 3, ambition: 2, diplomacy: 2 }, insightTag: "Shared flourishing measured real value for you." },
        { text: "Clean simplicity — stripping away everything fake.", weights: { independence: 3, vision: 3 }, insightTag: "Quiet stripping away of illusion brought clarity." },
      ],
    },
    {
      suffix: "03",
      context: "Before a big start",
      prompt: "You are launching a major project from scratch. What is step one?",
      options: [
        { text: "Clear hidden obstacles and double-check the foundation.", weights: { strategy: 3, intellect: 2, adaptability: 2 }, insightTag: "Thoughtful preparation cleared friction early." },
        { text: "Draft the exact blueprint down to the smallest measure.", weights: { craftsmanship: 3, vision: 2, ambition: 2 }, insightTag: "Exact planning set the standard upfront." },
        { text: "Align the team around purpose and steady rhythm.", weights: { leadership: 3, empathy: 2, diplomacy: 2 }, insightTag: "Cohesive alignment steadied the whole venture." },
        { text: "Cut away dead weight from old habits cleanly.", weights: { independence: 3, courage: 2, vision: 2 }, insightTag: "Fearless clearing made room for fresh growth." },
      ],
    },
    {
      suffix: "04",
      context: "Facing bullying",
      prompt: "Someone uses intimidation to silence quieter voices in your space. Your reaction?",
      options: [
        { text: "Step forward calmly and shut it down with firm force.", weights: { courage: 3, justice: 3, leadership: 2 }, insightTag: "Fierce protective poise ended intimidation fast." },
        { text: "Outsmart them playfully until their bluster looks hollow.", weights: { strategy: 3, adaptability: 3, diplomacy: 1 }, insightTag: "Agile wit deflated arrogance without chaos." },
        { text: "Stand steadily beside the targeted people and restore calm.", weights: { empathy: 3, diplomacy: 2, justice: 2 }, insightTag: "Calm protection restored dignity first." },
        { text: "Dismantle their false claims with calm, exact logic.", weights: { intellect: 3, vision: 2, independence: 2 }, insightTag: "Lucid reason dissolved noise cleanly." },
      ],
    },
    {
      suffix: "05",
      context: "Handling success",
      prompt: "A project brings sudden prosperity and attention. How do you carry it?",
      options: [
        { text: "Invest it gracefully so beauty and abundance keep flowing.", weights: { diplomacy: 3, empathy: 2, ambition: 2 }, insightTag: "Gracious stewardship kept prosperity clean and circulating." },
        { text: "Stay unattached — applause fades, clear focus stays.", weights: { independence: 3, vision: 3, intellect: 1 }, insightTag: "Inner stillness kept ego from clouding clarity." },
        { text: "Reinvest straight into sharper tools and bigger craft.", weights: { craftsmanship: 3, ambition: 3 }, insightTag: "Success fueled deeper mastery rather than comfort." },
        { text: "Use the platform to stabilize and protect the wider group.", weights: { leadership: 3, justice: 2, empathy: 2 }, insightTag: "Steady preservation guided how you held influence." },
      ],
    },
    {
      suffix: "06",
      context: "Outgrowing a phase",
      prompt: "Something you once loved has run its course and is holding you back. What next?",
      options: [
        { text: "End it cleanly so genuine renewal can begin.", weights: { independence: 3, courage: 3, vision: 1 }, insightTag: "Clean endings opened space for authentic renewal." },
        { text: "Transform it skillfully into a fresh new form.", weights: { adaptability: 3, craftsmanship: 2, strategy: 2 }, insightTag: "Inventive reinvention preserved what still worked." },
        { text: "Honor what it taught me and pass the baton gracefully.", weights: { empathy: 3, diplomacy: 2, justice: 2 }, insightTag: "Gracious transition honored every person involved." },
        { text: "Keep the timeless principles and build higher on them.", weights: { intellect: 2, leadership: 2, vision: 3 }, insightTag: "Continuity of wisdom carried you forward." },
      ],
    },
    {
      suffix: "07",
      context: "Hard counsel",
      prompt: "A close friend is paralyzed before a tough decision. How do you help?",
      options: [
        { text: "Ask calm questions until they see their own duty clearly.", weights: { strategy: 3, vision: 3, diplomacy: 1 }, insightTag: "Illuminating counsel turned paralysis into clarity." },
        { text: "Break the huge problem into one simple first step.", weights: { intellect: 2, adaptability: 3, craftsmanship: 2 }, insightTag: "Practical clarity unlocked stuck momentum." },
        { text: "Remind them of their own strength and back them firmly.", weights: { courage: 3, empathy: 2, leadership: 2 }, insightTag: "Steady backing awakened dormant courage." },
        { text: "Sit quietly with them until panic settles into calm.", weights: { empathy: 3, independence: 2, vision: 2 }, insightTag: "Calm presence quieted fear better than lectures." },
      ],
    },
    {
      suffix: "08",
      context: "Daily anchor",
      prompt: "What keeps your mind clearest during busy weeks?",
      options: [
        { text: "Reading, writing, music, or quiet study.", weights: { intellect: 3, vision: 2, craftsmanship: 2 }, insightTag: "Study and refined art kept your mind luminous." },
        { text: "Quiet solitude and detachment from petty drama.", weights: { independence: 3, vision: 3 }, insightTag: "Uncluttered stillness renewed your center." },
        { text: "Clean order, steady habits, and helping things run well.", weights: { leadership: 2, justice: 3, empathy: 2 }, insightTag: "Balanced rhythm anchored your daily strength." },
        { text: "Tackling tough problems with playful strategic focus.", weights: { strategy: 3, adaptability: 2, ambition: 2 }, insightTag: "Agile problem-solving kept your energy sharp." },
      ],
    },
    {
      suffix: "09",
      context: "Learning style",
      prompt: "How do you master something completely new?",
      options: [
        { text: "Study its core structure until I can build it myself.", weights: { craftsmanship: 3, intellect: 3 }, insightTag: "Hands-on structural understanding built real mastery." },
        { text: "Absorb principles quickly and adapt them in live play.", weights: { adaptability: 3, strategy: 2, diplomacy: 2 }, insightTag: "Live agility sped up your learning curve." },
        { text: "Go deep into original texts and quiet contemplation.", weights: { intellect: 3, vision: 3 }, insightTag: "Depth of study beat surface shortcuts." },
        { text: "Test myself directly against real resistance.", weights: { courage: 3, ambition: 3 }, insightTag: "Direct testing forged genuine confidence." },
      ],
    },
    {
      suffix: "10",
      context: "Leading a crisis",
      prompt: "A group project is falling apart under pressure. What brings it back?",
      options: [
        { text: "Calm preservation — steady the core and restore balance.", weights: { leadership: 3, empathy: 2, vision: 2 }, insightTag: "Steady stewardship kept the whole center intact." },
        { text: "Decisive protection — take on ten tasks at once if needed.", weights: { courage: 3, leadership: 2, justice: 2 }, insightTag: "Multi-fronted readiness answered crisis head-on." },
        { text: "Clever reframing — change the game instead of grinding harder.", weights: { strategy: 3, adaptability: 3 }, insightTag: "Smart strategic shifts broke exhausting stalemates." },
        { text: "Re-engineering the broken parts with calm craftsmanship.", weights: { craftsmanship: 3, intellect: 2, justice: 1 }, insightTag: "Clean repair restored reliability." },
      ],
    },
    {
      suffix: "11",
      context: "What inspires you",
      prompt: "Which quality moves you most in people?",
      options: [
        { text: "Lucid wisdom without arrogance.", weights: { intellect: 3, diplomacy: 2, vision: 2 }, insightTag: "Graceful intellect drew your highest respect." },
        { text: "Fearless grace when standing up for what is right.", weights: { courage: 3, justice: 3 }, insightTag: "Courageous integrity resonated deepest." },
        { text: "Quiet generosity that leaves every room richer.", weights: { empathy: 3, diplomacy: 3 }, insightTag: "Warm abundance and kindness inspired you most." },
        { text: "Unbought independence and deep inner stillness.", weights: { independence: 3, vision: 2, craftsmanship: 1 }, insightTag: "Authentic detachment stood out above noise." },
      ],
    },
    {
      suffix: "12",
      context: "Deepest purpose",
      prompt: "At your best, what role do you naturally play in the world?",
      options: [
        { text: "Builder — shaping tools and ideas that endure.", weights: { craftsmanship: 3, ambition: 2, intellect: 2 }, insightTag: "Enduring creation defined your deepest role." },
        { text: "Protector — holding the line for justice and care.", weights: { courage: 3, justice: 2, leadership: 2 }, insightTag: "Steadfast protection anchored your purpose." },
        { text: "Guide — bringing clarity, strategy, and calm insight.", weights: { vision: 3, strategy: 3, diplomacy: 1 }, insightTag: "Guiding clarity sat at the heart of your nature." },
        { text: "Transformer — clearing stagnation so new life grows.", weights: { independence: 3, adaptability: 3 }, insightTag: "Fearless renewal defined your signature force." },
      ],
    },
  ],

  chinese: [
    {
      suffix: "01",
      context: "Unfair gatekeepers",
      prompt: "Rigid gatekeepers block your work purely to guard their rank. Your move?",
      options: [
        { text: "Shake up the whole room until they cannot ignore me.", weights: { independence: 3, courage: 3, adaptability: 2 }, insightTag: "Spirited defiance cracked closed doors wide open." },
        { text: "Master the craft so cleanly my work speaks for itself.", weights: { craftsmanship: 3, intellect: 3 }, insightTag: "Undeniable craft outlived petty politics." },
        { text: "Study the rules deeper than they do and beat them fairly.", weights: { intellect: 3, strategy: 3 }, insightTag: "Disciplined mastery beat gatekeeping cleanly." },
        { text: "Hold my dignity and build trust with allies outside.", weights: { justice: 3, leadership: 2, diplomacy: 2 }, insightTag: "Steadfast honor earned deeper loyalty." },
      ],
    },
    {
      suffix: "02",
      context: "Solving a flaw",
      prompt: "A complex structure keeps failing under real load. How do you fix it?",
      options: [
        { text: "Redesign the joint itself — better geometry beats patches.", weights: { craftsmanship: 3, intellect: 3, vision: 1 }, insightTag: "Precision joinery solved root flaws cleanly." },
        { text: "Map the underlying pattern so the whole system balances.", weights: { vision: 3, strategy: 3, intellect: 1 }, insightTag: "First-principles patterns guided your repair." },
        { text: "Improvise a daring workaround fast and refine later.", weights: { adaptability: 3, courage: 2, independence: 2 }, insightTag: "Fast audacity kept momentum alive." },
        { text: "Patch what threatens people first with care and patience.", weights: { empathy: 3, craftsmanship: 2, justice: 2 }, insightTag: "Protecting people guided every structural repair." },
      ],
    },
    {
      suffix: "03",
      context: "Keeping a vow",
      prompt: "A rich offer tempts you to abandon a struggling ally. What happens?",
      options: [
        { text: "Never — loyalty under strain is non-negotiable.", weights: { justice: 3, courage: 3, leadership: 2 }, insightTag: "Steadfast loyalty outranked every shortcut." },
        { text: "Stay loyal and craft a sharper strategy so both win.", weights: { strategy: 3, diplomacy: 2, vision: 2 }, insightTag: "Strategic care turned loyalty into victory." },
        { text: "Refuse politely and keep my name clean.", weights: { intellect: 2, justice: 3, independence: 2 }, insightTag: "Scholarly dignity guarded your reputation." },
        { text: "Protect my ally first, then outmaneuver the rival.", weights: { adaptability: 2, empathy: 3, courage: 2 }, insightTag: "Protective agility guarded your circle." },
      ],
    },
    {
      suffix: "04",
      context: "Invention",
      prompt: "What kind of creation excites you most?",
      options: [
        { text: "A clean framework that helps people read complex change.", weights: { vision: 3, intellect: 3 }, insightTag: "Foundational systems of insight excited you most." },
        { text: "Ingenious physical craft and precision tools.", weights: { craftsmanship: 3, ambition: 2, strategy: 2 }, insightTag: "Ingenious engineering grounded your creativity." },
        { text: "Restoring broken things so ordinary lives feel whole.", weights: { empathy: 3, craftsmanship: 2, justice: 2 }, insightTag: "Restorative craft gave creation human meaning." },
        { text: "Breaking old limits with wild, fearless originality.", weights: { independence: 3, adaptability: 3, courage: 1 }, insightTag: "Fearless invention broke narrow rules." },
      ],
    },
    {
      suffix: "05",
      context: "Discipline vs freedom",
      prompt: "When does discipline feel worthwhile to you?",
      options: [
        { text: "When it sharpens real talent without crushing spirit.", weights: { independence: 2, adaptability: 3, ambition: 2 }, insightTag: "Purposeful focus channeled wild energy cleanly." },
        { text: "Always — consistent study builds quiet mastery.", weights: { intellect: 3, craftsmanship: 2, justice: 2 }, insightTag: "Steady scholarly discipline built your edge." },
        { text: "When it earns the trust to lead others steadily.", weights: { leadership: 3, justice: 3 }, insightTag: "Self-command anchored your authority." },
        { text: "When it helps me repair big problems patiently.", weights: { empathy: 2, vision: 3, craftsmanship: 2 }, insightTag: "Patient devotion turned discipline into care." },
      ],
    },
    {
      suffix: "06",
      context: "Facing authority",
      prompt: "An authority figure makes an unjust call affecting your team. Your reflex?",
      options: [
        { text: "Stand up immediately — rank never excuses injustice.", weights: { courage: 3, justice: 3, independence: 2 }, insightTag: "Direct nerve confronted unfair rank." },
        { text: "Present calm, airtight evidence until they reconsider.", weights: { intellect: 3, diplomacy: 3 }, insightTag: "Composed preparation swayed rigid judgment." },
        { text: "Outwit the rule creatively so the team stays safe.", weights: { adaptability: 3, strategy: 3 }, insightTag: "Clever maneuvering shielded people cleanly." },
        { text: "Absorb the blow myself so quieter people aren't hurt.", weights: { empathy: 3, courage: 2, leadership: 2 }, insightTag: "Protective courage stood in the gap." },
      ],
    },
    {
      suffix: "07",
      context: "Team role",
      prompt: "What role do you naturally take on a long, difficult journey?",
      options: [
        { text: "Point scout — clearing hazards and testing limits.", weights: { courage: 3, adaptability: 3, independence: 1 }, insightTag: "Front-line nerve kept momentum unstoppable." },
        { text: "Architect — keeping tools, plans, and records sharp.", weights: { craftsmanship: 3, intellect: 2, strategy: 2 }, insightTag: "Precision planning kept the mission intact." },
        { text: "Steadfast pillar — guarding morale and shared honor.", weights: { leadership: 3, justice: 2, empathy: 2 }, insightTag: "Calm dignity held the whole team together." },
        { text: "Navigator — spotting patterns and harmony ahead.", weights: { vision: 3, diplomacy: 2, intellect: 2 }, insightTag: "Farsighted pattern reading guided the route." },
      ],
    },
    {
      suffix: "08",
      context: "Quiet mastery",
      prompt: "How do you judge whether someone is truly capable?",
      options: [
        { text: "Clean execution under tight limits.", weights: { craftsmanship: 3, ambition: 2, strategy: 2 }, insightTag: "Practical craft proved real capability." },
        { text: "Clarity of thought and calm articulation.", weights: { intellect: 3, diplomacy: 2, vision: 2 }, insightTag: "Lucid intellect spoke louder than volume." },
        { text: "Whether they keep their word when stakes hurt.", weights: { justice: 3, courage: 3 }, insightTag: "Unshakeable honor defined true strength." },
        { text: "How fast they adapt when plans explode.", weights: { adaptability: 3, independence: 3 }, insightTag: "Fearless agility impressed you most." },
      ],
    },
    {
      suffix: "09",
      context: "Under pressure",
      prompt: "You are outnumbered and cornered in a high-stakes debate. What comes out?",
      options: [
        { text: "Playful audacity — flip the board completely.", weights: { adaptability: 3, independence: 3, courage: 2 }, insightTag: "Audacious agility broke the trap open." },
        { text: "Ice-calm poise and razor-sharp logic.", weights: { intellect: 3, strategy: 3 }, insightTag: "Calm command of facts won the room." },
        { text: "Unblinking resolve — refuse to yield an inch on truth.", weights: { justice: 3, courage: 2, leadership: 2 }, insightTag: "Steadfast conviction outlasted pressure." },
        { text: "Warm perspective that turns rivals into listeners.", weights: { diplomacy: 3, empathy: 3 }, insightTag: "Human poise turned heat into dialogue." },
      ],
    },
    {
      suffix: "10",
      context: "Restoring balance",
      prompt: "A community feels fractured after a rough year. What heals it first?",
      options: [
        { text: "Patiently mending every broken pillar one by one.", weights: { empathy: 3, craftsmanship: 3, vision: 1 }, insightTag: "Hands-on care mended what words alone could not." },
        { text: "Restoring fair standards people can trust again.", weights: { justice: 3, leadership: 3 }, insightTag: "Fair standards rebuilt shared confidence." },
        { text: "Bringing people together through learning and shared culture.", weights: { intellect: 2, diplomacy: 3, vision: 2 }, insightTag: "Shared understanding bridged old divides." },
        { text: "Sparking bold new energy to leave stale grief behind.", weights: { ambition: 3, courage: 2, adaptability: 2 }, insightTag: "Forward vitality carried everyone out of stagnation." },
      ],
    },
    {
      suffix: "11",
      context: "Personal standard",
      prompt: "What frustrates you fastest?",
      options: [
        { text: "Sloppy shortcuts dressed up as finished work.", weights: { craftsmanship: 3, intellect: 2, justice: 2 }, insightTag: "Precision and honest craft mattered deeply." },
        { text: "Cowardice or abandoning friends under heat.", weights: { courage: 3, justice: 3 }, insightTag: "Loyalty and backbone were non-negotiable." },
        { text: "Pompous rules made to keep bright outsiders small.", weights: { independence: 3, adaptability: 3 }, insightTag: "Arbitrary walls sparked your fiercest pushback." },
        { text: "Cold ambition that forgets ordinary people.", weights: { empathy: 3, diplomacy: 2, vision: 2 }, insightTag: "Human warmth anchored every real ambition." },
      ],
    },
    {
      suffix: "12",
      context: "Signature energy",
      prompt: "Which phrase captures you at full strength?",
      options: [
        { text: "Master builder of lasting things.", weights: { craftsmanship: 3, vision: 2, ambition: 2 }, insightTag: "Enduring architectural mastery defined you." },
        { text: "Unbreakable guardian of honor and promise.", weights: { justice: 3, leadership: 3, courage: 1 }, insightTag: "Steadfast righteousness shaped your legacy." },
        { text: "Clear scholar of patterns and words.", weights: { intellect: 3, vision: 3, diplomacy: 1 }, insightTag: "Luminous scholarship anchored your strength." },
        { text: "Untamed spirit that leaps past every ceiling.", weights: { independence: 3, adaptability: 3, courage: 2 }, insightTag: "Fearless agility set your truest pace." },
      ],
    },
  ],

  korean: [
    {
      suffix: "01",
      context: "Founding purpose",
      prompt: "You get the chance to build a new community from scratch. Its core aim?",
      options: [
        { text: "Broadly benefiting ordinary people with fair laws.", weights: { leadership: 3, empathy: 3, justice: 2 }, insightTag: "Public wellbeing and fair order anchored your vision." },
        { text: "Practical harvest — food, skills, and self-reliance.", weights: { craftsmanship: 3, ambition: 2, adaptability: 2 }, insightTag: "Practical abundance and grit built lasting roots." },
        { text: "Learning, wise counsel, and long-horizon planning.", weights: { vision: 3, intellect: 3, strategy: 1 }, insightTag: "Foresight and shared wisdom shaped your foundation." },
        { text: "Deep endurance — protecting even those left behind.", weights: { empathy: 3, courage: 3 }, insightTag: "Devoted resilience sheltered every voice." },
      ],
    },
    {
      suffix: "02",
      context: "Proving worth",
      prompt: "Someone underestimates you because of your background. How do you respond?",
      options: [
        { text: "Outwork and outthink everyone until results silence doubt.", weights: { ambition: 3, independence: 3, courage: 2 }, insightTag: "Self-authored excellence answered dismissal cleanly." },
        { text: "Stay composed and let steady fairness win trust.", weights: { justice: 3, diplomacy: 2, leadership: 2 }, insightTag: "Calm dignity outlasted prejudice." },
        { text: "Study deeper than anyone in the room.", weights: { intellect: 3, vision: 2, craftsmanship: 2 }, insightTag: "Deep preparation built quiet authority." },
        { text: "Adapt creatively and open an unexpected path.", weights: { adaptability: 3, strategy: 3 }, insightTag: "Resourceful agility turned bias into surprise." },
      ],
    },
    {
      suffix: "03",
      context: "Long endurance",
      prompt: "A goal requires quiet patience through a difficult stretch. What keeps you steady?",
      options: [
        { text: "Devotion to the people counting on my return.", weights: { empathy: 3, courage: 3, justice: 1 }, insightTag: "Deep devotion carried you past exhaustion." },
        { text: "Clear sight of the brighter horizon ahead.", weights: { vision: 3, intellect: 2, leadership: 2 }, insightTag: "Long-range perspective outlasted temporary gloom." },
        { text: "Daily craft — tending small real progress every day.", weights: { craftsmanship: 3, adaptability: 2, ambition: 2 }, insightTag: "Consistent practical effort kept momentum alive." },
        { text: "Quiet pride — refusing to surrender my own standard.", weights: { independence: 3, courage: 2, strategy: 2 }, insightTag: "Sovereign grit kept your compass firm." },
      ],
    },
    {
      suffix: "04",
      context: "Crisis on the coast",
      prompt: "Unpredictable external forces threaten local livelihoods. Your first move?",
      options: [
        { text: "Take command calmly and coordinate every resource.", weights: { leadership: 3, strategy: 3, courage: 1 }, insightTag: "Calm sovereign coordination steadied chaos." },
        { text: "Protect families and essential supplies first.", weights: { empathy: 3, craftsmanship: 2, justice: 2 }, insightTag: "Securing human basics came ahead of debate." },
        { text: "Read the shifting currents fast and adjust our plan.", weights: { adaptability: 3, vision: 3 }, insightTag: "Reading shifting tides turned peril into navigation." },
        { text: "Go directly to the source to negotiate or solve it.", weights: { courage: 3, diplomacy: 3 }, insightTag: "Direct initiative met danger face-to-face." },
      ],
    },
    {
      suffix: "05",
      context: "Forgiveness & justice",
      prompt: "Someone who once wronged you now genuinely needs your help. What do you do?",
      options: [
        { text: "Help them with dignity — healing matters more than spite.", weights: { empathy: 3, courage: 2, justice: 2 }, insightTag: "Generous resilience rose above bitterness." },
        { text: "Help fairly, while keeping crystal-clear boundaries.", weights: { justice: 3, strategy: 2, independence: 2 }, insightTag: "Balanced boundaries paired fairness with wisdom." },
        { text: "Turn the moment into a lasting alliance of peace.", weights: { diplomacy: 3, leadership: 2, vision: 2 }, insightTag: "Statesmanship turned past wounds into harmony." },
        { text: "Verify their honesty carefully before committing resources.", weights: { intellect: 3, strategy: 3 }, insightTag: "Clear discernment guarded against blind trust." },
      ],
    },
    {
      suffix: "06",
      context: "Valued gift",
      prompt: "If you could give your community one lasting gift, what would it be?",
      options: [
        { text: "Fair institutions that protect dignity for all.", weights: { leadership: 3, justice: 3, vision: 1 }, insightTag: "Civic harmony and fairness led your ideals." },
        { text: "Fertile harvest, practical skill, and thriving work.", weights: { craftsmanship: 3, ambition: 2, empathy: 2 }, insightTag: "Tangible prosperity grounded your care." },
        { text: "Healing, compassion, and strength for hard crossings.", weights: { empathy: 3, courage: 3 }, insightTag: "Restorative compassion sat at your center." },
        { text: "Mastery of trade, tides, and distant horizons.", weights: { strategy: 2, adaptability: 3, vision: 2 }, insightTag: "Wide horizons and stewardship drew you." },
      ],
    },
    {
      suffix: "07",
      context: "Decision style",
      prompt: "How do you make your best big calls?",
      options: [
        { text: "Weigh long-term public benefit above personal gain.", weights: { vision: 3, justice: 3 }, insightTag: "Long-horizon civic balance guided your choices." },
        { text: "Trust quick resourcefulness and bold initiative.", weights: { adaptability: 3, courage: 2, ambition: 2 }, insightTag: "Inventive boldness turned openings into wins." },
        { text: "Listen deeply to every voice before charting the course.", weights: { diplomacy: 3, empathy: 3 }, insightTag: "Attentive listening made your decisions durable." },
        { text: "Rely on sober analysis and independent judgment.", weights: { intellect: 3, independence: 3 }, insightTag: "Clear independent thought anchored you." },
      ],
    },
    {
      suffix: "08",
      context: "Facing rejection",
      prompt: "An important door closes right in front of you. Next step?",
      options: [
        { text: "Keep walking — build a path they never saw coming.", weights: { independence: 3, courage: 3, adaptability: 1 }, insightTag: "Unbroken resolve forged a fresh route." },
        { text: "Study why it closed and refine my preparation.", weights: { intellect: 3, craftsmanship: 2, strategy: 2 }, insightTag: "Quiet refinement turned rejection into skill." },
        { text: "Bring allies together to build our own table.", weights: { leadership: 3, diplomacy: 2, ambition: 2 }, insightTag: "Collective building outgrew closed doors." },
        { text: "Stay tender — never let rejection harden my heart.", weights: { empathy: 3, justice: 2, vision: 2 }, insightTag: "Keeping compassion intact was your deepest strength." },
      ],
    },
    {
      suffix: "09",
      context: "What anchors you",
      prompt: "Which landscape feels most like home to your spirit?",
      options: [
        { text: "A high mountain peak with clear, wide horizons.", weights: { vision: 3, leadership: 3 }, insightTag: "Elevated clarity and stewardship grounded you." },
        { text: "Rich soil ready to be planted and worked.", weights: { craftsmanship: 3, ambition: 2, independence: 2 }, insightTag: "Self-reliant harvest and craft felt like home." },
        { text: "Deep ocean currents moving with quiet sovereign power.", weights: { strategy: 3, justice: 2, intellect: 2 }, insightTag: "Depth, rhythm, and maritime poise suited you." },
        { text: "A lantern-lit road welcoming weary travelers.", weights: { empathy: 3, courage: 2, diplomacy: 2 }, insightTag: "Warmth and devoted guidance defined home." },
      ],
    },
    {
      suffix: "10",
      context: "Working with others",
      prompt: "What makes a team truly unstoppable to you?",
      options: [
        { text: "Shared humane purpose and clear civic direction.", weights: { leadership: 3, vision: 2, empathy: 2 }, insightTag: "Humane shared direction united your teams." },
        { text: "Resourceful people who never freeze under surprise.", weights: { adaptability: 3, courage: 2, independence: 2 }, insightTag: "Fearless agility powered your favorite teams." },
        { text: "Honest accountability and clean craftsmanship.", weights: { justice: 3, craftsmanship: 3 }, insightTag: "Reliable standards built deep team trust." },
        { text: "Deep loyalty that holds when the road gets dark.", weights: { empathy: 3, diplomacy: 2, courage: 2 }, insightTag: "Devoted solidarity outlasted every trial." },
      ],
    },
    {
      suffix: "11",
      context: "Personal edge",
      prompt: "People quietly admire one thing about you. What is it?",
      options: [
        { text: "My calm ability to bring order out of confusion.", weights: { leadership: 3, intellect: 2, vision: 2 }, insightTag: "Ordered clarity gave people quiet confidence." },
        { text: "My refusal to stay boxed in by small expectations.", weights: { independence: 3, ambition: 3 }, insightTag: "Bold self-direction inspired everyone around you." },
        { text: "My endurance and tenderness even after hard knocks.", weights: { empathy: 3, courage: 3 }, insightTag: "Resilient compassion set you apart." },
        { text: "My deep command of timing and hidden currents.", weights: { strategy: 3, adaptability: 2, diplomacy: 2 }, insightTag: "Quiet timing and tactical depth defined your edge." },
      ],
    },
    {
      suffix: "12",
      context: "Enduring mark",
      prompt: "Which legacy feels closest to your heart?",
      options: [
        { text: "Founding something fair that outlives my name.", weights: { leadership: 3, vision: 3, justice: 1 }, insightTag: "Enduring humane foundations defined your legacy." },
        { text: "Feeding and empowering people through bold enterprise.", weights: { craftsmanship: 2, ambition: 3, adaptability: 2 }, insightTag: "Resourceful abundance left a living mark." },
        { text: "Holding deep equilibrium through calm sovereignty.", weights: { intellect: 2, strategy: 3, justice: 2 }, insightTag: "Sovereign balance stood at the heart of your impact." },
        { text: "Bringing healing and light where others gave up.", weights: { empathy: 3, courage: 3 }, insightTag: "Devoted healing was your truest gift." },
      ],
    },
  ],

  japanese: [
    {
      suffix: "01",
      context: "Bringing people back",
      prompt: "A key voice withdraws in frustration, stalling the whole group. Your approach?",
      options: [
        { text: "Spark curiosity and warmth so they choose to step back out.", weights: { diplomacy: 3, strategy: 3, intellect: 2 }, insightTag: "Thoughtful psychology unlocked stalemate gently." },
        { text: "Radiate steady clarity and restore harmony from the center.", weights: { leadership: 3, empathy: 2, vision: 2 }, insightTag: "Luminous steadiness drew everyone back together." },
        { text: "Confront the real tension directly and clear the air.", weights: { courage: 3, independence: 3 }, insightTag: "Honest storm-clearing broke false politeness." },
        { text: "Keep essential daily work humming reliably in the meantime.", weights: { craftsmanship: 3, ambition: 2, adaptability: 2 }, insightTag: "Dependable enterprise steadied the whole group." },
      ],
    },
    {
      suffix: "02",
      context: "Style of power",
      prompt: "Which natural force mirrors how you operate?",
      options: [
        { text: "Morning sunlight — warm, clear, and unifying.", weights: { leadership: 3, vision: 2, empathy: 2 }, insightTag: "Warm unifying clarity mirrored your nature." },
        { text: "Still moonlight — measured, observant, and exact.", weights: { intellect: 3, justice: 3, independence: 1 }, insightTag: "Quiet nocturnal precision suited your mind." },
        { text: "A sudden storm — fierce, honest, and impossible to ignore.", weights: { courage: 3, independence: 2, ambition: 2 }, insightTag: "Elemental directness defined your energy." },
        { text: "A thriving market — nimble, industrious, and abundant.", weights: { craftsmanship: 3, adaptability: 3, diplomacy: 1 }, insightTag: "Industrious prosperity reflected your rhythm." },
      ],
    },
    {
      suffix: "03",
      context: "Before big choices",
      prompt: "Everyone rushes toward an obvious decision, yet something feels missed. You:",
      options: [
        { text: "Gather sharp thinkers quietly to weigh every angle.", weights: { intellect: 3, strategy: 3, vision: 2 }, insightTag: "Measured counsel uncovered subtle answers." },
        { text: "Hold firm standards — never trade accuracy for speed.", weights: { justice: 3, independence: 2, craftsmanship: 2 }, insightTag: "Exact standards protected quality over rush." },
        { text: "Speak up loudly to stop a careless mistake.", weights: { courage: 3, leadership: 2, justice: 2 }, insightTag: "Fearless candor interrupted groupthink." },
        { text: "Test a small practical version to see what actually works.", weights: { adaptability: 3, craftsmanship: 2, ambition: 2 }, insightTag: "Practical testing beat pure theory." },
      ],
    },
    {
      suffix: "04",
      context: "Craft & detail",
      prompt: "What brings out your highest discipline?",
      options: [
        { text: "Daily craft and reliable stewardship of abundance.", weights: { craftsmanship: 3, ambition: 3, empathy: 1 }, insightTag: "Patient industry powered your excellence." },
        { text: "Order, rhythm, and clean boundaries.", weights: { justice: 3, intellect: 2, vision: 2 }, insightTag: "Measured rhythm sharpened your best work." },
        { text: "High-intensity breakthroughs that shake up stagnation.", weights: { courage: 3, ambition: 2, independence: 2 }, insightTag: "High-voltage challenges woke up your focus." },
        { text: "Weaving diverse talents into one clear harmony.", weights: { leadership: 3, diplomacy: 3 }, insightTag: "Unifying distinct people drew out your best." },
      ],
    },
    {
      suffix: "05",
      context: "After a mistake",
      prompt: "You push too hard and create real fallout. How do you make it right?",
      options: [
        { text: "Own it fully and earn back trust through bold protection.", weights: { courage: 3, justice: 2, empathy: 2 }, insightTag: "Courageous redemption turned error into strength." },
        { text: "Step back quietly, study the flaw, and rebuild cleanly.", weights: { intellect: 3, vision: 2, independence: 2 }, insightTag: "Honest reflection refined your next step." },
        { text: "Repair the practical damage first with steady work.", weights: { craftsmanship: 3, empathy: 2, adaptability: 2 }, insightTag: "Tangible repair spoke louder than apologies." },
        { text: "Restore balance openly so shared trust holds.", weights: { leadership: 2, diplomacy: 3, justice: 2 }, insightTag: "Gracious accountability mended the room." },
      ],
    },
    {
      suffix: "06",
      context: "Leadership presence",
      prompt: "How do people experience you when you lead?",
      options: [
        { text: "Warm, luminous, and steady at the center.", weights: { leadership: 3, empathy: 3, diplomacy: 1 }, insightTag: "Radiant steadiness rallied trust naturally." },
        { text: "Quietly brilliant — the strategist behind the smartest moves.", weights: { strategy: 3, intellect: 3, vision: 2 }, insightTag: "Quiet strategic counsel guided every turn." },
        { text: "Electric, bold, and unafraid of thunder.", weights: { courage: 3, ambition: 3 }, insightTag: "Unmistakable vitality drove momentum forward." },
        { text: "Exact, self-contained, and calm under pressure.", weights: { independence: 3, justice: 3 }, insightTag: "Cool self-possession set a high standard." },
      ],
    },
    {
      suffix: "07",
      context: "Unexpected obstacle",
      prompt: "A stubborn obstacle blocks a goal everyone depends on. Your reflex?",
      options: [
        { text: "Think laterally until a clever, bloodless solution clicks.", weights: { intellect: 3, strategy: 3, adaptability: 2 }, insightTag: "Original problem-solving cleared the road cleanly." },
        { text: "Meet it head-on with fearless grit.", weights: { courage: 3, leadership: 2, independence: 2 }, insightTag: "Direct valor overcame intimidation." },
        { text: "Outlast it through steady resourcefulness and craft.", weights: { craftsmanship: 3, ambition: 2, adaptability: 2 }, insightTag: "Patient industry outlasted friction." },
        { text: "Unite everyone's strengths so nobody fights alone.", weights: { empathy: 3, diplomacy: 3 }, insightTag: "Shared solidarity broke the barrier." },
      ],
    },
    {
      suffix: "08",
      context: "Personal boundaries",
      prompt: "Someone crosses an unspoken line of respect. How do you respond?",
      options: [
        { text: "Draw a clean, firm boundary with calm precision.", weights: { justice: 3, independence: 3 }, insightTag: "Exact, unshakeable boundaries protected your peace." },
        { text: "Answer with immediate, unmistakable energy.", weights: { courage: 3, leadership: 2, ambition: 1 }, insightTag: "Immediate clarity stopped disrespect cold." },
        { text: "Address it gracefully without burning future bridges.", weights: { diplomacy: 3, empathy: 2, vision: 2 }, insightTag: "Poised grace protected both dignity and peace." },
        { text: "Step back, read their intent, and adjust my stance smartly.", weights: { strategy: 3, intellect: 2, adaptability: 2 }, insightTag: "Composed discernment governed your response." },
      ],
    },
    {
      suffix: "09",
      context: "What sustains you",
      prompt: "What gives you lasting satisfaction over years?",
      options: [
        { text: "Watching harvests, businesses, and craft multiply steadily.", weights: { craftsmanship: 3, ambition: 3, adaptability: 1 }, insightTag: "Growing tangible abundance fulfilled you deeply." },
        { text: "Keeping clarity, peace, and shared light alive.", weights: { leadership: 2, empathy: 3, vision: 2 }, insightTag: "Sustaining shared light gave work meaning." },
        { text: "Unraveling deep problems nobody else could untangle.", weights: { intellect: 3, strategy: 3 }, insightTag: "Cracking tough puzzles kept your spirit sharp." },
        { text: "Living fiercely and honestly on my own terms.", weights: { independence: 3, courage: 3 }, insightTag: "Untamed honesty kept life vivid." },
      ],
    },
    {
      suffix: "10",
      context: "Reading timing",
      prompt: "When do you prefer to act on a major idea?",
      options: [
        { text: "At the exact rhythmic moment when everything aligns.", weights: { vision: 3, justice: 2, intellect: 2 }, insightTag: "Measured timing gave your actions clean precision." },
        { text: "Right now — strike while the spark is hot.", weights: { courage: 3, ambition: 3, adaptability: 1 }, insightTag: "Swift kinetic energy seized fleeting openings." },
        { text: "Once the right allies and council are aligned.", weights: { diplomacy: 3, strategy: 2, leadership: 2 }, insightTag: "Aligned counsel multiplied your impact." },
        { text: "Quietly and consistently, one step every morning.", weights: { craftsmanship: 3, empathy: 2, independence: 1 }, insightTag: "Steady daily rhythm outperformed sudden bursts." },
      ],
    },
    {
      suffix: "11",
      context: "Hidden strength",
      prompt: "What surprises people once they know you well?",
      options: [
        { text: "Fierce protectiveness underneath a rough exterior.", weights: { courage: 3, empathy: 3 }, insightTag: "Deep devotion sat beneath your bold surface." },
        { text: "Warm humor and sharpness behind quiet reflection.", weights: { intellect: 3, diplomacy: 2, strategy: 2 }, insightTag: "Quiet wit sharpened your reflective calm." },
        { text: "Steel resolve underneath warm, welcoming grace.", weights: { leadership: 3, justice: 2, vision: 2 }, insightTag: "Quiet steel backed up your warmth." },
        { text: "How effortlessly I pivot when circumstances change.", weights: { adaptability: 3, craftsmanship: 2, ambition: 2 }, insightTag: "Nimble versatility kept you ahead of change." },
      ],
    },
    {
      suffix: "12",
      context: "True mirror",
      prompt: "If a clear mirror reflected your nature, what would stand out first?",
      options: [
        { text: "Clear light that brings order and warmth.", weights: { leadership: 3, empathy: 2, vision: 2 }, insightTag: "Unifying light defined your clearest reflection." },
        { text: "Deep quiet focus and exact measure.", weights: { intellect: 3, justice: 2, independence: 2 }, insightTag: "Measured stillness anchored your reflection." },
        { text: "Electric vitality and unafraid honesty.", weights: { courage: 3, ambition: 2, independence: 2 }, insightTag: "Elemental nerve shone unmistakably." },
        { text: "Resourceful hands turning effort into abundance.", weights: { craftsmanship: 3, adaptability: 3, diplomacy: 1 }, insightTag: "Industrious grace defined your core." },
      ],
    },
  ],
};

export const WORLD_QUESTIONS: Record<WorldMythologyId, QuizQuestion[]> = Object.fromEntries(
  (Object.entries(WORLD_TEMPLATES) as [WorldMythologyId, PromptTemplate[]][]).map(
    ([mythId, templates]) => [
      mythId,
      templates.map((tpl) => ({
        id: `${mythId}-${tpl.suffix}`,
        category: mythId,
        scenarioContext: tpl.context,
        prompt: tpl.prompt,
        options: [
          { id: `${mythId}-${tpl.suffix}-a`, label: "A", ...tpl.options[0] },
          { id: `${mythId}-${tpl.suffix}-b`, label: "B", ...tpl.options[1] },
          { id: `${mythId}-${tpl.suffix}-c`, label: "C", ...tpl.options[2] },
          { id: `${mythId}-${tpl.suffix}-d`, label: "D", ...tpl.options[3] },
        ],
      })),
    ],
  ),
) as Record<WorldMythologyId, QuizQuestion[]>;
