export const case2 = {
  id: 'case-2',
  number: '02',
  title: 'Murder at Midnight',
  subtitle: 'A playwright silenced behind a locked study door as storm clouds gather.',
  location: 'Blackwood Manor',
  date: 'November 2, 1998 — 12:10 AM',
  difficulty: 2,
  difficultyLabel: 'Standard',
  estimatedTime: '12–18 min',
  accentColor: '#c95c4b',
  bgImage: './assets/case2_bg.jpg',
  briefing: [
    'At 12:10 AM, celebrated playwright Edmund Blackwood was discovered dead beside his mahogany desk inside Blackwood Manor’s study.',
    'A half-empty brandy decanter sits overturned beside his cracked pocket watch, stopped abruptly at 11:42 PM.',
    'Though his physician initially murmured "heart failure," the shadows inside the conservatory tell a far darker story.'
  ],
  victim: {
    name: 'Edmund Blackwood',
    role: 'Playwright & Philanthropist',
    note: 'Scheduled to submit a foundation audit report to the Medical Board at dawn.'
  },
  objective: 'Unmask Edmund Blackwood’s killer, prove why he was murdered, and reconstruct how the locked study was breached.',
  rooms: [
    {
      id: 'c2-study',
      name: 'Midnight Study',
      shortName: 'Study',
      atmosphere: 'Fireplace embers flicker across towering bookshelves and an oak desk stained with spilled brandy.',
      tint: 'rgba(32, 16, 14, 0.34)',
      image: './assets/case2_bg.jpg',
      hotspots: [
        {
          id: 'hs-c2-decanter',
          label: 'Brandy Decanter',
          icon: '◈',
          x: 47,
          y: 57,
          type: 'forensic',
          title: 'Overturned Crystal Decanter',
          summary: 'A bitter herbal aroma lingers around the brandy rim.',
          detail: 'Half an inch of dark amber liquor remains at the base, surrounded by faint waxy flecks that refuse to dissolve in alcohol.',
          uvHint: 'UV fluorescence reveals concentrated alkaloid residue — classic signature of aconite (wolfsbane) tincture.',
          clueId: 'c2-decanter'
        },
        {
          id: 'hs-c2-watch',
          label: 'Pocket Watch',
          icon: '◎',
          x: 61,
          y: 66,
          type: 'forensic',
          title: 'Cracked Gold Pocket Watch',
          summary: 'Stopped hard against the desk corner at 11:42 PM.',
          detail: 'The glass crystal splintered from a firm downward strike rather than an accidental drop from a failing hand.',
          uvHint: 'A powdered latex glove smear covers the winding crown — worn by someone trained in clinical handling.',
          clueId: 'c2-watch'
        },
        {
          id: 'hs-c2-fireplace',
          label: 'Fireplace Grate',
          icon: '✉',
          x: 22,
          y: 54,
          type: 'document',
          title: 'Half-Burned Ash Letter',
          summary: 'A scorched parchment sheet caught behind the wrought-iron grate.',
          detail: 'Only the upper half survived: "To the Royal Medical Board — Enclosed are falsified trial records signed by Dr. N. Cross linked to two fatal overdoses."',
          uvHint: 'Signed in Edmund’s steady ink earlier that very evening.',
          clueId: 'c2-letter'
        },
        {
          id: 'hs-c2-desk',
          label: 'Side Drawer',
          icon: '▤',
          x: 78,
          y: 62,
          type: 'document',
          title: 'Unsigned Divorce Settlement',
          summary: 'Angry red annotations demand half of Blackwood Manor.',
          detail: 'Drafted by Evelyn Blackwood’s solicitor weeks ago. Edmund wrote "See you Tuesday" across the margin — no threat of immediate violence.',
          uvHint: 'Ordinary stationery ink; untouched since afternoon.',
          clueId: 'c2-divorce'
        }
      ]
    },
    {
      id: 'c2-conservatory',
      name: 'Glass Conservatory',
      shortName: 'Conservatory',
      atmosphere: 'Storm rain lashes arched glass panes above misty ferns connecting directly to the Study’s side door.',
      tint: 'rgba(14, 34, 28, 0.56)',
      image: './assets/case2_bg.jpg',
      hotspots: [
        {
          id: 'hs-c2-ferns',
          label: 'Ceramic Fern Pot',
          icon: '◆',
          x: 32,
          y: 64,
          type: 'physical',
          title: 'Hidden Amber Dropper Vial',
          summary: 'Buried hastily beneath damp moss inside the corner planter.',
          detail: 'The glass bottle carries a torn apothecary strip stamped "N.C. — Tonic / Sedative" and smells sharply of bitter aconite.',
          uvHint: 'Tiny oily droplets around the glass pipette match the residue lifted from the Study brandy decanter.',
          clueId: 'c2-vial'
        },
        {
          id: 'hs-c2-door',
          label: 'Threshold Stones',
          icon: '⬡',
          x: 56,
          y: 72,
          type: 'forensic',
          title: 'Wet Gravel Bootprint',
          summary: 'Tracked right across the Conservatory-to-Study side door mat.',
          detail: 'A narrow men’s size-9 wingtip print coated with crushed limestone gravel from the outer carriage drive.',
          uvHint: 'Micro-traces of motor oil and tire rubber dust match a physician’s touring coupe parked beyond the hedge.',
          clueId: 'c2-mud'
        },
        {
          id: 'hs-c2-pipe',
          label: 'Brass Ashtray',
          icon: '◎',
          x: 74,
          y: 52,
          type: 'observation',
          title: 'Still-Warm Briar Pipe',
          summary: 'Confirms Soren Blake was genuinely seated here before midnight.',
          detail: 'Fresh cedar-tobacco ash corroborates the agent’s story of watching a gloved figure slide along the ferns around 11:35 PM.',
          uvHint: 'No chemical traces or poison residue.',
          clueId: null
        },
        {
          id: 'hs-c2-latch',
          label: 'Side Door Latch',
          icon: '⚷',
          x: 48,
          y: 38,
          type: 'observation',
          title: 'Unbolted Inner Brass Hook',
          summary: 'The "locked study" only locked the main hallway door.',
          detail: 'Anyone stepping from the Conservatory could bypass the hall entirely and re-latch the side door from inside.',
          uvHint: 'Light oil sheen marks recent sliding.',
          clueId: null
        }
      ]
    },
    {
      id: 'c2-parlor',
      name: 'Parlor & Coatroom',
      shortName: 'Parlor',
      atmosphere: 'Quiet sitting room holding locked coat hooks, leather satchels, and family tea trays.',
      tint: 'rgba(18, 22, 38, 0.54)',
      image: './assets/case2_bg.jpg',
      hotspots: [
        {
          id: 'hs-c2-satchel',
          label: 'Archivist Satchel',
          icon: '▤',
          x: 28,
          y: 58,
          type: 'document',
          title: 'Missing Manuscript Chapter',
          summary: 'Tucked loosely inside Lydia Mercer’s canvas folio.',
          detail: 'An unpublished play draft portraying Lydia’s late father as a coward — proving her secret errand, NOT a motive for murder.',
          uvHint: 'Clean paper fibers; no toxic stains.',
          clueId: 'c2-manuscript'
        },
        {
          id: 'hs-c2-medbag',
          label: 'Medical Bag Rack',
          icon: '◎',
          x: 64,
          y: 48,
          type: 'observation',
          title: 'Empty Vial Slot',
          summary: 'Dr. Cross insisted his medical bag stayed locked in the coatroom.',
          detail: 'Through the unlocked brass clasp, one amber dropper slot stands empty — matching the exact circumference of the Conservatory vial.',
          uvHint: 'Faint powdery latex dust along the bag handle.',
          clueId: null
        },
        {
          id: 'hs-c2-clock',
          label: 'Mantel Teacup',
          icon: '◈',
          x: 80,
          y: 66,
          type: 'observation',
          title: 'Evelyn’s Reading Chair',
          summary: 'A bookmark rests at page 118 beside a cold Earl Grey saucer.',
          detail: 'Lipstick smudges confirm Evelyn spent late evening reading quietly in the parlor after arguing about the divorce.',
          uvHint: 'Normal tea tannins only.',
          clueId: null
        },
        {
          id: 'hs-c2-call',
          label: 'Telephone Notepad',
          icon: '▤',
          x: 42,
          y: 40,
          type: 'observation',
          title: 'Carriage Gate Call Slip',
          summary: 'Gatekeeper scribbled notes on departed vehicles.',
          detail: 'No automobile passed the main gate after 10:15 PM — meaning Dr. Cross parked silently along the gravel bend.',
          uvHint: 'Clear graphite impression.',
          clueId: null
        }
      ]
    }
  ],
  clues: [
    {
      id: 'c2-decanter',
      title: 'Aconite-Laced Brandy Decanter',
      category: 'Forensic',
      roomId: 'c2-study',
      critical: true,
      icon: '◈',
      summary: 'Trace aconite (wolfsbane) alkaloid proves Edmund was poisoned, not felled by a natural heart attack.',
      labNote: 'Rapid-acting cardiac toxin disguised easily inside dark spiced brandy. Lethal within 12–15 minutes.',
      linksTo: ['cross', 'c2-vial']
    },
    {
      id: 'c2-vial',
      title: 'Monogrammed "N.C." Dropper Vial',
      category: 'Physical',
      roomId: 'c2-conservatory',
      critical: true,
      icon: '◆',
      summary: 'Hidden amber vial bearing Nathaniel Cross’s initials and oily residue matching the decanter rim.',
      labNote: 'Direct chemical match between the dropper pipette inside the fern pot and the poisoned brandy glass.',
      linksTo: ['cross', 'c2-decanter']
    },
    {
      id: 'c2-watch',
      title: 'Latex-Smudged Pocket Watch',
      category: 'Forensic',
      roomId: 'c2-study',
      critical: true,
      icon: '◎',
      summary: 'Stopped at 11:42 PM with a faint powdered medical-glove smear pressed into the brass crown.',
      labNote: 'Indicates the killer physically staged the stopped watch while wearing clinical latex gloves.',
      linksTo: ['cross']
    },
    {
      id: 'c2-letter',
      title: 'Scorched Medical Board Exposé',
      category: 'Document',
      roomId: 'c2-study',
      critical: true,
      icon: '✉',
      summary: 'Half-burned report detailing Dr. Cross’s forged clinical trial records and two patient overdoses.',
      labNote: 'Provides unmistakable motive — Edmund was mailing the report at dawn, ending Cross’s career and freedom.',
      linksTo: ['cross']
    },
    {
      id: 'c2-mud',
      title: 'Size-9 Gravel Wingtip Print',
      category: 'Forensic',
      roomId: 'c2-conservatory',
      critical: true,
      icon: '⬡',
      summary: 'Fresh drive-gravel footprint entering from the Conservatory side door, flecked with coupe tire oil.',
      labNote: 'Directly breaks Dr. Cross’s claim that he left the estate entirely at 10:30 PM.',
      linksTo: ['cross']
    },
    {
      id: 'c2-divorce',
      title: 'Unsigned Divorce Papers',
      category: 'Document',
      roomId: 'c2-study',
      critical: false,
      icon: '▤',
      summary: 'Financial dispute between Edmund and Evelyn (red herring).',
      labNote: 'Margin notes show peaceful mediation scheduled next week — no sign of foul play.',
      linksTo: ['evelyn']
    },
    {
      id: 'c2-manuscript',
      title: 'Hidden Play Manuscript',
      category: 'Document',
      roomId: 'c2-parlor',
      critical: false,
      icon: '▤',
      summary: 'Lydia Mercer quietly hid a defamatory chapter about her father (red herring).',
      labNote: 'Confirms theft of a private draft, completely disconnected from aconite poisoning.',
      linksTo: ['lydia']
    }
  ],
  suspects: [
    {
      id: 'evelyn',
      name: 'Evelyn Blackwood',
      role: 'Estranged Wife',
      age: 41,
      personality: 'Sharp, poised, unsentimental.',
      relationship: 'Wife seeking an amicable but lucrative divorce.',
      motive: 'Bitter over the manor estate settlement.',
      alibi: 'Read quietly in the Parlor from 11:00 PM onward.',
      isCulprit: false,
      avatarStyle: { skin: '#e8cbb4', hair: '#1c1816', suit: '#3a1a24', accent: '#d8b467', glasses: false, gender: 'f' },
      secretNote: 'She argued with Edmund at 9:30 PM, then overheard him phone Dr. Cross furiously about "clinical lies" before retiring to the parlor.',
      questions: [
        { id: 'q-e1', label: 'How were things between you and Edmund?', text: 'Cool as winter marble, Detective. I wanted half the estate, not a funeral.', tone: 'calm' },
        { id: 'q-e2', label: 'Did Edmund speak to anyone late tonight?', text: 'Around 10:45 I heard him shout into the study phone — telling Nathaniel he was exposing some forged records by morning.', tone: 'helpful' },
        { id: 'q-e3', label: 'Explain the divorce settlement in the desk.', requiresClue: 'c2-divorce', text: 'I left it for his lawyers to revise! Why kill him when living meant signing over the townhouse?', tone: 'angry' }
      ],
      presentReactions: {
        'c2-divorce': {
          contradiction: true,
          stressDelta: 35,
          reply: '"Yes, we fought bitterly over that settlement — and yes, I hoped he’d sign! Yet I swear on my family name, I never stepped near poison. Check the doctor’s precious medical bag!"',
          secretUnlocked: true
        },
        default: { contradiction: false, stressDelta: 5, reply: '"That has nothing to do with my evening in the parlor, Detective."' }
      }
    },
    {
      id: 'cross',
      name: 'Dr. Nathaniel Cross',
      role: 'Family Physician',
      age: 52,
      personality: 'Calm authority masking icy desperation.',
      relationship: 'Longtime physician facing exposure by Edmund’s foundation.',
      motive: 'Edmund discovered forged trial records linking Cross to two fatal overdoses.',
      alibi: 'Claims he departed Blackwood Manor at 10:30 PM and locked his medical bag in the coatroom.',
      isCulprit: true,
      avatarStyle: { skin: '#dec0a4', hair: '#696f7a', suit: '#19212c', accent: '#9fb4cc', glasses: true, gender: 'm', beard: true },
      secretNote: 'Parked silently beyond the gravel lane, re-entered via the Conservatory side door wearing latex gloves, spiked the brandy with aconite, and stopped the watch.',
      questions: [
        { id: 'q-dr1', label: 'Confirm the cause of death.', text: 'Classic stress-induced cardiac arrest. Edmund ignored my warnings about late brandy and theatrical temper.', tone: 'confident' },
        { id: 'q-dr2', label: 'When did you leave the estate?', text: 'Precisely 10:30 PM. I locked my bag in the parlor coatroom so it wouldn’t jostle inside the rain-slick coupe.', tone: 'calm' },
        { id: 'q-dr3', label: 'Know anything about forged trial reports?', requiresClue: 'c2-letter', text: 'He pauses too long. "Edmund was paranoid in his final weeks — writing absurd fantasies."', tone: 'nervous' },
        { id: 'q-dr4', label: 'Why is an amber vial missing from your bag?', requiresClue: 'c2-vial', text: '"That bag must have been tampered with after I drove off!"', tone: 'angry' }
      ],
      presentReactions: {
        'c2-vial': {
          contradiction: true,
          stressDelta: 55,
          reply: 'Cross pales sharply. "Impossible — I dropped that inside... I mean, someone stole it from my locked coatroom bag and planted it among the ferns!"',
          secretUnlocked: true
        },
        'c2-letter': {
          contradiction: true,
          stressDelta: 50,
          reply: '"He tried to burn that? No — wait! You shouldn’t have dug inside the ash grate, Detective! Edmund had no right to ruin thirty years of medicine!"',
          secretUnlocked: true
        },
        'c2-mud': {
          contradiction: true,
          stressDelta: 45,
          reply: 'His knuckles turn white. "Half the county wears narrow wingtips! You cannot prove I re-entered through the conservatory!"',
          secretUnlocked: true
        },
        'c2-decanter': {
          contradiction: true,
          stressDelta: 40,
          reply: '"Aconite? You must have run a sloppy field test. Natural cardiac arrest doesn’t need dramatic poison stories!"',
          secretUnlocked: false
        },
        default: { contradiction: false, stressDelta: 6, reply: '"An interesting curiosity, Detective, yet clinically irrelevant to my departure at 10:30."' }
      }
    },
    {
      id: 'soren',
      name: 'Soren Blake',
      role: 'Literary Agent',
      age: 35,
      personality: 'Wry, restless, fiercely observant.',
      relationship: 'Managed Edmund’s lucrative Broadway rights.',
      motive: 'None — stood to lose millions from Edmund’s sudden death.',
      alibi: 'Smoked his briar pipe in the Conservatory until midnight; glimpsed a gloved shadow near 11:35 PM.',
      isCulprit: false,
      avatarStyle: { skin: '#d6b292', hair: '#3b2c20', suit: '#2b241d', accent: '#c98842', glasses: false, gender: 'm', mustache: true },
      secretNote: 'Saw a tailored silhouette wearing thin pale gloves hurry past the ferns from the study side door at 11:35 PM.',
      questions: [
        { id: 'q-s1', label: 'Did you see anyone in the Conservatory?', text: 'Around 11:35 a man in a dark coat slipped straight out the side door, tugged pale rubbery gloves off, and paused near the big fern pot.', tone: 'helpful' },
        { id: 'q-s2', label: 'Would Edmund’s death profit you?', text: 'Not a chance. His next trilogy was worth four million on Broadway — losing him wrecks my agency.', tone: 'calm' }
      ],
      presentReactions: {
        'c2-vial': { contradiction: false, stressDelta: 5, reply: '"That’s the exact fern pot where the gloved man crouched! Good eye, Detective."' },
        default: { contradiction: false, stressDelta: 4, reply: '"Can’t help much there — I only caught the shadow moving past the wet glass."' }
      }
    },
    {
      id: 'lydia',
      name: 'Lydia Mercer',
      role: 'Estate Archivist',
      age: 31,
      personality: 'Quiet, anxious, fiercely proud of her family name.',
      relationship: 'Cataloged Edmund’s historical letters and play drafts.',
      motive: 'Wanted to stop Edmund publishing an unflattering chapter about her late father.',
      alibi: 'Cataloged manuscripts upstairs until hearing footsteps down the servant stairs.',
      isCulprit: false,
      avatarStyle: { skin: '#e4c7b4', hair: '#543b2c', suit: '#1e2c2b', accent: '#75a89b', glasses: true, gender: 'f', bun: true },
      secretNote: 'Removed an unpublished chapter to spare her family scandal — knows nothing of the poison.',
      questions: [
        { id: 'q-l1', label: 'What did you hear near midnight?', text: 'Just after 11:30 the grandfather clock chimed, and quick dry footsteps crossed the stone hallway below — heading back toward the glass porch.', tone: 'helpful' },
        { id: 'q-l2', label: 'Why is a chapter missing from the study?', requiresClue: 'c2-manuscript', text: 'I only wanted to beg him to cut my father’s name. I swear I never touched his brandy!', tone: 'stressed' }
      ],
      presentReactions: {
        'c2-manuscript': {
          contradiction: true,
          stressDelta: 40,
          reply: '"Yes, I took the draft! I couldn’t bear seeing my father mocked in print. Wait — I’m a coward, Detective, not a killer! The study smelled strangely bitter when I knocked earlier."',
          secretUnlocked: true
        },
        default: { contradiction: false, stressDelta: 5, reply: '"I only handle paper and ink, Detective — never medicines or bottles."' }
      }
    }
  ],
  boardLinks: [
    { id: 'link-c2-1', a: 'cross', b: 'c2-vial', note: 'Amber vial bearing "N.C." hidden in the Conservatory matches Dr. Cross’s missing coatroom slot.' },
    { id: 'link-c2-2', a: 'c2-vial', b: 'c2-decanter', note: 'Aconite residue inside the vial matches the poisoned brandy decanter inside the Study.' },
    { id: 'link-c2-3', a: 'cross', b: 'c2-letter', note: 'Half-burned exposé proves Edmund was reporting Dr. Cross’s forged trials at dawn.' },
    { id: 'link-c2-4', a: 'cross', b: 'c2-mud', note: 'Narrow gravel wingtip print breaks Dr. Cross’s claim that he drove away at 10:30 PM.' },
    { id: 'link-c2-5', a: 'cross', b: 'c2-watch', note: 'Powdered medical-glove smear on the cracked watch ties the staging to clinical latex.' }
  ],
  accusationOptions: {
    motives: [
      { id: 'm-trials', label: 'Silencing Edmund before he exposed forged clinical trials and fatal overdoses.' },
      { id: 'm-estate', label: 'Claiming full ownership of Blackwood Manor before a messy divorce.' },
      { id: 'm-play', label: 'Preventing publication of a humiliating chapter about a late relative.' },
      { id: 'm-royalties', label: 'Cashing in on posthumous Broadway licensing royalties.' }
    ],
    methods: [
      { id: 'h-aconite', label: 'Re-entered via the Conservatory side door in latex gloves, spiked the brandy with aconite, and staged the watch.' },
      { id: 'h-poker', label: 'Struck Edmund directly from behind with the brass fireplace poker during a power drop.' },
      { id: 'h-gas', label: 'Unbolted the hallway lamp gas valve to suffocate the playwright as he slept.' },
      { id: 'h-tea', label: 'Laced Evelyn’s afternoon tea pot intending a delayed reaction after dinner.' }
    ]
  },
  solution: {
    culpritId: 'cross',
    motiveId: 'm-trials',
    methodId: 'h-aconite',
    explanation: [
      'When Edmund Blackwood discovered his old friend Dr. Nathaniel Cross had falsified clinical trial records linked to two fatal patient overdoses, he warned Cross he was contacting the Royal Medical Board at dawn.',
      'Cross pretended to leave at 10:30 PM, parked silently beyond the gravel drive, and returned wearing medical latex gloves through the Conservatory side door — leaving a wet size-9 wingtip print.',
      'He spiked Edmund’s brandy decanter with aconite tincture, cracked the pocket watch to stage the timeline, tossed the draft exposé into the fireplace grate (missing its scorched upper half), and hid the monogrammed dropper vial inside a fern pot.'
    ]
  },
  hints: [
    'Don’t accept "heart failure." Examine the Brandy Decanter and the Fireplace Grate inside the Study first.',
    'The "locked study" has a second entrance. Search the Glass Conservatory carefully using UV scan.',
    'Check whose monogram sits on the hidden dropper vial — and compare it with the medical bag rack in the Parlor.',
    'Confront Dr. Nathaniel Cross directly with the "N.C." Vial, the Scorched Letter, or the Gravel Bootprint.'
  ]
};
