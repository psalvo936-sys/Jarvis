// Cloudflare Worker proxy per J.A.R.V.I.S. Ultra.
// Imposta una variabile segreta OPENAI_API_KEY nel pannello Cloudflare.
// Endpoint supportati:
// - POST JSON { type: "response", body: {...} }
// - POST JSON { type: "speech", body: {...} }
// Per trascrizione con multipart, usa il proxy Node oppure estendi questo worker.

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return cors(new Response(null));
    try {
      if (request.method !== 'POST') return cors(new Response('Use POST', { status: 405 }));
      const contentType = request.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) return cors(new Response('JSON only in this worker', { status: 400 }));
      const { type, body } = await request.json();
      let url;
      if (type === 'response') url = 'https://api.openai.com/v1/responses';
      else if (type === 'speech') url = 'https://api.openai.com/v1/audio/speech';
      else return cors(new Response('Unknown type', { status: 400 }));

      const upstream = await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      });

      return cors(new Response(upstream.body, {
        status: upstream.status,
        headers: { 'Content-Type': upstream.headers.get('Content-Type') || 'application/octet-stream' }
      }));
    } catch (err) {
      return cors(new Response(String(err?.stack || err), { status: 500 }));
    }
  }
};

function cors(response) {
  response.headers.set('Access-Control-Allow-Origin', '*');
  response.headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  return response;
}
