import d from 'dotenv';

d.config({ quiet: true });

import { createServer } from 'node:http';
// import fs from 'node:fs';

// const txt = fs.readFileSync('./.env', 'utf-8').split('=');
// process.env[txt[0]] = txt[1];
// console.log(txt);
// console.log(process.env);
const PORT = Number(process.env.PORT) || 3000;

// In-memory store
const notes = [
  { id: 1, text: 'Buy milk' },
  { id: 2, text: 'Learn node:http' },
];
let nextId = 3;

// Helpers
function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

function sendHtml(res, status, html) {
  res.writeHead(status, {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Length': Buffer.byteLength(html),
  });
  res.end(html);
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks).toString('utf8');
}

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function readJson(req) {
  const raw = await readBody(req);
  try {
    return JSON.parse(raw);
  } catch {
    throw new HttpError(400, 'Invalid JSON');
  }
}

const HOME_PAGE = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Notes API</title></head>
<body>
  <h1>Notes API</h1>
  <ul>
    <li>GET /health</li>
    <li>GET /api/notes</li>
    <li>GET /api/notes/:id</li>
    <li>POST /api/notes &nbsp; body: {"text": "..."}</li>
    <li>DELETE /api/notes/:id</li>
  </ul>
</body>
</html>`;

// Request handler
async function handler(req, res) {
  const url = new URL(req.url, `http://${req.headers.host ?? 'localhost'}`);
  const path = url.pathname.replace(/\/+$/, '') || '/';
  const method = req.method;

  if (method === 'GET' && path === '/') {
    return sendHtml(res, 200, HOME_PAGE);
  }

  if (method === 'GET' && path === '/health') {
    return sendJson(res, 200, { status: 'ok', uptime: process.uptime() });
  }
  if (path === '/api/notes') {
    if (method === 'GET') {
      return sendJson(res, 200, notes);
    }
    if (method === 'POST') {
      const body = await readJson(req);
      const text = body?.text;
      if (typeof text !== 'string' || text.trim() === '') {
        return sendJson(res, 400, { error: 'Field "text" is required' });
      }
      const note = { id: nextId++, text: text.trim() };
      notes.push(note);
      return sendJson(res, 201, note);
    }
  }

  const match = path.match(/^\/api\/notes\/([^/]+)$/);

  console.log(match);

  if (match) {
    const id = Number(match[1]);
    const index = notes.findIndex((n) => n.id === id);

    if (method === 'GET') {
      if (index === -1) return sendJson(res, 404, { error: 'Note not found' });
      return sendJson(res, 200, notes[index]);
    }
    if (method === 'DELETE') {
      if (index === -1) return sendJson(res, 404, { error: 'Note not found' });
      const [deleted] = notes.splice(index, 1);
      return sendJson(res, 200, deleted);
    }
  }

  return sendJson(res, 404, { error: 'Route not found' });
}

const server = createServer(async (req, res) => {
  try {
    await handler(req, res);
  } catch (err) {
    if (err instanceof HttpError) {
      return sendJson(res, err.status, { error: err.message });
    }
    console.error(err);
    if (!res.headersSent) {
      sendJson(res, 500, { error: 'Internal Server Error' });
    } else {
      res.end();
    }
  }
});

// const server = createServer((req, res) => {
//   if (req.method === 'POST') {
//     res.statusCode = 500;
//     res.end('es ur');
//     return;
//   }
//   console.log(req.headers);

//   res.statusCode = 200;
//   res.end('hello world');
// });

// const server = createServer((req, res) => {
//   // res.setHeaders(new Headers({ 'Content-type': 'application/json' }));
//   // res.setHeader('chlp', 'hello');
//   // res.setHeader('another', 'hello');

//   // res.write(JSON.stringify({ name: 'bob' }));
//   // res.end();
//   if (req.method === 'GET') {
//     res.writeHead(200, { 'content-type': 'text/plaint' });
//     return res.end('Get method work');
//   }
//   res
//     .writeHead(201, {
//       'content-type': 'text/plain',
//     })
//     .end('hello post');
// });
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
