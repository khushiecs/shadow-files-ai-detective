export const case1 = {
  id: 'case-1',
  number: '01',
  title: 'The Missing Diamond',
  subtitle: 'A blackout at Sterling Manor leaves an empty velvet pedestal.',
  location: 'Sterling Luxury Mansion',
  date: 'October 14, 1998 — 10:15 PM',
  difficulty: 1,
  difficultyLabel: 'Beginner',
  estimatedTime: '10–15 min',
  accentColor: '#d4a84f',
  bgImage: './assets/case1_bg.jpg',
  briefing: [
    'At 9:48 PM during Lord Victor Sterling’s charity gala, the chandeliers inside the Grand Gallery went dark for exactly four minutes.',
    'When auxiliary power returned, the priceless 42-carat "Star of Valencia" diamond had vanished from its locked glass display case.',
    'No guests left the estate. Four individuals had access near the gallery corridors during the blackout. Separate deceit from fear, inspect every room carefully, and recover the truth.'
  ],
  victim: {
    name: 'Lord Victor Sterling',
    role: 'Estate Owner & Collector',
    note: 'Insured the Star of Valencia for $14M one week prior to the gala.'
  },
  objective: 'Identify who stole the Star of Valencia, uncover their motive and method, and select the supporting evidence.',
  rooms: [
    {
      id: 'c1-gallery',
      name: 'Grand Gallery',
      shortName: 'Gallery',
      atmosphere: 'Warm gold sconces over dark marble; an empty glass pedestal dominates the center.',
      tint: 'rgba(20, 26, 42, 0.32)',
      image: './assets/case1_bg.jpg',
      hotspots: [
        {
          id: 'hs-c1-pedestal',
          label: 'Display Pedestal',
          icon: '◆',
          x: 50,
          y: 52,
          type: 'forensic',
          title: 'Shattered Edge of Display Case',
          summary: 'The glass case is still locked, yet a hairline circular score runs cleanly along the rear seam.',
          detail: 'Someone cut the rear glass pane using a precision diamond-tipped ring instead of forcing the brass lock. A micro-thread of black silk clings to the hinge.',
          uvHint: 'UV scan illuminates a razor-sharp partial thumbprint and a microscopic fleck of 18k rose-gold watch lacquer along the cut seam.',
          clueId: 'c1-cutter'
        },
        {
          id: 'hs-c1-planter',
          label: 'Marble Planter',
          icon: '✉',
          x: 19,
          y: 66,
          type: 'document',
          title: 'Crumpled Champagne Envelope',
          summary: 'Stuffed deep beneath damp fern leaves beside the gallery archway.',
          detail: 'Inside sits a half-torn offshore telegram stamped with today’s date: "VALENCIA — $12M escrow ready. Midnight dock berth 7. Bring stone wrapped."',
          uvHint: 'No hidden ink — the embossing bears the crest of the Grand Regency Club, Julian Vance’s private lounge.',
          clueId: 'c1-telegram'
        },
        {
          id: 'hs-c1-terrace',
          label: 'Terrace Glass',
          icon: '◈',
          x: 82,
          y: 56,
          type: 'forensic',
          title: 'Half-Empty Scotch Glass',
          summary: 'Resting on the open balcony ledge overlooking the rain-wet garden.',
          detail: 'Julian Vance claims he stood here smoking between 9:40 and 10:05 PM with a fresh scotch.',
          uvHint: 'Thermal ring analysis shows melted ice and stale warm liquor — untouched for over 40 minutes. The adjacent ashtray holds only cold ash.',
          clueId: 'c1-glass'
        },
        {
          id: 'hs-c1-portrait',
          label: 'Founder Portrait',
          icon: '◎',
          x: 33,
          y: 34,
          type: 'observation',
          title: 'Oil Portrait of Lord Sterling',
          summary: 'A gilded frame hung directly above the velvet stanchion.',
          detail: 'The portrait shows no signs of disturbance. A tiny brass pinhole behind the right frame leads toward the east corridor — old Victorian speaking tubes, not a modern sensor.',
          uvHint: 'Clean dust layer. Nothing was hidden behind the canvas.',
          clueId: null
        }
      ]
    },
    {
      id: 'c1-pantry',
      name: 'Butler’s Pantry',
      shortName: 'Pantry',
      atmosphere: 'Narrow service corridor lined with silver trays, linen shelves, and the mansion’s brass fuse box.',
      tint: 'rgba(42, 26, 14, 0.56)',
      image: './assets/case1_bg.jpg',
      hotspots: [
        {
          id: 'hs-c1-fusebox',
          label: 'Breaker Box',
          icon: '⚡',
          x: 42,
          y: 44,
          type: 'physical',
          title: 'Main Fuse Panel',
          summary: 'The master gallery circuit switch was pulled manually, not blown by a surge.',
          detail: 'Wedged beneath the steel bottom latch gleams a detached silver-and-gold cufflink engraved with delicate serif initials: "J.V."',
          uvHint: 'Dark axle grease and a smudge of silk lint coat the edges of the cufflink — torn away in haste during the blackout.',
          clueId: 'c1-cufflink'
        },
        {
          id: 'hs-c1-ledger',
          label: 'Pantry Ledger',
          icon: '▤',
          x: 70,
          y: 62,
          type: 'document',
          title: 'Wine Cellar Pawn Receipt',
          summary: 'Tucked under a stack of folded damask napkins on the butler’s cart.',
          detail: 'A pawnshop voucher signed "A. Pendelton" for three bottles of 1954 Bordeaux, totaling £1,800 — dated three days before the gala.',
          uvHint: 'Stained with ordinary ink and hospital prescription receipts — a desperate personal debt, unrelated to jewelry fencing.',
          clueId: 'c1-receipt'
        },
        {
          id: 'hs-c1-keys',
          label: 'Brass Key Hook',
          icon: '⚷',
          x: 24,
          y: 54,
          type: 'physical',
          title: 'Spare Utility Key',
          summary: 'A spare key to the fuse-box alcove hanging freshly polished on hook #4.',
          detail: 'Clara says the spare key is usually tarnished. It smells faintly of lemon linen polish, hastily wiped clean.',
          uvHint: 'Someone handled it while wearing smooth leather dress gloves — leaving zero ridge impressions.',
          clueId: 'c1-keycard'
        },
        {
          id: 'hs-c1-champagne',
          label: 'Champagne Cart',
          icon: '◈',
          x: 58,
          y: 74,
          type: 'observation',
          title: 'Silver Service Cart',
          summary: 'Two chilled crystal flutes sit untouched beneath a damp linen cloth.',
          detail: 'A guest list card confirms Arthur Pendelton signed off the 9:40 PM champagne round in the east drawing room.',
          uvHint: 'Just sparkling condensation droplets and sugar residue.',
          clueId: null
        }
      ]
    },
    {
      id: 'c1-security',
      name: 'Security Office',
      shortName: 'Security',
      atmosphere: 'Banks of flickering CRT monitors humming beside steel filing cabinets and the gate alarm switch.',
      tint: 'rgba(10, 28, 42, 0.58)',
      image: './assets/case1_bg.jpg',
      hotspots: [
        {
          id: 'hs-c1-console',
          label: 'CCTV Console',
          icon: '◉',
          x: 52,
          y: 48,
          type: 'digital',
          title: 'Alert & Camera Event Log',
          summary: 'A printout tape spills from the auxiliary monitor printer.',
          detail: 'The east gate alarm never tripped at 9:45 PM. Instead, motion-alert chimes were manually muted at 9:40 PM, leaving the console unmonitored until the 9:48 PM blackout.',
          uvHint: 'Pencil coffee rings stain the desk beside the mute toggle — someone grew drowsy on shift.',
          clueId: 'c1-log'
        },
        {
          id: 'hs-c1-coat',
          label: 'Rain Coat Rack',
          icon: '◎',
          x: 22,
          y: 44,
          type: 'observation',
          title: 'Guard’s Wet Poncho',
          summary: 'Completely bone-dry despite steady rain outside since 9:15 PM.',
          detail: 'If Marcus had really jogged out to inspect the east garden gate at 9:45 PM, his heavy cloak would be soaked. It isn’t.',
          uvHint: 'Zero mud or rain spatters along the hem.',
          clueId: null
        },
        {
          id: 'hs-c1-safe',
          label: 'Incident Binder',
          icon: '▤',
          x: 78,
          y: 58,
          type: 'observation',
          title: 'Estate Guest Roster',
          summary: 'A typed binder listing every attendee’s arrival time and coat check number.',
          detail: 'Julian Vance checked a rose-gold chronograph and arrived with a slim leather attaché case despite the formal gala dress code.',
          uvHint: 'Note written in margin: "Vance asked staff twice where the gallery breaker switch was located."',
          clueId: null
        },
        {
          id: 'hs-c1-window',
          label: 'Corridor Window',
          icon: '⬡',
          x: 38,
          y: 30,
          type: 'observation',
          title: 'Hallway Sightline',
          summary: 'Frosted glass looking straight toward the Pantry stairwell.',
          detail: 'Even from this seat, anyone wearing evening black slipping toward the breaker box would be visible as a silhouette.',
          uvHint: 'Faint dust; no tampering marks.',
          clueId: null
        }
      ]
    }
  ],
  clues: [
    {
      id: 'c1-cutter',
      title: 'Diamond-Cut Glass & Gold Flake',
      category: 'Forensic',
      roomId: 'c1-gallery',
      critical: true,
      icon: '◆',
      summary: 'Display rear pane sliced cleanly with a ring cutter; trace 18k rose-gold watch lacquer caught on the seam.',
      labNote: 'Spectroscopy matches custom rose-gold plating used on Swiss Patek dress watches — identical to Julian Vance’s cuff-peeked timepiece.',
      linksTo: ['julian', 'c1-cufflink']
    },
    {
      id: 'c1-cufflink',
      title: 'Engraved "J.V." Cufflink',
      category: 'Physical',
      roomId: 'c1-pantry',
      critical: true,
      icon: '◎',
      summary: 'Silver-and-gold cufflink wedged under the Pantry breaker box latch, monogrammed "J.V."',
      labNote: 'Micro-fibers and black axle grease on the clasp confirm it snagged violently when the breaker lever was yanked down at 9:48 PM.',
      linksTo: ['julian', 'c1-cutter']
    },
    {
      id: 'c1-telegram',
      title: 'Offshore Wire Telegram',
      category: 'Document',
      roomId: 'c1-gallery',
      critical: true,
      icon: '✉',
      summary: 'Crumpled note: "VALENCIA — $12M escrow ready. Midnight dock berth 7." Embossed with Regency Club seal.',
      labNote: 'Only one gala guest holds membership at the private Regency Club: real estate financier Julian Vance.',
      linksTo: ['julian']
    },
    {
      id: 'c1-glass',
      title: 'Cold Terrace Scotch Glass',
      category: 'Forensic',
      roomId: 'c1-gallery',
      critical: true,
      icon: '◈',
      summary: 'Condensation ring and fully melted ice prove Vance’s "alibi drink" sat untouched for 40+ minutes.',
      labNote: 'Room temp 19°C; ice completely melted prior to 9:35 PM. Contradicts Vance’s claim that he was drinking on the terrace during the theft.',
      linksTo: ['julian']
    },
    {
      id: 'c1-log',
      title: 'Muted Security Event Log',
      category: 'Digital',
      roomId: 'c1-security',
      critical: false,
      icon: '◉',
      summary: 'Console motion alerts were silenced at 9:40 PM. No east gate alarm ever actually triggered.',
      labNote: 'Proves the Security Guard lied to hide falling asleep on duty, creating the exact blind spot the thief exploited.',
      linksTo: ['marcus']
    },
    {
      id: 'c1-receipt',
      title: 'Wine Cellar Pawn Receipt',
      category: 'Document',
      roomId: 'c1-pantry',
      critical: false,
      icon: '▤',
      summary: 'Receipt showing Arthur Pendelton pawned 3 vintage bottles for £1,800 (red herring).',
      labNote: 'Cross-referenced date precedes the gala. Linked to hospital bills for Pendelton’s sister, not the missing diamond.',
      linksTo: ['arthur']
    },
    {
      id: 'c1-keycard',
      title: 'Wiped Spare Fuse Key',
      category: 'Physical',
      roomId: 'c1-pantry',
      critical: false,
      icon: '⚷',
      summary: 'Fuse-alcove key freshly polished with lemon cloth to erase ridge prints.',
      labNote: 'Matches smooth leather dress-glove residue rather than cotton butler gloves.',
      linksTo: ['julian', 'c1-cufflink']
    }
  ],
  suspects: [
    {
      id: 'arthur',
      name: 'Arthur Pendelton',
      role: 'The Butler',
      age: 61,
      personality: 'Composed, deeply loyal, protective of his dignity.',
      relationship: 'Served the Sterling family for 22 years.',
      motive: 'Quietly burdened by steep hospital bills for his ailing sister.',
      alibi: 'Claims he served champagne in the east drawing room until 9:55 PM and never opened the fuse box.',
      isCulprit: false,
      avatarStyle: { skin: '#d8b498', hair: '#c9cdd4', suit: '#1b1f29', accent: '#c9a24b', glasses: true, gender: 'm', mustache: true },
      secretNote: 'He pawned vintage cellar wine to cover medical expenses — deeply ashamed, yet completely innocent of the diamond theft.',
      questions: [
        {
          id: 'q-a1',
          label: 'Where were you at 9:48 PM?',
          text: 'When the lights died, I stood by the east drawing room archway holding a silver tray of Krug champagne. Dozens of guests saw me steady the flutes.',
          tone: 'calm'
        },
        {
          id: 'q-a2',
          label: 'Who knows where the breaker box is?',
          text: 'Staff, of course — and strangely, Mr. Vance asked about the mansion’s "historic wiring" before dinner while glancing toward my pantry.',
          tone: 'helpful',
          unlocksHint: true
        },
        {
          id: 'q-a3',
          label: 'Have you been short on money?',
          requiresClue: 'c1-receipt',
          text: 'Please... do not tell Lord Sterling. My sister needed specialist care, so I sold three old bottles. I swear on my life I never went near the diamond!',
          tone: 'stressed'
        }
      ],
      presentReactions: {
        'c1-receipt': {
          contradiction: true,
          stressDelta: 45,
          reply: 'Arthur lowers his gaze, trembling slightly. "You found the pawn ticket... Yes, I lied about touching the wine cellar ledger. I needed money for Clara’s clinic — NOT for the Star of Valencia! Ask Marcus about the security desk, and check whose cufflinks are missing!"',
          secretUnlocked: true
        },
        default: {
          contradiction: false,
          stressDelta: 5,
          reply: 'Arthur adjusts his collar neatly. "I recognize that from the estate, Detective, yet it has nothing to do with my champagne service."'
        }
      }
    },
    {
      id: 'julian',
      name: 'Julian Vance',
      role: 'The Businessman',
      age: 44,
      personality: 'Charming, slick, arrogant under pressure.',
      relationship: 'Business rival and debt-ridden investor in Sterling’s holdings.',
      motive: 'Facing imminent bankruptcy; arranged a $12M offshore buyer for the diamond.',
      alibi: 'Insists he stayed alone on the balcony terrace from 9:40 to 10:05 PM drinking scotch and smoking.',
      isCulprit: true,
      avatarStyle: { skin: '#e2c0a4', hair: '#2c221b', suit: '#141f35', accent: '#e0b85a', glasses: false, gender: 'm', beard: true },
      secretNote: 'He pulled the Pantry breaker switch himself, losing his engraved cufflink, then sliced the rear display pane with a hidden cutter ring.',
      questions: [
        {
          id: 'q-j1',
          label: 'Confirm your alibi during the blackout.',
          text: 'I stepped onto the cold terrace at 9:40 with a fresh scotch on the rocks. Frankly, the gala bored me. I didn’t leave the balcony until the lights popped back on.',
          tone: 'confident'
        },
        {
          id: 'q-j2',
          label: 'Why ask about the mansion wiring earlier?',
          text: 'Small talk, Detective. Old estates fascinate architects and investors alike. Surely you aren’t building a case on curiosity?',
          tone: 'defensive'
        },
        {
          id: 'q-j3',
          label: 'Notice your left sleeve is missing a cufflink.',
          requiresClue: 'c1-cufflink',
          text: 'His smile falters for half a second. "Must have slipped loose on the balcony ironwork. Hardly a felony to lose jewelry at a party."',
          tone: 'nervous'
        },
        {
          id: 'q-j4',
          label: 'Do you bank at the Regency Club?',
          requiresClue: 'c1-telegram',
          text: '"Every financier in London dines there. Don’t embarrass yourself waving crumpled paper from a potted fern."',
          tone: 'angry'
        }
      ],
      presentReactions: {
        'c1-cufflink': {
          contradiction: true,
          stressDelta: 55,
          reply: 'Julian’s composure cracks instantly. "Wait — that was beneath the... I mean, anyone could have picked up a cufflink on the terrace and dropped it in the pantry!"',
          secretUnlocked: true
        },
        'c1-glass': {
          contradiction: true,
          stressDelta: 40,
          reply: 'He glances sideways, jaw tightening. "So the ice melted quickly? It was a warm glass to begin with... stop badgering me about drinks!"',
          secretUnlocked: false
        },
        'c1-telegram': {
          contradiction: true,
          stressDelta: 50,
          reply: '"That wire is private business — wait, who pulled that from the urn?" His fingers twitch over his rose-gold watch.',
          secretUnlocked: true
        },
        'c1-cutter': {
          contradiction: true,
          stressDelta: 50,
          reply: 'He instinctively pulls his rose-gold chronograph beneath his sleeve. "A thousand wealthy men wear Swiss gold, Detective. You can’t prove it scratched that glass!"',
          secretUnlocked: true
        },
        default: {
          contradiction: false,
          stressDelta: 8,
          reply: 'Julian chuckles thinly. "That proves precisely nothing against me. Find real evidence or let me return to my attorney."'
        }
      }
    },
    {
      id: 'clara',
      name: 'Clara Hayes',
      role: 'The Maid',
      age: 29,
      personality: 'Observant, soft-spoken, honest.',
      relationship: 'Head housekeeper managing the upper and gallery corridors.',
      motive: 'None — fiercely grateful to Lord Sterling for employing her.',
      alibi: 'Locked the east linen closet at 9:45 PM; saw a tall man in evening wear slip into the Pantry.',
      isCulprit: false,
      avatarStyle: { skin: '#ecd0ba', hair: '#4a3122', suit: '#262b36', accent: '#d8dee9', glasses: false, gender: 'f', bun: true },
      secretNote: 'Key truth witness: confirms the silhouette near the breaker box wore a dark dinner jacket with a bright gold glint on the left wrist.',
      questions: [
        {
          id: 'q-c1',
          label: 'Did you notice anyone near the Pantry?',
          text: 'Yes! Just before the lights went out — maybe 9:46 — a tall gentleman in a navy dinner jacket hurried past the linen door. His gold watch flashed under the sconce.',
          tone: 'helpful'
        },
        {
          id: 'q-c2',
          label: 'Was the spare fuse key in its usual place?',
          text: 'It looked far too shiny when I walked past at 10:00 PM. It usually gathers tarnish because nobody opens that box unless a bulb blows.',
          tone: 'calm'
        },
        {
          id: 'q-c3',
          label: 'Do you think Arthur took the diamond?',
          text: 'Never. Arthur barely sleeps worrying about his sister, yes, yet he would never betray Lord Sterling.',
          tone: 'loyal'
        }
      ],
      presentReactions: {
        'c1-keycard': {
          contradiction: false,
          stressDelta: 5,
          reply: '"Yes, that’s the exact brass key! I never polish it myself — someone wiped it down in a hurry."'
        },
        default: {
          contradiction: false,
          stressDelta: 4,
          reply: 'Clara leans closer carefully. "I recognize where that belongs, sir, though I didn’t see who touched it."'
        }
      }
    },
    {
      id: 'marcus',
      name: 'Marcus Cole',
      role: 'The Security Guard',
      age: 38,
      personality: 'Blunt, defensive, careless but not malicious.',
      relationship: 'Contracted night watchman hired for the gala.',
      motive: 'No theft tie; terrified of losing his license for sleeping on duty.',
      alibi: 'Claims he left the Security Office at 9:45 PM to check a tripped east garden gate alarm.',
      isCulprit: false,
      avatarStyle: { skin: '#b58463', hair: '#1d1b1a', suit: '#1b2838', accent: '#7da0c4', glasses: false, gender: 'm' },
      secretNote: 'He muted the motion chimes to take a quick nap and fabricated the gate alarm story out of shame.',
      questions: [
        {
          id: 'q-m1',
          label: 'Why weren’t you watching the gallery feed?',
          text: 'I told you — the east garden gate alarm chirped at 9:45. I ran outside to inspect the latch and came back right after the blackout.',
          tone: 'defensive'
        },
        {
          id: 'q-m2',
          label: 'Is your raincoat dry right now?',
          text: 'Uh... well, the rain eased up for a minute? Don’t lecture me on weather, Detective.',
          tone: 'nervous'
        },
        {
          id: 'q-m3',
          label: 'Did anyone check the cameras before 9:40?',
          requiresClue: 'c1-log',
          text: 'Fine! I didn’t run to the gate. I silenced the chime so I could close my eyes for ten minutes. Worst mistake of my career — that thief got lucky.',
          tone: 'stressed'
        }
      ],
      presentReactions: {
        'c1-log': {
          contradiction: true,
          stressDelta: 60,
          reply: 'Marcus sighs heavily and drops his shoulders. "Alright, alright — I lied! No gate alarm ever tripped. I muted the chime at 9:40 to grab a coffee and dozed off. I’m incompetent, Detective, NOT a diamond thief!"',
          secretUnlocked: true
        },
        default: {
          contradiction: false,
          stressDelta: 8,
          reply: '"Look, I didn’t see that on my monitor. Check the rich guests before you pin this on a guard."'
        }
      }
    }
  ],
  boardLinks: [
    {
      id: 'link-c1-1',
      a: 'julian',
      b: 'c1-cufflink',
      note: 'Engraved "J.V." cufflink snagged directly beneath the Pantry breaker latch — tying Julian Vance to the blackout sabotage.'
    },
    {
      id: 'link-c1-2',
      a: 'julian',
      b: 'c1-glass',
      note: 'The untouched cold terrace glass shatters Julian’s entire alibi during the 9:48 PM theft window.'
    },
    {
      id: 'link-c1-3',
      a: 'julian',
      b: 'c1-telegram',
      note: 'Regency Club offshore escrow wire reveals a $12M buyer waiting at midnight dock berth 7.'
    },
    {
      id: 'link-c1-4',
      a: 'julian',
      b: 'c1-cutter',
      note: '18k rose-gold lacquer on the sliced glass pane matches Julian’s Swiss chronograph.'
    },
    {
      id: 'link-c1-5',
      a: 'marcus',
      b: 'c1-log',
      note: 'Security log proves Marcus silenced the alerts at 9:40 PM to hide sleeping on duty.'
    }
  ],
  accusationOptions: {
    motives: [
      { id: 'm-debt', label: 'Bankruptcy & offshore debt — planning to fence the diamond for $12M.' },
      { id: 'm-hospital', label: 'Desperate to pay steep family hospital bills.' },
      { id: 'm-revenge', label: 'Personal grudge against Lord Sterling over an inheritance dispute.' },
      { id: 'm-job', label: 'Revenge after being threatened with termination from estate security.' }
    ],
    methods: [
      { id: 'h-blackout', label: 'Pulled the Pantry breaker box to cut the lights, then sliced the rear glass pane with a cutter ring.' },
      { id: 'h-key', label: 'Used a forged master brass key to unlock the front case during the champagne toast.' },
      { id: 'h-loop', label: 'Hacked the CCTV server to loop old footage while walking out through the east gate.' },
      { id: 'h-switch', label: 'Replaced the diamond with a glass replica earlier in the afternoon before guests arrived.' }
    ]
  },
  solution: {
    culpritId: 'julian',
    motiveId: 'm-debt',
    methodId: 'h-blackout',
    explanation: [
      'Facing ruinous debts, businessman Julian Vance arranged an offshore $12M escrow sale through the Regency Club before arriving at the gala.',
      'After casually leaving a scotch glass on the terrace to stage an alibi, he slipped into the Butler’s Pantry at 9:48 PM using the spare utility key, pulled the gallery breaker switch (tearing off his "J.V." cufflink in the dark), and took advantage of security guard Marcus Cole’s muted alert panel.',
      'During the four-minute blackout, Julian sliced the rear glass pane with a concealed diamond cutter ring — leaving trace rose-gold watch lacquer behind — pocketed the Star of Valencia, and returned before power flickered back on.'
    ]
  },
  hints: [
    'Start in the Grand Gallery: examine the Display Pedestal, the Marble Planter, and the Terrace Glass — each tests a different part of Julian Vance’s story.',
    'The Butler’s Pantry holds a critical physical clue directly beneath the main breaker latch. Try zooming in and running UV analysis.',
    'Don’t let the wine pawn receipt distract you. Present it to Arthur Pendelton to learn why he actually lied.',
    'Present the "J.V." cufflink or the cold terrace glass directly to Julian Vance during interrogation to expose his contradictions.'
  ]
};
