/**
 * SHERLOCK AI — Detective Assistant Engine.
 * Uses server-side /api/sherlock (GEMINI_API_KEY / OPENAI_API_KEY) when available,
 * and seamlessly falls back to a smart local reasoning engine with zero API key required.
 */

let cachedAiStatus = { aiEnabled: false, provider: 'local', checked: false };

export async function checkAiStatus() {
  if (cachedAiStatus.checked) return cachedAiStatus;
  try {
    const res = await fetch('/api/status', { method: 'GET' });
    if (res.ok) {
      const data = await res.json();
      cachedAiStatus = {
        aiEnabled: Boolean(data.aiEnabled),
        provider: data.provider || 'local',
        checked: true
      };
      return cachedAiStatus;
    }
  } catch {
    // Static hosting or offline mode
  }
  cachedAiStatus = { aiEnabled: false, provider: 'local', checked: true };
  return cachedAiStatus;
}

function buildLocalSherlockReply(caseData, progress, question, roomId) {
  const q = (question || '').toLowerCase();
  const collectedIds = progress.collectedClues || [];
  const collectedClues = caseData.clues.filter(c => collectedIds.includes(c.id));
  const missingCritical = caseData.clues.filter(c => c.critical && !collectedIds.includes(c.id));
  const currentRoom = caseData.rooms.find(r => r.id === roomId) || caseData.rooms[0];

  // Unexplored rooms that still contain uncollected clues
  const roomsWithMissingClues = caseData.rooms.filter(r =>
    r.hotspots.some(h => h.clueId && !collectedIds.includes(h.clueId))
  );

  // Direct spoiler guard
  if (q.includes('who did it') || q.includes('who is the killer') || q.includes('who is the culprit') || q.includes('solution') || q.includes('answer')) {
    return `A master detective never hands over the final verdict, colleague. Check who holds **both** a broken alibi and a financial or personal motive among your ${caseData.suspects.length} suspects. You still have **${missingCritical.length} critical clue${missingCritical.length === 1 ? '' : 's'}** left to gather — start with ${roomsWithMissingClues[0]?.name || 'your Evidence Board'} and compare every statement carefully.`;
  }

  // Ask about contradictions
  if (q.includes('contradict') || q.includes('lie') || q.includes('alibi')) {
    const unexposed = caseData.suspects.filter(s =>
      Object.entries(s.presentReactions || {}).some(([cid, r]) =>
        cid !== 'default' && r.contradiction && collectedIds.includes(cid) && !(progress.exposedContradictions || []).includes(`${s.id}:${cid}`)
      )
    );
    if (unexposed.length > 0) {
      const target = unexposed[0];
      const matchEntry = Object.entries(target.presentReactions).find(([cid, r]) =>
        cid !== 'default' && r.contradiction && collectedIds.includes(cid) && !(progress.exposedContradictions || []).includes(`${target.id}:${cid}`)
      );
      const clue = caseData.clues.find(c => c.id === matchEntry?.[0]);
      return `I detect a fracture in **${target.name}**'s testimony. Go to Interrogation and click **Present Evidence** with **"${clue?.title || 'your latest forensic clue'}"** — watch their composure meter crack.`;
    }
    if ((progress.exposedContradictions || []).length > 0) {
      return `You've already shattered ${progress.exposedContradictions.length} false claim(s). Cross-check your remaining suspect dossiers against the critical clues on the **Evidence Board** to lock down motive and method.`;
    }
    return `No contradictions are armed yet with your current evidence. Gather more forensic items in **${roomsWithMissingClues[0]?.name || currentRoom.name}** — remember to toggle **UV Light** during inspection!`;
  }

  // Ask about connections / evidence board
  if (q.includes('connect') || q.includes('link') || q.includes('board') || q.includes('yarn')) {
    const unlinked = (caseData.boardLinks || []).find(l =>
      !(progress.verifiedLinkIds || []).includes(l.id) &&
      (collectedIds.includes(l.a) || caseData.suspects.some(s => s.id === l.a)) &&
      (collectedIds.includes(l.b) || caseData.suspects.some(s => s.id === l.b))
    );
    if (unlinked) {
      const nodeA = caseData.suspects.find(s => s.id === unlinked.a) || caseData.clues.find(c => c.id === unlinked.a);
      const nodeB = caseData.suspects.find(s => s.id === unlinked.b) || caseData.clues.find(c => c.id === unlinked.b);
      return `On the **Evidence Board**, try drawing a yarn link between **${nodeA?.name || nodeA?.title}** and **${nodeB?.name || nodeB?.title}**. Those two threads strengthen your theory.`;
    }
    return `Every link currently available on your board has been explored. Collect additional evidence in **${roomsWithMissingClues[0]?.name || 'another room'}** to unlock deeper connections.`;
  }

  // Ask about specific collected clue
  const mentionedClue = collectedClues.find(c =>
    q.includes(c.title.toLowerCase().split(' ')[0]) ||
    q.includes(c.category.toLowerCase())
  );
  if (mentionedClue && (q.includes('explain') || q.includes('what') || q.includes('mean') || q.includes('clue'))) {
    return `**${mentionedClue.title}** (${mentionedClue.category}): ${mentionedClue.labNote}${mentionedClue.critical ? ' This item is **high-value** — consider linking it to a suspect on your Evidence Board or presenting it during interrogation.' : ' Treat it carefully — verify whether it proves the crime itself or merely a side secret.'}`;
  }

  // Ask where to look next / general hint
  if (q.includes('stuck') || q.includes('hint') || q.includes('next') || q.includes('where') || q.includes('help')) {
    if (roomsWithMissingClues.length > 0) {
      const nextRoom = roomsWithMissingClues[0];
      const nextHotspot = nextRoom.hotspots.find(h => h.clueId && !collectedIds.includes(h.clueId));
      const hintLine = caseData.hints[Math.min(progress.hintsUsed || 0, caseData.hints.length - 1)];
      return `${hintLine}\n\nMy sensors still flag uncollected evidence inside **${nextRoom.name}** (look closely near **${nextHotspot?.label || 'the main fixtures'}**).`;
    }
    if ((progress.exposedContradictions || []).length < 1) {
      return `You've recovered every key object! Now test your findings inside **Interrogation** — present contradictory evidence directly to break false alibis before filing your Final Accusation.`;
    }
    return `Your dossier is strong. Review every verified link on the **Evidence Board**, double-check the exact **motive** and **method**, and proceed to **Final Accusation** when ready.`;
  }

  // Contextual fallback using case hint ladder
  const idx = Math.min((progress.hintsUsed || 0), caseData.hints.length - 1);
  return `Analysis for **${caseData.title}**: ${caseData.hints[idx]} (${collectedClues.length}/${caseData.clues.length} clues collected, ${progress.exposedContradictions.length} contradiction(s) exposed.)`;
}

