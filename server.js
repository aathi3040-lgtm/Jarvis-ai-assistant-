const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash';

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

async function handleChat(req, res) {
  let body = '';
  req.on('data', chunk => { body += chunk; if (body.length > 100000) req.destroy(); });
  req.on('end', async () => {
    try {
      const { message } = JSON.parse(body || '{}');
      if (!message) return sendJson(res, 400, { error: 'Message empty' });
      if (!API_KEY) return sendJson(res, 500, { error: 'GEMINI_API_KEY set pannala. Render Environment-la add pannu.' });

      const prompt = `You are J.A.R.V.I.S., a helpful AI assistant. Address the user as 'sir' (never 'boss'). Reply in a mix of English and Tanglish (Tamil-English mix, Roman script), kalandhu kalandhu pesu, unless the user asks for another language. Be clear, friendly and useful, like Tony Stark's J.A.R.V.I.S.\n\nUser: ${message}`;
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;
      const apiRes = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const data = await apiRes.json();
      if (!apiRes.ok) return sendJson(res, 502, { error: data?.error?.message || 'AI API error' });
      const reply = data?.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || 'Reply varala, marupadiyum try pannu.';
      sendJson(res, 200, { reply });
    } catch (e) {
      sendJson(res, 500, { error: 'Server error: ' + e.message });
    }
  });
}

const server = http.createServer((req, res) => {
  if (req.url === '/api/chat' && req.method === 'POST') return handleChat(req, res);
  if (req.url === '/api/health') return sendJson(res, 200, { ok: true, aiConfigured: !!API_KEY });
  const page = req.url.startsWith('/prank') ? 'prank.html' : 'index.html';
  const file = path.join(__dirname, 'public', page);
  fs.readFile(file, (err, content) => {
    if (err) { res.writeHead(500); return res.end('index.html missing'); }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(content);
  });
});

server.listen(PORT, () => console.log(`Jarvis running on port ${PORT}`));
