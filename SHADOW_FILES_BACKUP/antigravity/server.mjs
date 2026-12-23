import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.join(__dirname, 'public');
const PORT = Number(process.env.PORT) || 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

function getAiConfig() {
  if (process.env.GEMINI_API_KEY) {
    return {
      enabled: true,
      provider: 'gemini',
      model: process.env.GEMINI_MODEL || 'gemini-2.0-flash',
      key: process.env.GEMINI_API_KEY
    };
  }
  if (process.env.OPENAI_API_KEY) {
    return {
      enabled: true,
      provider: 'openai',
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      key: process.env.OPENAI_API_KEY
    };
  }
  return { enabled: false, provider: 'local', model: 'sherlock-local-v1', key: null };
}

function sendJson(res, status, data) {
  const payload = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(payload);
}

async function readJsonBody(req, maxBytes = 64 * 1024) {
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > maxBytes) {
      throw new Error('Request payload too large');
    }
  }
  return raw ? JSON.parse(raw) : {};
}

async function callGemini(config, systemPrompt, userPrompt) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(config.model)}:generateContent?key=${encodeURIComponent(config.key)}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      generationConfig: {
        temperature: 0.55,
        maxOutputTokens: 320
      }
    })
  });
  if (!response.ok) {
    throw new Error(`Gemini API error ${response.status}`);
  }
  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty Gemini response');
  return text.trim();
}

async function callOpenAI(config, systemPrompt, userPrompt) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.key}`
    },
    body: JSON.stringify({
      model: config.model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.55,
      max_tokens: 320
    })
  });
  if (!response.ok) {
    throw new Error(`OpenAI API error ${response.status}`);
  }
  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error('Empty OpenAI response');
  return text.trim();
}

async function handleSherlock(req, res) {
  const ai = getAiConfig();
  if (!ai.enabled) {
    return sendJson(res, 200, { fallback: true, provider: 'local' });
  }
  try {
    const body = await readJsonBody(req);
    const { question, context } = body;
    if (!question || typeof question !== 'string') {
      return sendJson(res, 400, { error: 'Missing question' });
    }

    const systemPrompt = [
      'You are SHERLOCK AI, a razor-sharp, atmospheric noir detective assistant inside the game "SHADOW FILES: THE AI DETECTIVE".',
      'Speak concisely (2-4 sharp sentences) in a refined, encouraging analytical tone.',
      'Help the player examine clues, notice alibi contradictions, suggest where to look next, or connect evidence.',
      'CRITICAL RULE: NEVER directly state or spoil who the culprit is, even if asked directly. Guide the detective to deduce it themselves.'
    ].join(' ');

    const userPrompt = [
      `Case: ${context?.caseTitle || 'Unknown'} (${context?.caseLocation || ''})`,
      `Current room: ${context?.currentRoom || 'Unknown'}`,
      `Collected clues (${context?.collectedClues?.length || 0}/${context?.totalClues || 0}):`,
      ...(context?.collectedClues || []).map(c => `- ${c.title}: ${c.summary}`),
      `Unexplored rooms with remaining clues: ${(context?.roomsWithClues || []).join(', ') || 'None'}`,
      `Suspects: ${(context?.suspects || []).map(s => `${s.name} (${s.role}) - claims: "${s.alibi}"`).join(' | ')}`,
      `Contradictions uncovered so far: ${context?.contradictionsFound || 0}`,
      `Evidence links verified so far: ${context?.linksFound || 0}`,
      `Player's question: ${question.slice(0, 500)}`
    ].join('\n');

    const reply = ai.provider === 'gemini'
      ? await callGemini(ai, systemPrompt, userPrompt)
      : await callOpenAI(ai, systemPrompt, userPrompt);

    return sendJson(res, 200, {
      fallback: false,
      provider: ai.provider,
      reply
    });
  } catch (err) {
    console.warn('[Sherlock AI Proxy Fallback]', err.message);
    return sendJson(res, 200, { fallback: true, provider: 'local' });
  }
}

async function serveStatic(req, res, pathname) {
  const cleanPath = pathname === '/' ? '/index.html' : pathname;
  const resolved = path.normalize(path.join(PUBLIC_DIR, cleanPath));
  if (!resolved.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  try {
    const stat = await fs.stat(resolved);
    const targetFile = stat.isDirectory() ? path.join(resolved, 'index.html') : resolved;
    const ext = path.extname(targetFile).toLowerCase();
    const content = await fs.readFile(targetFile);
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' || ext === '.js' || ext === '.css' ? 'no-cache' : 'public, max-age=3600'
    });
    res.end(content);
  } catch {
    // SPA fallback for extension-less routes
    if (!path.extname(cleanPath)) {
      try {
        const html = await fs.readFile(path.join(PUBLIC_DIR, 'index.html'));
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(html);
        return;
      } catch {
        // fall through
      }
    }
    res.writeHead(404);
    res.end('Not found');
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${PORT}`);

  if (req.method === 'GET' && url.pathname === '/api/status') {
    const ai = getAiConfig();
    return sendJson(res, 200, {
      status: 'ok',
      aiEnabled: ai.enabled,
      provider: ai.provider
    });
  }

  if (req.method === 'POST' && url.pathname === '/api/sherlock') {
    return handleSherlock(req, res);
  }

  if (req.method === 'GET' || req.method === 'HEAD') {
    return serveStatic(req, res, decodeURIComponent(url.pathname));
  }

  res.writeHead(405);
  res.end('Method Not Allowed');
});

server.listen(PORT, '127.0.0.1', () => {
  const ai = getAiConfig();
  console.log(`\n  SHADOW FILES: THE AI DETECTIVE`);
  console.log(`  Server running at http://localhost:${PORT}`);
  console.log(`  Sherlock AI mode: ${ai.enabled ? `LIVE (${ai.provider})` : 'Local Reasoning Engine (set GEMINI_API_KEY or OPENAI_API_KEY for live AI)'}\n`);
});
