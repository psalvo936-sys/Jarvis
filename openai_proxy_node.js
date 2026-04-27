// Node/Express proxy per J.A.R.V.I.S. Ultra.
// npm install express cors multer dotenv
// OPENAI_API_KEY=sk-... node openai_proxy_node.js

import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import multer from 'multer';

const app = express();
const upload = multer();
app.use(cors());
app.use(express.json({ limit: '2mb' }));

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
if (!OPENAI_API_KEY) console.warn('Manca OPENAI_API_KEY');

app.post('/api/jarvis', upload.single('file'), async (req, res) => {
  try {
    if (req.file) {
      const fd = new FormData();
      fd.append('model', 'gpt-4o-mini-transcribe');
      fd.append('language', 'it');
      fd.append('file', new Blob([req.file.buffer], { type: req.file.mimetype }), req.file.originalname || 'audio.webm');
      const r = await fetch('https://api.openai.com/v1/audio/transcriptions', {
        method: 'POST',
        headers: { Authorization: `Bearer ${OPENAI_API_KEY}` },
        body: fd
      });
      res.status(r.status).type(r.headers.get('content-type') || 'application/json').send(Buffer.from(await r.arrayBuffer()));
      return;
    }

    const { type, body } = req.body || {};
    let url;
    if (type === 'response') url = 'https://api.openai.com/v1/responses';
    else if (type === 'speech') url = 'https://api.openai.com/v1/audio/speech';
    else return res.status(400).send('Unknown type');

    const r = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const buf = Buffer.from(await r.arrayBuffer());
    res.status(r.status).type(r.headers.get('content-type') || 'application/octet-stream').send(buf);
  } catch (err) {
    res.status(500).send(String(err?.stack || err));
  }
});

app.listen(process.env.PORT || 8787, () => console.log('JARVIS proxy on http://localhost:' + (process.env.PORT || 8787)));