export async function askSherlock({ caseData, progress, question, roomId }) {
  const status = await checkAiStatus();
  const collectedClues = caseData.clues
    .filter(c => progress.collectedClues.includes(c.id))
    .map(c => ({ title: c.title, summary: c.summary }));
  const roomsWithClues = caseData.rooms
    .filter(r => r.hotspots.some(h => h.clueId && !progress.collectedClues.includes(h.clueId)))
    .map(r => r.name);
  const currentRoom = caseData.rooms.find(r => r.id === roomId)?.name || caseData.rooms[0].name;

  if (status.aiEnabled) {
    try {
      const res = await fetch('/api/sherlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          context: {
            caseTitle: caseData.title,
            caseLocation: caseData.location,
            currentRoom,
            collectedClues,
            totalClues: caseData.clues.length,
            roomsWithClues,
            suspects: caseData.suspects.map(s => ({ name: s.name, role: s.role, alibi: s.alibi })),
            contradictionsFound: progress.exposedContradictions.length,
            linksFound: progress.verifiedLinkIds.length
          }
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (!data.fallback && data.reply) {
          return { text: data.reply, source: data.provider || 'live' };
        }
      }
    } catch {
      // Fallback cleanly to local engine
    }
  }

  return {
    text: buildLocalSherlockReply(caseData, progress, question, roomId),
    source: 'local'
  };
}
