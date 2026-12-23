export const case3 = {
  id: 'case-3',
  number: '03',
  title: 'The Vanished Scientist',
  subtitle: 'A sealed quantum lab, a staged cryo-spill, and one hidden override.',
  location: 'Aegis Sub-Level Lab',
  date: 'December 8, 1998 — 06:00 AM',
  difficulty: 3,
  difficultyLabel: 'Hard',
  estimatedTime: '15–20 min',
  accentColor: '#4fa3d4',
  bgImage: './assets/case3_bg.jpg',
  briefing: [
    'Chief Quantum Biologist Dr. Elena Rostova vanished from the sealed Bio-Vault Lab at 2:14 AM without signing out of the complex.',
    'A shattered cryo-sample flask sparkles beside the airlock, and an aborted wipe command blinks on her console.',
    'Corporate leadership insists she defected with Project Helix. You suspect something far colder — and time may still remain to find her alive.'
  ],
  victim: {
    name: 'Dr. Elena Rostova',
    role: 'Chief Quantum Biologist',
    note: 'Lead architect of Project Helix. Missing since 02:14 AM.'
  },
  objective: 'Uncover who orchestrated Dr. Rostova’s disappearance, identify their motive and method, and pinpoint where she is hidden.',
  rooms: [
    {
      id: 'c3-lab',
      name: 'Main Lab Floor',
      shortName: 'Lab Floor',
      atmosphere: 'Blue holographic light cuts across brushed steel workbenches and an abandoned lab coat.',
      tint: 'rgba(12, 24, 42, 0.34)',
      image: './assets/case3_bg.jpg',
      hotspots: [
        {
          id: 'hs-c3-flask',
          label: 'Shattered Flask',
          icon: '◆',
          x: 46,
          y: 66,
          type: 'forensic',
          title: 'Broken Cryo-Sample Flask',
          summary: 'Appears to be a panicked spill of live Project Helix serum.',
          detail: 'Forensic strip testing reveals the liquid is completely inert sterile saline — zero DNA sequence, zero bio-luminance. The spill was staged!',
          uvHint: 'No cold-shock frost on the floor tiles — smashed intentionally with a blunt wrench.',
          clueId: 'c3-flask'
        },
        {
          id: 'hs-c3-clipboard',
          label: 'Coolant Clipboard',
          icon: '✉',
          x: 72,
          y: 52,
          type: 'document',
          title: 'Hidden UV Scratch Note',
          summary: 'An ordinary maintenance sheet clipped over the steel workbench.',
          detail: 'Flipping the sheet reveals hurried fingernail marks and invisible marker strokes pressed beneath the header.',
          uvHint: 'UV LIGHT REVEALS: "B-4 SERV BAY — LOCKED IN! H.L. TOOK MASTER DRIVE!"',
          clueId: 'c3-note'
        },
        {
          id: 'hs-c3-email',
          label: 'Dorm Terminal',
          icon: '▤',
          x: 22,
          y: 48,
          type: 'document',
          title: 'Dr. Chen’s Safety Draft',
          summary: 'An encrypted memo saved inside the secondary terminal outbox.',
          detail: 'Marcus Chen drafted an anonymous warning to regulatory investors about Helix side-effects — embarrassed, yet not kidnapping his own partner.',
          uvHint: 'Timestamped 10:42 PM, hours before Rostova vanished.',
          clueId: 'c3-email'
        },
        {
          id: 'hs-c3-coat',
          label: 'Abandoned Coat',
          icon: '◎',
          x: 34,
          y: 38,
          type: 'observation',
          title: 'Elena’s Lab Coat',
          summary: 'Her glasses and keycard sit neatly inside the pocket.',
          detail: 'No defecting scientist leaves behind prescription lenses and their facility clearance badge.',
          uvHint: 'Scuff marks on the shoulder hint at being guided rapidly toward the freight airlock.',
          clueId: null
        }
      ]
    },
    {
      id: 'c3-airlock',
      name: 'Cryo-Vault & Airlock',
      shortName: 'Airlock',
      atmosphere: 'Heavy blast doors, grated flooring, and flashing amber containment vents.',
      tint: 'rgba(10, 32, 46, 0.56)',
      image: './assets/case3_bg.jpg',
      hotspots: [
        {
          id: 'hs-c3-injector',
          label: 'Floor Grate',
          icon: '◆',
          x: 52,
          y: 72,
          type: 'physical',
          title: 'Anesthetic Injector Cap',
          summary: 'Rolled beneath the metal drainage grate right beside the freight lift.',
          detail: 'An orange sterile needle cap stamped "AEGIS-SEC-09" — fast-acting tranquilizer stock controlled strictly by Systems Security.',
          uvHint: 'Residue of propofol sedative clings inside the inner seal.',
          clueId: 'c3-sedative'
        },
        {
          id: 'hs-c3-backup',
          label: 'Magnetic Tape Box',
          icon: '◉',
          x: 24,
          y: 54,
          type: 'digital',
          title: 'Unmasked Freight Elevator Log',
          summary: 'Backup optical tape untouched by the main server wipe.',
          detail: 'Contrary to Hannah Lindqvist’s claim that the freight elevator stayed powered down, raw log #001 shows DIRECTOR OVERRIDE engaged at 2:11 AM straight to Sub-Bay B-4!',
          uvHint: 'Overridden badge serial belongs exclusively to H. Lindqvist.',
          clueId: 'c3-badge'
        },
        {
          id: 'hs-c3-vent',
          label: 'Nitrogen Valve',
          icon: '◎',
          x: 76,
          y: 44,
          type: 'observation',
          title: 'Manual Vent Alarm Trigger',
          summary: 'Triggered remotely for 90 seconds at 2:08 AM to clear the hallway.',
          detail: 'Standard protocol forces technicians away from the airlock during amber nitrogen purge — leaving the path completely empty.',
          uvHint: 'Clean mechanical surface.',
          clueId: null
        },
        {
          id: 'hs-c3-seal',
          label: 'Freight Door Seam',
          icon: '⬡',
          x: 62,
          y: 34,
          type: 'observation',
          title: 'Fresh Rubber Tire Track',
          summary: 'Rolling cart tracks pointing into the decommissioned Sub-Bay B-4 shaft.',
          detail: 'Matches the heavy weight of a shielded equipment dolly used to transport a sedated person unseen.',
          uvHint: 'Recent dust displacement.',
          clueId: null
        }
      ]
    },
    {
      id: 'c3-server',
      name: 'Server & Observation',
      shortName: 'Servers',
      atmosphere: 'Warm golden console lamps glow behind tinted glass overlooking the laboratory.',
      tint: 'rgba(20, 22, 38, 0.56)',
      image: './assets/case3_bg.jpg',
      hotspots: [
        {
          id: 'hs-c3-drive',
          label: 'Director Console',
          icon: '◉',
          x: 44,
          y: 48,
          type: 'digital',
          title: 'Queued Satellite Upload',
          summary: 'An encrypted packet paused at 82% behind a decoy screensaver.',
          detail: 'Filename: "Helix_Complete_Master.enc" — recipient routed to a rival biotech syndicate drop at 04:00 AM via Hannah’s admin token.',
          uvHint: 'Metadata confirms the master key was transferred from Elena’s badge moments before the nitrogen alarm.',
          clueId: 'c3-drive'
        },
        {
          id: 'hs-c3-memo',
          label: 'Board Briefing Folder',
          icon: '▤',
          x: 74,
          y: 62,
          type: 'document',
          title: 'Corporate Patent Memo',
          summary: 'Legal demand from Iris Sterling urging Elena to transfer IP rights.',
          detail: 'Harsh corporate politics, yet dated two weeks ago — Iris wants patent control publicly, not illegal syndicate leaks.',
          uvHint: 'No link to freight logs or sedatives.',
          clueId: 'c3-memo'
        },
        {
          id: 'hs-c3-logbook',
          label: 'Override Rack',
          icon: '⚷',
          x: 24,
          y: 62,
          type: 'observation',
          title: 'Amber Override LED',
          summary: 'Still warm to the touch — confirms manual console routing overnight.',
          detail: 'Technician Viktor Novak noticed this exact lamp blinking at 2:05 AM from the coolant manifold.',
          uvHint: 'No tampering wires.',
          clueId: null
        },
        {
          id: 'hs-c3-glass',
          label: 'Observation Window',
          icon: '◎',
          x: 56,
          y: 28,
          type: 'observation',
          title: 'Sightline to Main Lab',
          summary: 'Unobstructed view straight down to Elena’s desk.',
          detail: 'Anyone sitting at the Director Console had exact timing to trigger the alarm when Elena stepped toward the airlock.',
          uvHint: 'Smudge from a sleeve on the pane.',
          clueId: null
        }
      ]
    }
  ],
  clues: [
    {
      id: 'c3-badge',
      title: 'Backup Freight Lift Log',
      category: 'Digital',
      roomId: 'c3-airlock',
      critical: true,
      icon: '◉',
      summary: 'Director Override #001 (H. Lindqvist) moved the freight elevator to Sub-Bay B-4 at 2:11 AM.',
      labNote: 'Directly refutes Hannah’s statement that the freight shaft was powered down all night.',
      linksTo: ['hannah', 'c3-note']
    },
    {
      id: 'c3-drive',
      title: 'Syndicate Satellite Upload',
      category: 'Digital',
      roomId: 'c3-server',
      critical: true,
      icon: '◉',
      summary: '"Helix_Complete_Master.enc" queued from Hannah’s admin terminal for a rival buyer drop.',
      labNote: 'Establishes undeniable espionage motive — Hannah needed Elena silenced while the transfer finalized.',
      linksTo: ['hannah']
    },
    {
      id: 'c3-note',
      title: 'UV Note: "B-4 SERV BAY — H.L."',
      category: 'Document',
      roomId: 'c3-lab',
      critical: true,
      icon: '✉',
      summary: 'Invisible marker warning scratched beneath the coolant clipboard by Dr. Rostova.',
      labNote: 'Proves Elena is alive inside the decommissioned service bay and confirms her captor’s initials.',
      linksTo: ['hannah', 'c3-badge']
    },
    {
      id: 'c3-sedative',
      title: 'Security Anesthetic Cap',
      category: 'Physical',
      roomId: 'c3-airlock',
      critical: true,
      icon: '◆',
      summary: 'Sterile propofol needle cap stamped AEGIS-SEC-09 found under the freight airlock grate.',
      labNote: 'Medical sedatives under security batch control prove abduction rather than voluntary defection.',
      linksTo: ['hannah']
    },
    {
      id: 'c3-flask',
      title: 'Inert Saline Cryo-Flask',
      category: 'Forensic',
      roomId: 'c3-lab',
      critical: false,
      icon: '◆',
      summary: 'Shattered decoy flask holds sterile saline instead of active Helix serum.',
      labNote: 'Proves the entire "panicked defection" spill was deliberately staged.',
      linksTo: ['hannah']
    },
    {
      id: 'c3-memo',
      title: 'Board Patent Demand Memo',
      category: 'Document',
      roomId: 'c3-server',
      critical: false,
      icon: '▤',
      summary: 'Aggressive legal memo from corporate liaison Iris Sterling (red herring).',
      labNote: 'Corporate pressure only — Iris gains nothing from handing Helix to a rival syndicate.',
      linksTo: ['iris']
    },
    {
      id: 'c3-email',
      title: 'Dr. Chen’s Safety Email',
      category: 'Document',
      roomId: 'c3-lab',
      critical: false,
      icon: '▤',
      summary: 'Anonymous whistle-blower draft questioning lab safety (red herring).',
      labNote: 'Sent hours before the incident from upstairs; clears Marcus Chen of the abduction.',
      linksTo: ['chen']
    }
  ],
  suspects: [
    {
      id: 'chen',
      name: 'Dr. Marcus Chen',
      role: 'Senior Lab Partner',
      age: 39,
      personality: 'Ethical, stressed, deeply devoted to safe science.',
      relationship: 'Co-inventor of Project Helix alongside Elena.',
      motive: 'Concerned over rushed clinical safety deadlines.',
      alibi: 'Logged off at 11:00 PM in the upper dormitory.',
      isCulprit: false,
      avatarStyle: { skin: '#e6c3a1', hair: '#1d1d22', suit: '#232e3d', accent: '#62b39c', glasses: true, gender: 'm' },
      secretNote: 'Quietly warned board regulators about safety flaws — genuinely wants Elena found safely.',
      questions: [
        { id: 'q-ch1', label: 'Did Elena threaten to leave Aegis?', text: 'Never. She threatened to blow the whistle on an internal data leak — right after she audited Hannah’s server permissions.', tone: 'helpful' },
        { id: 'q-ch2', label: 'Explain your anonymous safety email.', requiresClue: 'c3-email', text: 'I pushed back against rushing human trials! Look at the timestamp — I went straight upstairs to sleep afterward.', tone: 'stressed' }
      ],
      presentReactions: {
        'c3-email': { contradiction: true, stressDelta: 35, reply: '"Yes, I hid that draft — I feared losing my fellowship! Yet Elena was my partner. Check who really controls the freight lift logs!"', secretUnlocked: true },
        default: { contradiction: false, stressDelta: 4, reply: '"I don’t have override clearance for that sector, Detective."' }
      }
    },
    {
      id: 'hannah',
      name: 'Hannah Lindqvist',
      role: 'Systems Director',
      age: 42,
      personality: 'Crisp, calculating, unnervingly composed.',
      relationship: 'Controls AI security, access badges, and containment logs.',
      motive: 'Caught illegally selling encrypted Project Helix genomes to a rival syndicate.',
      alibi: 'Swears the freight elevator remained powered down all night and no badge opened the airlock past 1:30 AM.',
      isCulprit: true,
      avatarStyle: { skin: '#edd2be', hair: '#b8a27a', suit: '#131d2d', accent: '#4fa3d4', glasses: false, gender: 'f', bun: true },
      secretNote: 'Triggered a fake nitrogen vent alarm to clear the hall, sedated Elena, hid her alive inside Sub-Bay B-4, and staged the saline flask.',
      questions: [
        { id: 'q-h1', label: 'Were any airlock badges logged after 1:30 AM?', text: 'Zero. The freight elevator was offline for relay maintenance all night. Rostova clearly slipped out on her own.', tone: 'confident' },
        { id: 'q-h2', label: 'Explain the queued satellite packet.', requiresClue: 'c3-drive', text: 'Her jaw tightens. "That’s an automated off-site disaster backup. You’re misreading encryption headers."', tone: 'angry' },
        { id: 'q-h3', label: 'Who signed for the AEGIS-SEC-09 sedative batch?', requiresClue: 'c3-sedative', text: '"Standard emergency kits sit in multiple lockers. Don’t point fingers at the director keeping this building secure."', tone: 'nervous' }
      ],
      presentReactions: {
        'c3-badge': { contradiction: true, stressDelta: 55, reply: 'Hannah’s gaze freezes. "Where did you pull that optical tape? That backup cluster was supposed to purge at 03:00!"', secretUnlocked: true },
        'c3-drive': { contradiction: true, stressDelta: 50, reply: '"That buyer route wasn’t — I mean, corporate espionage? You have no authority to inspect director traffic!"', secretUnlocked: true },
        'c3-note': { contradiction: true, stressDelta: 60, reply: '"B-4? Impossible... the bay door seal was locked solid! She couldn’t have reached the clipboard!"', secretUnlocked: true },
        'c3-sedative': { contradiction: true, stressDelta: 40, reply: '"A dropped plastic cap proves nothing — wait, check my locker warrant first!"', secretUnlocked: false },
        default: { contradiction: false, stressDelta: 6, reply: '"Irrelevant noise, Detective. My logs remain clean."' }
      }
    },
    {
      id: 'viktor',
      name: 'Viktor Novak',
      role: 'Lead Technician',
      age: 48,
      personality: 'Practical, straightforward, fiercely observant.',
      relationship: 'Maintains cryo-valves and physical lab conduits.',
      motive: 'None.',
      alibi: 'Recalibrating the coolant manifold until 2:00 AM; saw the amber override lamp blink.',
      isCulprit: false,
      avatarStyle: { skin: '#d8b498', hair: '#453e38', suit: '#263038', accent: '#c98842', glasses: false, gender: 'm', mustache: true },
      secretNote: 'Witnessed the Director Console amber override light blink right before the nitrogen purge siren cleared the hall.',
      questions: [
        { id: 'q-v1', label: 'Did anything strange happen near 2:00 AM?', text: 'The amber override lamp on Hannah’s deck blinked on at 2:05 — then the nitrogen vent purge shoved me out the corridor. Total overkill for a dry valve.', tone: 'helpful' },
        { id: 'q-v2', label: 'Is Sub-Bay B-4 still accessible?', text: 'By freight lift only. It’s got thick steel walls and independent air — someone could stay trapped down there for days.', tone: 'calm' }
      ],
      presentReactions: {
        'c3-note': { contradiction: false, stressDelta: 5, reply: '"Sub-Bay B-4! Grab the rescue key right now — she’s alive down the shaft!"' },
        default: { contradiction: false, stressDelta: 4, reply: '"I just twist wrenches, Detective. Talk to whoever owns the override key."' }
      }
    },
    {
      id: 'iris',
      name: 'Iris Sterling',
      role: 'Corporate Liaison',
      age: 37,
      personality: 'Polished, ambitious, impatient with delays.',
      relationship: 'Executive representative overseeing Aegis patents.',
      motive: 'Pressuring Elena to hand over patent ownership publicly.',
      alibi: 'Arrived on-site only at 6:00 AM after the automated missing-person alert.',
      isCulprit: false,
      avatarStyle: { skin: '#c48f6e', hair: '#1d1614', suit: '#2a1f32', accent: '#d4a84f', glasses: false, gender: 'f' },
      secretNote: 'Ruthless boardroom negotiator, yet completely innocent of Hannah’s syndicate theft.',
      questions: [
        { id: 'q-i1', label: 'Why demand Elena’s patents?', text: 'Investors pay billions for legal ownership — not vanishing scientists. If Helix leaked to a rival, my career evaporates.', tone: 'calm' }
      ],
      presentReactions: {
        'c3-memo': { contradiction: false, stressDelta: 15, reply: '"Sharp tone, yes, completely legal! I want patents inside Aegis — never auctioned through some rogue satellite upload."' },
        default: { contradiction: false, stressDelta: 5, reply: '"I wasn’t even inside the complex before dawn."' }
      }
    }
  ],
  boardLinks: [
    { id: 'link-c3-1', a: 'hannah', b: 'c3-badge', note: 'Optical backup proves Director Override #001 moved the freight lift to Sub-Bay B-4 at 2:11 AM.' },
    { id: 'link-c3-2', a: 'hannah', b: 'c3-drive', note: 'Encrypted Helix upload reveals Hannah’s rival-syndicate sale motive.' },
    { id: 'link-c3-3', a: 'hannah', b: 'c3-note', note: 'Elena’s hidden UV warning names "H.L." and pinpoints Sub-Bay B-4.' },
    { id: 'link-c3-4', a: 'hannah', b: 'c3-sedative', note: 'Security-controlled propofol needle cap exposes the forced sedation.' }
  ],
  accusationOptions: {
    motives: [
      { id: 'm-syndicate', label: 'Preventing Elena from exposing an illegal sale of Project Helix genomes to a rival syndicate.' },
      { id: 'm-safety', label: 'Halting human trials over hidden laboratory safety defects.' },
      { id: 'm-patent', label: 'Forcing corporate ownership of the patent into Aegis board hands.' },
      { id: 'm-salary', label: 'Retaliation after a rejected maintenance budget.' }
    ],
    methods: [
      { id: 'h-airlock', label: 'Triggered a nitrogen alarm, sedated Elena, hid her in Sub-Bay B-4 via freight lift override, and staged the saline flask.' },
      { id: 'h-smuggle', label: 'Paid Dr. Rostova to stage her own defection out the rooftop helipad.' },
      { id: 'h-cryo', label: 'Accidentally shattered live Helix virus and scrubbed the entire floor.' },
      { id: 'h-tunnel', label: 'Disabled the perimeter fence and drove a van through the main garage.' }
    ]
  },
  solution: {
    culpritId: 'hannah',
    motiveId: 'm-syndicate',
    methodId: 'h-airlock',
    explanation: [
      'When Dr. Elena Rostova began auditing unusual server traffic, she uncovered Systems Director Hannah Lindqvist illegally packaging Project Helix for a rival biotech syndicate.',
      'Hannah cleared the corridor at 2:08 AM with a fake nitrogen purge alarm, sedated Rostova using security-controlled propofol, used Director Override #001 on the freight elevator to conceal her alive inside Sub-Bay B-4, and smashed a harmless saline flask to fake a frantic defection.',
      'Thanks to the hidden UV warning beneath the clipboard and the unmasked optical backup tape, security teams breach Sub-Bay B-4 and rescue Dr. Rostova alive!'
    ]
  },
  hints: [
    'Use the UV LIGHT tool inside the Main Lab Floor — something vital is written invisibly on the Coolant Clipboard.',
    'Test the shattered cryo-flask carefully. Is it really live Helix serum?',
    'The optical backup tape in the Airlock overrides Hannah’s claim that the freight lift was powered down.',
    'Present the Backup Freight Log, Satellite Upload, or UV Note straight to Hannah Lindqvist.'
  ]
};
