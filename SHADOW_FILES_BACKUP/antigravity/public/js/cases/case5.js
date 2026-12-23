export const case5 = {
  id: 'case-5',
  number: '05',
  title: 'The Secret Letter',
  subtitle: 'A century-old wax seal broken behind a rotating estate hearth.',
  location: 'Hawthorne Ancestral Estate',
  date: 'February 27, 1999 — 09:40 PM',
  difficulty: 4,
  difficultyLabel: 'Master',
  estimatedTime: '18–25 min',
  accentColor: '#c99b52',
  bgImage: './assets/case5_bg.jpg',
  briefing: [
    'On the eve of Patriarch Alistair Hawthorne’s will reading, the century-old "Hawthorne Codex Letter" vanished from its locked mahogany writing bureau.',
    'The letter bears the original royal-bank cipher and names the true legal heir to the vast Hawthorne fortune — leaving only blank parchment behind an apparently intact wax seal.',
    'One hidden panel, one counterfeit stamp, and fifteen years of buried greed stand between truth and ruin.'
  ],
  victim: {
    name: 'Hawthorne Estate Trust',
    role: 'Ancestral Legal Archive',
    note: 'Reading of the will halted until the authentic Codex Letter is recovered.'
  },
  objective: 'Expose who forged the wax seal, prove why they stole the Secret Letter, and recover the truth behind the estate lineage.',
  rooms: [
    {
      id: 'c5-library',
      name: 'Ancestral Library',
      shortName: 'Library',
      atmosphere: 'Two-story oak bookshelves tower above a glowing green banker lamp and a slightly ajar fireplace panel.',
      tint: 'rgba(28, 20, 14, 0.34)',
      image: './assets/case5_bg.jpg',
      hotspots: [
        {
          id: 'hs-c5-seal',
          label: 'Bureau Wax Seal',
          icon: '◆',
          x: 47,
          y: 56,
          type: 'forensic',
          title: 'Resealed Red Wax Fragment',
          summary: 'The bureau’s seal looked intact at a glance — until lifted under magnification.',
          detail: 'Someone slid a heated brass blade beneath Alistair’s original seal and pressed fresh wax over the seam to mask the swap.',
          uvHint: 'UV scan reveals synthetic blue notary additive — matching Thomas Reid’s solicitor stamp, NOT antique beeswax!',
          clueId: 'c5-seal'
        },
        {
          id: 'hs-c5-ink',
          label: 'Blotter Sheet',
          icon: '✉',
          x: 62,
          y: 66,
          type: 'document',
          title: 'Reversed Wet Ink Blotter',
          summary: 'An ivory blotter tucked neatly under the writing bureau flap.',
          detail: 'Holding it to a mirror reveals a hurried fresh impression in blue solicitor ink: "Keep silent till dawn — T.R."',
          uvHint: 'Ink is still slightly hygroscopic — pressed less than an hour ago.',
          clueId: 'c5-ink'
        },
        {
          id: 'hs-c5-hearth',
          label: 'Fireplace Panel',
          icon: '⬡',
          x: 22,
          y: 48,
          type: 'physical',
          title: 'Scuffed Rotating Wall Panel',
          summary: 'Fresh chimney soot smudges run vertically along the hidden spring latch.',
          detail: 'Matches caretaker Beatrice Thorne’s report of hearing the secret passage click open shortly after 9:00 PM!',
          uvHint: 'Dark wool trench-coat lint clings to the carved oak hinge.',
          clueId: 'c5-hearth'
        },
        {
          id: 'hs-c5-ladder',
          label: 'Brass Ladder',
          icon: '◎',
          x: 78,
          y: 36,
          type: 'observation',
          title: 'Upper Shelf Dust Gap',
          summary: 'Thick undisturbed dust proves the theft did not come from the mezzanine.',
          detail: 'All movement occurred between the writing bureau and the rotating fireplace panel.',
          uvHint: 'No prints or tool marks.',
          clueId: null
        }
      ]
    },
    {
      id: 'c5-gallery',
      name: 'Upper Portrait Gallery',
      shortName: 'Gallery',
      atmosphere: 'Shadowed ancestral portraits flank a narrow balcony looking straight onto the Library corridor.',
      tint: 'rgba(18, 22, 34, 0.56)',
      image: './assets/case5_bg.jpg',
      hotspots: [
        {
          id: 'hs-c5-photo',
          label: 'Camera Roll Print',
          icon: '◉',
          x: 34,
          y: 54,
          type: 'digital',
          title: 'Timestamped Corridor Photo',
          summary: 'Snapped by journalist Lucas Hawthorne at exactly 9:18 PM.',
          detail: 'A silhouette in a tailored wool trench coat — identical to the guest cottage coat owned by Thomas Reid — slips silently out of the Library door holding a flat leather folio!',
          uvHint: 'Analog clock in the frame confirms 9:18 PM, one full hour after Reid claims he left.',
          clueId: 'c5-photo'
        },
        {
          id: 'hs-c5-demand',
          label: 'Console Envelope',
          icon: '▤',
          x: 68,
          y: 60,
          type: 'document',
          title: 'Eleanor’s Estate-Sale Demand',
          summary: 'Bitter letter insisting the manor be liquidated immediately (red herring).',
          detail: 'Eleanor wants fast cash and despises dusty archives, yet she didn’t even possess the duplicate brass bureau key — Reid insisted on holding it himself.',
          uvHint: 'Written boldly on personal stationery — nothing secretive.',
          clueId: 'c5-demand'
        },
        {
          id: 'hs-c5-frame',
          label: 'Founding Portrait',
          icon: '◎',
          x: 52,
          y: 34,
          type: 'observation',
          title: 'Portrait of Clara Thorne',
          summary: 'An overlooked inscription reads "First Covenant Keeper — 1894."',
          detail: 'Hints softly at why the true estate bloodline was buried inside the Secret Letter.',
          uvHint: 'Clean varnish.',
          clueId: null
        },
        {
          id: 'hs-c5-rail',
          label: 'Balcony Rail',
          icon: '◎',
          x: 82,
          y: 72,
          type: 'observation',
          title: 'Lucas’s Tripod Marks',
          summary: 'Confirms Lucas genuinely kept watch from the upper corridor.',
          detail: 'Faint rubber indentations match his press-camera tripod feet.',
          uvHint: 'Harmless dust.',
          clueId: null
        }
      ]
    },
    {
      id: 'c5-cellar',
      name: 'Hidden Cellar Study',
      shortName: 'Cellar Study',
      atmosphere: 'Cold stone shelving concealed behind the Library hearth, smelling of aged cedar and candle wax.',
      tint: 'rgba(14, 24, 30, 0.58)',
      image: './assets/case5_bg.jpg',
      hotspots: [
        {
          id: 'hs-c5-ledger',
          label: 'False Wall Panel',
          icon: '▤',
          x: 32,
          y: 52,
          type: 'document',
          title: 'Embezzlement Trust Ledger',
          summary: 'A battered black ledger stuffed behind loose mortar bricks.',
          detail: 'Fifteen consecutive years of skimmed charitable trust funds — totaling £4.2M routed secretly into "T.R. Fiduciary Offshore Accounts."',
          uvHint: 'Verified by Thomas Reid’s unmistakable notary flourish on every page.',
          clueId: 'c5-ledger'
        },
        {
          id: 'hs-c5-letter',
          label: 'Hollowed Legal Book',
          icon: '✉',
          x: 64,
          y: 56,
          type: 'physical',
          title: 'The Stolen Secret Letter',
          summary: 'Concealed neatly inside a carved-out copy of "Property Law Vol. IV."',
          detail: 'The authentic Hawthorne Codex Letter! It legally transfers the entire estate and royal-bank cipher directly to caretaker Beatrice Thorne’s lineage — whose first act would be a full audit of Reid’s trust!',
          uvHint: 'Alistair’s authentic beeswax crest shines clearly with zero blue notary additive.',
          clueId: 'c5-letter'
        },
        {
          id: 'hs-c5-candle',
          label: 'Brass Candlestick',
          icon: '◎',
          x: 48,
          y: 72,
          type: 'observation',
          title: 'Freshly Melted Beeswax',
          summary: 'Still soft beside a soot-blackened brass letter knife.',
          detail: 'The exact heated tool used to lift and reseal the writing bureau’s envelope without tearing the paper.',
          uvHint: 'Matching soot smear from the fireplace panel.',
          clueId: null
        },
        {
          id: 'hs-c5-grate',
          label: 'Iron Cellar Grate',
          icon: '⚷',
          x: 80,
          y: 44,
          type: 'observation',
          title: 'Padlocked Exterior Gate',
          summary: 'Bolted solidly from the inside since dusk.',
          detail: 'Proves the thief entered solely through the secret rotating fireplace panel in the Library.',
          uvHint: 'No scratches or pick marks.',
          clueId: null
        }
      ]
    }
  ],
  clues: [
    {
      id: 'c5-seal',
      title: 'Counterfeit Blue-Additive Wax Seal',
      category: 'Forensic',
      roomId: 'c5-library',
      critical: true,
      icon: '◆',
      summary: 'UV scan exposes modern blue notary wax additive from Reid’s stamp pressed over the resealed bureau flap.',
      labNote: 'Proves the seal was faked using a heated brass knife rather than left untouched.',
      linksTo: ['reid', 'c5-letter']
    },
    {
      id: 'c5-ledger',
      title: '£4.2M Embezzlement Ledger',
      category: 'Document',
      roomId: 'c5-cellar',
      critical: true,
      icon: '▤',
      summary: 'Hidden account book showing 15 years of Hawthorne trust funds siphoned to "T.R. Fiduciary."',
      labNote: 'Unmistakable motive — an immediate independent audit would land Thomas Reid in prison.',
      linksTo: ['reid']
    },
    {
      id: 'c5-letter',
      title: 'Recovered Secret Letter',
      category: 'Physical',
      roomId: 'c5-cellar',
      critical: true,
      icon: '✉',
      summary: 'The true Codex Letter concealed in a hollowed legal book, naming Beatrice Thorne’s lineage as heir.',
      labNote: 'Authentic beeswax crest intact. Explains why Reid panicked once he read its contents.',
      linksTo: ['reid', 'c5-seal']
    },
    {
      id: 'c5-photo',
      title: '9:18 PM Corridor Photograph',
      category: 'Digital',
      roomId: 'c5-gallery',
      critical: true,
      icon: '◉',
      summary: 'Lucas’s photo captures a trench-coated figure matching Reid leaving the Library at 9:18 PM.',
      labNote: 'Directly shatters Thomas Reid’s claim that he stayed at the guest cottage after 8:15 PM.',
      linksTo: ['reid']
    },
    {
      id: 'c5-ink',
      title: 'Blotter Sheet ("T.R.")',
      category: 'Document',
      roomId: 'c5-library',
      critical: true,
      icon: '✉',
      summary: 'Reversed wet blue ink reading: "Keep silent till dawn — T.R."',
      labNote: 'Matches Thomas Reid’s solicitor fountain pen.',
      linksTo: ['reid']
    },
    {
      id: 'c5-hearth',
      title: 'Fireplace Panel Soot & Wool Lint',
      category: 'Physical',
      roomId: 'c5-library',
      critical: false,
      icon: '⬡',
      summary: 'Fresh wool trench-coat lint on the hidden fireplace hinge leading into the Cellar Study.',
      labNote: 'Connects the upper Library bureau straight to the hidden ledger chamber below.',
      linksTo: ['reid']
    },
    {
      id: 'c5-demand',
      title: 'Eleanor’s Estate-Sale Demand',
      category: 'Document',
      roomId: 'c5-gallery',
      critical: false,
      icon: '▤',
      summary: 'Cold demand letter from Eleanor Hawthorne (red herring).',
      labNote: 'Public family bitterness — Eleanor lacked the duplicate brass bureau key.',
      linksTo: ['eleanor']
    }
  ],
  suspects: [
    {
      id: 'eleanor',
      name: 'Eleanor Hawthorne',
      role: 'Eldest Heiress',
      age: 49,
      personality: 'Regal, impatient, bluntly mercenary.',
      relationship: 'Niece expecting to inherit the estate and liquidate it.',
      motive: 'Desperate to sell the estate rapidly.',
      alibi: 'Admired ancestral portraits in the Upper Gallery from 8:00 to 10:30 PM.',
      isCulprit: false,
      avatarStyle: { skin: '#ead0bd', hair: '#302420', suit: '#2c1824', accent: '#d8b467', glasses: false, gender: 'f', bun: true },
      secretNote: 'Wanted to sell the estate legally — furious that Thomas Reid insisted on keeping sole possession of the duplicate bureau key.',
      questions: [
        { id: 'q-el1', label: 'Who held keys to the writing bureau?', text: 'Only Alistair — and Thomas Reid insisted on keeping the duplicate brass key locked inside his solicitor briefcase.', tone: 'helpful' },
        { id: 'q-el2', label: 'Explain your estate-sale demand letter.', requiresClue: 'c5-demand', text: 'I hate this drafty relic and I’ve said so loudly for years! Why forge wax seals when I expected to inherit it cleanly?', tone: 'angry' }
      ],
      presentReactions: {
        'c5-demand': { contradiction: true, stressDelta: 30, reply: '"Yes, I demanded a sale! I’m blunt, Detective — NOT a burglar! Ask our saintly solicitor why he wouldn’t surrender the duplicate key!"', secretUnlocked: true },
        default: { contradiction: false, stressDelta: 5, reply: '"I wouldn’t lower myself to crawling through fireplace soot."' }
      }
    },
    {
      id: 'reid',
      name: 'Thomas Reid',
      role: 'Family Solicitor',
      age: 58,
      personality: 'Suave, scholarly, ruthlessly self-preserving.',
      relationship: 'Trustee managing the Hawthorne charitable fortune for 15 years.',
      motive: 'The Secret Letter gives the estate to Beatrice’s lineage — triggering an immediate audit that would expose £4.2M in embezzlement.',
      alibi: 'Swears the wax seal stood untouched when he locked the Library at 8:15 PM and walked to the guest cottage.',
      isCulprit: true,
      avatarStyle: { skin: '#dcc0a4', hair: '#8f949d', suit: '#1a202c', accent: '#c99b52', glasses: true, gender: 'm', mustache: true },
      secretNote: 'Re-entered at 9:18 PM in his trench coat, lifted the seal with a heated brass blade, hid the letter in the Hidden Cellar Study, and resealed it with his own notary wax.',
      questions: [
        { id: 'q-r1', label: 'When did you last inspect the Codex bureau?', text: 'At 8:15 PM sharp. The red seal stood pristine as century glass, I locked the double doors, and retired straight to the guest cottage.', tone: 'confident' },
        { id: 'q-r2', label: 'Do you carry a wool trench coat at night?', text: 'Certainly — these estate halls stay damp. Surely wearing outerwear isn’t a crime.', tone: 'defensive' },
        { id: 'q-r3', label: 'Explain "T.R. Fiduciary" in the cellar ledger.', requiresClue: 'c5-ledger', text: 'He goes eerily quiet. "You found the hidden stone panel... That account was temporary estate reallocation!"', tone: 'stressed' }
      ],
      presentReactions: {
        'c5-seal': { contradiction: true, stressDelta: 50, reply: 'Reid adjusts his spectacles hastily. "Blue notary wax? Impossible — the heated brass must have blended... I mean, anyone can purchase notary sticks!"', secretUnlocked: true },
        'c5-photo': { contradiction: true, stressDelta: 55, reply: '"Lucas photographed me at 9:18?! That meddling boy had no right lurking on the balcony!"', secretUnlocked: true },
        'c5-ledger': { contradiction: true, stressDelta: 60, reply: 'His hands tremble against the oak table. "Fifteen years balancing this ruin! If Beatrice audited the trust, I’d die behind bars!"', secretUnlocked: true },
        'c5-letter': { contradiction: true, stressDelta: 60, reply: '"You recovered the Codex itself... Well then, Detective, the Hawthorne family secret is no longer mine to bury."', secretUnlocked: true },
        default: { contradiction: false, stressDelta: 6, reply: '"Careful, Detective. Accusing a senior solicitor without airtight proof ends careers quickly."' }
      }
    },
    {
      id: 'beatrice',
      name: 'Beatrice Thorne',
      role: 'Estate Caretaker',
      age: 44,
      personality: 'Warm, grounded, fiercely loyal to the estate’s history.',
      relationship: 'Raised inside Hawthorne Manor; unknowingly named true heir.',
      motive: 'None — completely unaware of the letter’s contents.',
      alibi: 'Locked the exterior cellar grate before dusk; heard the secret fireplace panel click past 9:00 PM.',
      isCulprit: false,
      avatarStyle: { skin: '#e6c8b0', hair: '#524034', suit: '#263029', accent: '#9bb38f', glasses: false, gender: 'f', bun: true },
      secretNote: 'Truth witness who confirms the outer cellar gate was locked solid — meaning the thief used the secret hearth passage.',
      questions: [
        { id: 'q-b1', label: 'What did you hear after 9:00 PM?', text: 'The hidden fireplace panel clicked sharply — I always know that spring creak! Moments later soot drifted under the door.', tone: 'helpful' },
        { id: 'q-b2', label: 'Could someone enter the cellar from outside?', text: 'Never. I padlocked the iron grate from the inside at sunset.', tone: 'calm' }
      ],
      presentReactions: {
        'c5-letter': { contradiction: false, stressDelta: 5, reply: 'Beatrice gasps softly, tears rising. "My grandmother’s name... Alistair wanted the estate saved from ruin. No wonder Reid panicked."' },
        default: { contradiction: false, stressDelta: 4, reply: '"I only keep the rooms dusted and locked, Detective."' }
      }
    },
    {
      id: 'lucas',
      name: 'Lucas Hawthorne',
      role: 'Investigative Journalist',
      age: 29,
      personality: 'Cynical, curious, stubbornly principled.',
      relationship: 'Estranged nephew investigating rumors of forged deeds.',
      motive: 'Exposing family corruption.',
      alibi: 'Photographed the upper corridor with a press camera on a tripod.',
      isCulprit: false,
      avatarStyle: { skin: '#d8b498', hair: '#2c221b', suit: '#1d2432', accent: '#75a0c4', glasses: false, gender: 'm', beard: true },
      secretNote: 'Holds the timestamped 9:18 PM photograph proving Thomas Reid slipped back out of the Library.',
      questions: [
        { id: 'q-lu1', label: 'Why were you photographing the corridor?', text: 'Tipsters whispered someone was doctoring Hawthorne trust deeds. Check my 9:18 PM frame — I caught a trench coat sneaking out with a leather folio!', tone: 'helpful' }
      ],
      presentReactions: {
        'c5-photo': { contradiction: false, stressDelta: 5, reply: '"Clear as daylight — 9:18 PM, wool trench coat, solicitor’s folio. Case closed if you ask me."' },
        default: { contradiction: false, stressDelta: 4, reply: '"I shoot film and follow the money — check the Cellar Study!"' }
      }
    }
  ],
  boardLinks: [
    { id: 'link-c5-1', a: 'reid', b: 'c5-seal', note: 'Blue notary wax additive matches Reid’s briefcase stamp — proving forgery.' },
    { id: 'link-c5-2', a: 'reid', b: 'c5-photo', note: 'Lucas’s 9:18 PM photograph shatters Reid’s guest-cottage alibi.' },
    { id: 'link-c5-3', a: 'reid', b: 'c5-ledger', note: '£4.2M skimmed to "T.R. Fiduciary" proves fifteen years of embezzlement.' },
    { id: 'link-c5-4', a: 'reid', b: 'c5-letter', note: 'Recovered Codex Letter transfers the estate to Beatrice — exposing Reid’s fraud.' },
    { id: 'link-c5-5', a: 'reid', b: 'c5-ink', note: 'Reversed wet blotter ink carries Reid’s unmistakable warning: "T.R."' }
  ],
  accusationOptions: {
    motives: [
      { id: 'm-embezzle', label: 'Hiding 15 years of £4.2M trust embezzlement before the true heir triggered an audit.' },
      { id: 'm-sell', label: 'Forcing an immediate real-estate sale to pay luxury debts.' },
      { id: 'm-story', label: 'Stealing the royal-bank cipher to publish a bestselling scandal exposé.' },
      { id: 'm-grudge', label: 'Revenge over a century-old caretaker family feud.' }
    ],
    methods: [
      { id: 'h-wax', label: 'Used a heated brass blade to lift and reseal the wax with notary wax, hiding the letter behind the secret fireplace panel.' },
      { id: 'h-window', label: 'Climbed through the padlocked exterior cellar grate using a forged padlock key.' },
      { id: 'h-fire', label: 'Burned the original Codex Letter completely inside the Library hearth.' },
      { id: 'h-switch', label: 'Replaced the letter earlier that week before arriving at the estate.' }
    ]
  },
  solution: {
    culpritId: 'reid',
    motiveId: 'm-embezzle',
    methodId: 'h-wax',
    explanation: [
      'For fifteen years, family solicitor Thomas Reid siphoned £4.2M from the Hawthorne charitable trust into offshore accounts under "T.R. Fiduciary."',
      'When he realized the Secret Letter named caretaker Beatrice Thorne’s lineage as the true legal heir — who would immediately audit the trust — Reid returned to the Library at 9:18 PM (caught on Lucas’s corridor camera), slipped through the rotating fireplace panel into the Hidden Cellar Study, and stashed the authentic letter inside a hollowed legal volume.',
      'To buy silence until morning, he carefully lifted the bureau’s seal with a heated brass blade and pressed a fresh coating of his own blue-additive notary wax over blank parchment.'
    ]
  },
  hints: [
    'Use the UV LIGHT tool on the Bureau Wax Seal inside the Ancestral Library — it isn’t antique beeswax!',
    'Examine the rotating Fireplace Panel closely; it unlocks access to a hidden third room.',
    'Check the Upper Portrait Gallery for a timestamped photograph that breaks Thomas Reid’s 8:15 PM alibi.',
    'Inspect both the False Wall Panel and Hollowed Legal Book inside the Hidden Cellar Study before confronting Reid.'
  ]
};
