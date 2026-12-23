export const case4 = {
  id: 'case-4',
  number: '04',
  title: 'The Bank Heist',
  subtitle: 'Eighteen million vanished from Vault 4 without breaking a single seal.',
  location: 'Meridian Reserve Bank',
  date: 'January 19, 1999 — 07:05 AM',
  difficulty: 3,
  difficultyLabel: 'Hard',
  estimatedTime: '15–20 min',
  accentColor: '#e0a94c',
  bgImage: './assets/case4_bg.jpg',
  briefing: [
    'Between 1:00 AM and 2:00 AM, $18 million in uncut bearer bonds and reserve bullion vanished from Vault 4 of Meridian Reserve Bank.',
    'The steel vault door shows zero blast marks, no glass cracked, and the silent alarm never blinked red at police dispatch.',
    'Whoever pulled off this ghost heist knew every blind spot, every wire, and every key inside the building.'
  ],
  victim: {
    name: 'Meridian Reserve Bank',
    role: 'Central Private Depository',
    note: 'Insured vaults breached during an unlogged 9-minute window.'
  },
  objective: 'Expose the insider mastermind behind the Vault 4 heist, prove their escape motive, and reconstruct the bypass method.',
  rooms: [
    {
      id: 'c4-vault',
      name: 'Grand Vault Interior',
      shortName: 'Vault 4',
      atmosphere: 'Circular brushed-steel vault gears gleam beneath a lone golden overhead spotlight.',
      tint: 'rgba(18, 22, 30, 0.34)',
      image: './assets/case4_bg.jpg',
      hotspots: [
        {
          id: 'hs-c4-chute',
          label: 'Waste Canister Dock',
          icon: '◎',
          x: 68,
          y: 66,
          type: 'observation',
          title: 'Armored-Waste Service Chute',
          summary: 'Fresh scrape marks streak the steel chute lining.',
          detail: 'Heavy canvas bond bags fit cleanly inside the armored-waste bin scheduled for 5:30 AM pickup — zero vault exit alarm needed.',
          uvHint: 'Rubber skid marks indicate heavy bullion weight loaded past 1:00 AM.',
          clueId: null
        },
        {
          id: 'hs-c4-gear',
          label: 'Vault Lock Collar',
          icon: '⚷',
          x: 42,
          y: 44,
          type: 'observation',
          title: 'Intact Pneumatic Lock Gears',
          summary: 'Zero drill dust, zero thermal torch scorch.',
          detail: 'The vault opened cleanly with a genuine mechanical pass-pin impression and an authorized timed unlock cycle.',
          uvHint: 'Trace paraffin grease sits inside tooth #3.',
          clueId: null
        },
        {
          id: 'hs-c4-locker',
          label: 'Security Boot Locker',
          icon: '✉',
          x: 82,
          y: 46,
          type: 'document',
          title: 'Forged Passport Claim Slip',
          summary: 'Tucked under a folded tactical boot insole inside locker #07.',
          detail: 'A courier locker stub for a forged passport under the alias "D. Richter," plus a $40,000 offshore cash wire deposit dated yesterday.',
          uvHint: 'Locker #07 belongs strictly to Night Security Lead Damian Frost.',
          clueId: 'c4-passport'
        },
        {
          id: 'hs-c4-deposit',
          label: 'Deposit Wall',
          icon: '◈',
          x: 22,
          y: 56,
          type: 'observation',
          title: 'Untouched Client Boxes',
          summary: 'Individual safety boxes were ignored completely.',
          detail: 'The thief targeted strictly bearer bonds and bullion — a disciplined insider who knew exact shelf inventory.',
          uvHint: 'Only clean vault dust.',
          clueId: null
        }
      ]
    },
    {
      id: 'c4-lobby',
      name: 'Teller & Lobby Hall',
      shortName: 'Lobby',
      atmosphere: 'Obsidian marble floors reflect silent mahogany teller desks and golden banker lamps.',
      tint: 'rgba(26, 20, 14, 0.56)',
      image: './assets/case4_bg.jpg',
      hotspots: [
        {
          id: 'hs-c4-putty',
          label: 'Teller Key Drawer',
          icon: '◆',
          x: 34,
          y: 58,
          type: 'physical',
          title: 'Silicone Molding Putty Residue',
          summary: 'Waxy gray flecks cling inside the velvet slot of the manager’s spare tray.',
          detail: 'Someone briefly pressed Arthur Kowalski’s backup mechanical pass-pin into quick-set impression putty during Friday’s after-hours audit.',
          uvHint: 'Matches tactical nitrile glove stippling — NOT bare skin.',
          clueId: 'c4-putty'
        },
        {
          id: 'hs-c4-gamble',
          label: 'Manager Blotter',
          icon: '▤',
          x: 64,
          y: 62,
          type: 'document',
          title: 'Old Racetrack Marker',
          summary: 'A $6,000 betting IOU signed by Arthur Kowalski (red herring).',
          detail: 'Stamp across the reverse reads "SETTLED IN FULL — OCTOBER." An embarrassing old habit, NOT tonight’s $18M motive.',
          uvHint: 'Faded ink from three months back.',
          clueId: 'c4-gamble'
        },
        {
          id: 'hs-c4-reprimand',
          label: 'HR Inbox Tray',
          icon: '▤',
          x: 78,
          y: 44,
          type: 'document',
          title: 'Maya Morales HR Warning',
          summary: 'Sharp reprimand citing firmware documentation delays.',
          detail: 'Tense workplace friction, yet Vault Engineer Maya stayed logged into her home ISP across town all night.',
          uvHint: 'No connection to the alarm relay.',
          clueId: 'c4-reprimand'
        },
        {
          id: 'hs-c4-door',
          label: 'Main Revolving Door',
          icon: '◎',
          x: 20,
          y: 40,
          type: 'observation',
          title: 'Intact Magnetic Contact Strip',
          summary: 'Zero exterior entry or broken perimeter glass.',
          detail: 'Street-level sensors prove no outside crew breached the bank.',
          uvHint: 'Normal brass wear.',
          clueId: null
        }
      ]
    },
    {
      id: 'c4-control',
      name: 'Control & Blueprint Room',
      shortName: 'Control Room',
      atmosphere: 'Banks of blinking alarm relays above drafting tables strewn with conduit schematics.',
      tint: 'rgba(10, 26, 38, 0.56)',
      image: './assets/case4_bg.jpg',
      hotspots: [
        {
          id: 'hs-c4-bridge',
          label: 'Ventilation Housing',
          icon: '◆',
          x: 48,
          y: 38,
          type: 'physical',
          title: 'Fiber-Optic Alarm Bypass Chip',
          summary: 'Wedged secretly behind the relay cover beside the silent alarm panel.',
          detail: 'A custom miniature bridge chip engineered to spoof an "ALL CLEAR" heartbeat to police dispatch during the 9-minute vault cycle.',
          uvHint: 'UV reveals distinctive resin fibers from Damian Frost’s tactical utility gloves!',
          clueId: 'c4-bridge'
        },
        {
          id: 'hs-c4-blueprint',
          label: 'Drafting Table',
          icon: '▤',
          x: 26,
          y: 62,
          type: 'document',
          title: 'Annotated Conduit Blueprint',
          summary: 'A rolled vault schematic circled in greasy red wax pencil.',
          detail: 'Marks the exact 9-minute silent window, sensor loop jumper points, and outbound armored-waste chute — slanted heavily by a left-handed writer (Frost is left-handed!).',
          uvHint: 'Grease pencil matches the utility pen clipped inside the guard console.',
          clueId: 'c4-blueprint'
        },
        {
          id: 'hs-c4-ticket',
          label: 'Audit Terminal',
          icon: '◉',
          x: 72,
          y: 54,
          type: 'digital',
          title: 'Suppressed Alert Ticket Log',
          summary: 'Backup queue preserves a deleted anomaly notice from Chloe Bennett.',
          detail: 'At 12:52 AM, credential "DFROST-04" manually purged Chloe’s phantom routing ticket from inside this exact room — shattering Frost’s alibi!',
          uvHint: 'Terminal keystroke cadence confirms on-site console login.',
          clueId: 'c4-ticket'
        },
        {
          id: 'hs-c4-coffee',
          label: 'Console Mug',
          icon: '◎',
          x: 58,
          y: 72,
          type: 'observation',
          title: 'Half-Full Thermos Lid',
          summary: 'Still faintly warm at dawn.',
          detail: 'Someone spent hours fine-tuning the alarm bypass right inside the Control Room.',
          uvHint: 'Nothing chemical.',
          clueId: null
        }
      ]
    }
  ],
  clues: [
    {
      id: 'c4-bridge',
      title: 'Fiber-Optic Alarm Bypass Chip',
      category: 'Physical',
      roomId: 'c4-control',
      critical: true,
      icon: '◆',
      summary: 'Custom spoof chip tucked behind the silent-alarm relay, carrying Frost’s tactical glove resin.',
      labNote: 'Explains how Vault 4 opened smoothly without triggering police dispatch.',
      linksTo: ['damian', 'c4-ticket']
    },
    {
      id: 'c4-passport',
      title: 'Forged Passport Slip ("D. Richter")',
      category: 'Document',
      roomId: 'c4-vault',
      critical: true,
      icon: '✉',
      summary: 'Hidden inside security locker #07 along with a fresh $40K offshore deposit receipt.',
      labNote: 'Direct proof of Damian Frost’s flight plan and overwhelming debt motive.',
      linksTo: ['damian']
    },
    {
      id: 'c4-blueprint',
      title: 'Left-Handed Conduit Blueprint',
      category: 'Document',
      roomId: 'c4-control',
      critical: true,
      icon: '▤',
      summary: 'Vault schematic charting the 9-minute silent loop and armored-waste chute in red grease pencil.',
      labNote: 'Stroke slant matches left-handed night security lead Damian Frost.',
      linksTo: ['damian', 'c4-bridge']
    },
    {
      id: 'c4-ticket',
      title: 'Deleted Audit Ticket Log',
      category: 'Digital',
      roomId: 'c4-control',
      critical: true,
      icon: '◉',
      summary: 'Credential DFROST-04 purged Chloe’s phantom-route warning at 12:52 AM from the Control Room.',
      labNote: 'Destroys Frost’s alibi that he never entered the Control Room past 12:30 AM.',
      linksTo: ['damian', 'c4-bridge']
    },
    {
      id: 'c4-putty',
      title: 'Molding Putty Key Residue',
      category: 'Forensic',
      roomId: 'c4-lobby',
      critical: false,
      icon: '◆',
      summary: 'Gray silicone impression putty left inside the manager’s backup pass-pin drawer.',
      labNote: 'Explains how the thief cloned Kowalski’s key without touching his home safe.',
      linksTo: ['damian']
    },
    {
      id: 'c4-gamble',
      title: 'Settled Racetrack Marker',
      category: 'Document',
      roomId: 'c4-lobby',
      critical: false,
      icon: '▤',
      summary: 'Arthur Kowalski’s old betting IOU marked "SETTLED IN FULL" (red herring).',
      labNote: 'Already paid months ago — clears the bank manager.',
      linksTo: ['kowalski']
    },
    {
      id: 'c4-reprimand',
      title: 'Maya Morales HR Warning',
      category: 'Document',
      roomId: 'c4-lobby',
      critical: false,
      icon: '▤',
      summary: 'Administrative warning regarding documentation delays (red herring).',
      labNote: 'Routine office friction; Maya has a confirmed digital alibi at home.',
      linksTo: ['maya']
    }
  ],
  suspects: [
    {
      id: 'kowalski',
      name: 'Arthur Kowalski',
      role: 'Bank Manager',
      age: 56,
      personality: 'Proud, nervous about reputation, fundamentally honest.',
      relationship: '18-year custodian of the reserve vault keys.',
      motive: 'Past gambling debts (already paid off).',
      alibi: 'Left at 7:00 PM; home safe untouched.',
      isCulprit: false,
      avatarStyle: { skin: '#e0bfa2', hair: '#9ba1ab', suit: '#26242c', accent: '#c9a24b', glasses: true, gender: 'm', mustache: true },
      secretNote: 'Frost asked to inspect Kowalski’s desk drawer for "fire code clearance" the previous Friday — giving Frost the chance to clone the pin.',
      questions: [
        { id: 'q-k1', label: 'Did anyone access your backup key tray?', text: 'Nobody... except Damian Frost inspected the teller drawers Friday night claiming it was a fire-safety sweep!', tone: 'helpful' },
        { id: 'q-k2', label: 'Are you still in debt from gambling?', requiresClue: 'c4-gamble', text: 'Flip it over, Detective! I paid that off in October — I swear on my pension I never robbed my own bank!', tone: 'stressed' }
      ],
      presentReactions: {
        'c4-gamble': { contradiction: true, stressDelta: 35, reply: '"Yes, I hid that marker out of embarrassment! Look at the back — paid in full! And remember who inspected my drawer last Friday!"', secretUnlocked: true },
        default: { contradiction: false, stressDelta: 5, reply: '"I wouldn’t even know how to wire a fiber-optic bypass, Detective."' }
      }
    },
    {
      id: 'maya',
      name: 'Maya Morales',
      role: 'Vault Engineer',
      age: 34,
      personality: 'Direct, fiercely logical, impatient with bureaucrats.',
      relationship: 'Designed Meridian’s pneumatic lock sequence.',
      motive: 'Recently received an HR reprimand.',
      alibi: 'Home with a migraine; ISP logs confirm unbroken streaming.',
      isCulprit: false,
      avatarStyle: { skin: '#cf9e7b', hair: '#1d1715', suit: '#1b2b36', accent: '#4ea8a1', glasses: false, gender: 'f', bun: true },
      secretNote: 'Immediately confirms the custom bypass chip requires inside physical access to the Control Room relay.',
      questions: [
        { id: 'q-ma1', label: 'Could someone breach Vault 4 remotely?', text: 'Impossible. The silent alarm relay is air-gapped — you must physically bridge it inside the Control Room with a jumper chip.', tone: 'helpful' },
        { id: 'q-ma2', label: 'What about your HR reprimand?', requiresClue: 'c4-reprimand', text: 'Corporate busywork. Check my apartment router logs — I never stepped foot downtown past 6:30 PM.', tone: 'calm' }
      ],
      presentReactions: {
        'c4-bridge': { contradiction: false, stressDelta: 5, reply: '"Whoa — clean handwork! Whoever soldered that bridge had full physical access to the relay cabinet all week."' },
        default: { contradiction: false, stressDelta: 4, reply: '"That’s security-side gear, not engineering firmware."' }
      }
    },
    {
      id: 'damian',
      name: 'Damian Frost',
      role: 'Night Security Lead',
      age: 45,
      personality: 'Stoic, disciplined, dangerously calculated.',
      relationship: 'Veteran guard passed over twice for security director.',
      motive: 'Crushing offshore debts & resentment; ready to vanish under a forged identity.',
      alibi: 'Swears he patrolled the Lobby every 20 minutes and never stepped inside the Control Room after 12:30 AM.',
      isCulprit: true,
      avatarStyle: { skin: '#d4b092', hair: '#2a2c32', suit: '#141a26', accent: '#d4a84f', glasses: false, gender: 'm', beard: true },
      secretNote: 'Left-handed veteran who cloned Kowalski’s key with putty, bridged the silent alarm, hid the bonds in the waste canister, and stashed a forged passport.',
      questions: [
        { id: 'q-d1', label: 'Confirm your exact patrol route after midnight.', text: 'Lobby every twenty minutes, like clockwork. I signed out of the Control Room at 12:30 sharp and never touched the terminals again.', tone: 'confident' },
        { id: 'q-d2', label: 'Why did you inspect the teller drawers Friday?', text: 'Routine fire-seal verification. Ask Kowalski if you doubt standard protocol.', tone: 'defensive' },
        { id: 'q-d3', label: 'Care to explain "D. Richter"?', requiresClue: 'c4-passport', text: 'His eyes narrow sharply. "You broke into my personal boot locker without a warrant!"', tone: 'angry' }
      ],
      presentReactions: {
        'c4-ticket': { contradiction: true, stressDelta: 55, reply: 'Frost stiffens completely. "DFROST-04 logged at 12:52? Somebody spoofed my badge — wait, no, you can’t prove I sat at that desk!"', secretUnlocked: true },
        'c4-bridge': { contradiction: true, stressDelta: 50, reply: '"Glove resin? Every officer wears black nitrile-tactical cuffs! Quit guessing and find the stolen bonds!"', secretUnlocked: true },
        'c4-passport': { contradiction: true, stressDelta: 60, reply: 'Silence stretches coldly. "They skipped me for director twice while handing bonuses to suits... I earned a clean exit."', secretUnlocked: true },
        'c4-blueprint': { contradiction: true, stressDelta: 45, reply: '"Plenty of guards are left-handed, Detective! Stop reading grease pencil like a psychic!"', secretUnlocked: false },
        default: { contradiction: false, stressDelta: 6, reply: '"Keep digging. You’ll need ironclad proof to lock down a veteran lead officer."' }
      }
    },
    {
      id: 'chloe',
      name: 'Chloe Bennett',
      role: 'Chief Accountant',
      age: 32,
      personality: 'Sharp, thorough, quietly courageous.',
      relationship: 'Flagged the phantom vault routing anomaly two weeks ago.',
      motive: 'None.',
      alibi: 'Worked at home and emailed IT when her audit ticket vanished.',
      isCulprit: false,
      avatarStyle: { skin: '#ecd1bc', hair: '#6b4730', suit: '#282330', accent: '#c7a265', glasses: true, gender: 'f' },
      secretNote: 'Key witness whose deleted audit ticket exposes the exact moment DFROST-04 sabotaged the monitoring trail.',
      questions: [
        { id: 'q-cb1', label: 'What anomaly did you flag?', text: 'Someone scheduled a dummy armored-waste weigh-in overlapping the vault maintenance cycle — then my security alert ticket vanished into thin air.', tone: 'helpful' },
        { id: 'q-cb2', label: 'Who had clearance to delete that ticket?', text: 'Only the night security lead station inside the Control Room.', tone: 'calm' }
      ],
      presentReactions: {
        'c4-ticket': { contradiction: false, stressDelta: 5, reply: '"That’s my exact ticket ID! Proof it was purged from inside the Control Room at 12:52 AM."' },
        default: { contradiction: false, stressDelta: 4, reply: '"I stick to ledgers — that looks straight out of the security bay."' }
      }
    }
  ],
  boardLinks: [
    { id: 'link-c4-1', a: 'damian', b: 'c4-ticket', note: 'Credential DFROST-04 deleted Chloe’s warning inside the Control Room at 12:52 AM.' },
    { id: 'link-c4-2', a: 'damian', b: 'c4-bridge', note: 'Tactical glove resin ties Frost directly to the fiber-optic alarm bypass chip.' },
    { id: 'link-c4-3', a: 'damian', b: 'c4-passport', note: 'Locker #07 reveals Frost’s forged passport ("D. Richter") and offshore deposit.' },
    { id: 'link-c4-4', a: 'damian', b: 'c4-blueprint', note: 'Left-handed grease pencil schematics chart the exact 9-minute waste-chute heist.' }
  ],
  accusationOptions: {
    motives: [
      { id: 'm-exit', label: 'Offshore debt & resentment over being passed over — funding a permanent escape under a forged identity.' },
      { id: 'm-gamble', label: 'Paying off an active $6,000 racetrack gambling debt.' },
      { id: 'm-hr', label: 'Retaliating against an unfair HR documentation reprimand.' },
      { id: 'm-merge', label: 'Sinking bank valuation before an upcoming corporate merger.' }
    ],
    methods: [
      { id: 'h-bypass', label: 'Cloned the backup key with putty, installed a fiber-optic alarm bypass chip, and smuggled bonds out the waste chute.' },
      { id: 'h-hack', label: 'Hacked the air-gapped vault software remotely from a home laptop.' },
      { id: 'h-tunnel', label: 'Cut through the obsidian marble floor using silent plasma torches.' },
      { id: 'h-guard', label: 'Bribed a street gang to scale the rooftop vents and smash the skylight.' }
    ]
  },
  solution: {
    culpritId: 'damian',
    motiveId: 'm-exit',
    methodId: 'h-bypass',
    explanation: [
      'Deep in offshore debt and bitter after being passed over for director twice, Night Security Lead Damian Frost engineered the perfect inside heist.',
      'During a Friday "fire inspection," he cloned the manager’s backup key using silicone putty. Overnight, he sat inside the Control Room — deleting Chloe’s audit warning at 12:52 AM with credential DFROST-04 — and installed a custom fiber-optic bypass chip behind the silent-alarm relay.',
      'During the exact 9-minute silent loop, he moved $18M in bearer bonds out through the armored-waste canister, leaving behind his forged "D. Richter" passport claim slip and annotated left-handed blueprints.'
    ]
  },
  hints: [
    'Search the Control Room first: check the Ventilation Housing, Drafting Table, and Audit Terminal.',
    'Compare the Audit Terminal timestamp against Damian Frost’s claim that he left the Control Room at 12:30 AM.',
    'Check Security Boot Locker #07 inside Vault 4 — what alias is printed on the claim slip?',
    'Present the Deleted Audit Ticket, Alarm Bypass Chip, or Forged Passport Slip directly to Damian Frost.'
  ]
};
