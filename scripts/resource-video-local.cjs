// Local-only preview fixture, not an AWS/authentication replacement. No external APIs.
const http = require('node:http');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { pipeline } = require('node:stream/promises');
const root = path.resolve(__dirname, '..');
const publicRoot = path.join(root, 'dist/video-local/browser');
const storage = path.join(root, '.tmp/resource-video-local');
fs.mkdirSync(storage, { recursive: true });
const recordPath = path.join(storage, 'resources.json');
let items = fs.existsSync(recordPath) ? JSON.parse(fs.readFileSync(recordPath, 'utf8')) : [];
const sessions = new Map();
const origin = 'http://127.0.0.1:4317';
const partSize = 16 * 1024 * 1024;
const persist = () => fs.writeFileSync(recordPath, JSON.stringify(items, null, 2));
const json = (res, body, code = 200) => { res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(body)); };
async function body(req, limit = 300 * 1024) {
  const chunks = []; let size = 0;
  for await (const chunk of req) { size += chunk.length; if (size > limit) throw Error('Request too large'); chunks.push(chunk); }
  return JSON.parse(Buffer.concat(chunks).toString() || '{}');
}
async function sendFile(req, res, file, type) {
  const stat = await fsp.stat(file);
  let start = 0, end = stat.size - 1;
  if (req.headers.range) {
    const match = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range);
    if (!match) { res.writeHead(416); return res.end(); }
    start = Number(match[1]); end = match[2] ? Math.min(Number(match[2]), end) : end;
    if (start > end || start >= stat.size) { res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` }); return res.end(); }
  }
  res.writeHead(req.headers.range ? 206 : 200, { 'Content-Type': type, 'Content-Length': end - start + 1, 'Accept-Ranges': 'bytes',
    ...(req.headers.range ? { 'Content-Range': `bytes ${start}-${end}/${stat.size}` } : {}) });
  if (req.method === 'HEAD') return res.end();
  await pipeline(fs.createReadStream(file, { start, end }), res);
}
const server = http.createServer(async (req, res) => {
  try {
    // Normalize the friendly localhost address to the preview's configured origin.
    if (req.headers.host === 'localhost:4317' && ['GET', 'HEAD'].includes(req.method)) {
      const destination = new URL(req.url, origin);
      res.writeHead(302, { Location: origin + (destination.pathname === '/' ? '/local/resource-editor' : destination.pathname) + destination.search });
      return res.end();
    }
    if (req.headers.host !== '127.0.0.1:4317' || (req.headers.origin && req.headers.origin !== origin)) return json(res, { message: 'Local preview only' }, 403);
    const url = new URL(req.url, origin), p = url.pathname;
    if (p === '/') { res.writeHead(302, { Location: '/local/resource-editor' }); return res.end(); }
    if (p.startsWith('/__local-api/')) {
      const route = p.slice('/__local-api'.length);
      if (route === '/resources/categories') return json(res, [{ category: 'general', name: 'General', description: '' }]);
      if (route === '/public/resource-center/testimonials') return json(res, []);
      if (route === '/resources/manage') return json(res, items);
      const start = route === '/resources/videos/start';
      if (start && req.method === 'POST') {
        const { video } = await body(req);
        if (!/\.mp4$/i.test(video?.filename || '') || !Number.isSafeInteger(video.size_bytes) || video.size_bytes < 12 || video.size_bytes > 1024 ** 3) throw Error('Choose an MP4 up to 1 GiB');
        const id = randomUUID(), token = randomUUID();
        sessions.set(id, { ...video, token, expires: Date.now() + 7200000 });
        return json(res, { document_id: id, part_size: partSize, part_urls: Array.from({ length: Math.ceil(video.size_bytes / partSize) }, (_, n) => `${origin}/__upload/${id}/${n}?token=${token}`) });
      }
      if (/^\/resources\/videos\/(complete|cancel)$/.test(route) && req.method === 'POST') {
        const { video } = await body(req), id = video?.document_id, session = sessions.get(id);
        if (!session) throw Error('Upload session expired. Retry upload.');
        const count = Math.ceil(session.size_bytes / partSize);
        if (route.endsWith('/cancel')) {
          sessions.delete(id);
          for (let n = 0; n < count; n++) await fsp.rm(path.join(storage, `${id}.${n}`), { force: true });
          return json(res, { cancelled: true });
        }
        if (!session.complete) {
          for (let n = 0; n < count; n++) {
            const stat = await fsp.stat(path.join(storage, `${id}.${n}`));
            if (stat.size !== Math.min(partSize, session.size_bytes - n * partSize)) throw Error('Incomplete upload');
          }
          const header = Buffer.alloc(12), handle = await fsp.open(path.join(storage, `${id}.0`));
          try { await handle.read(header, 0, 12, 0); } finally { await handle.close(); }
          if (header.toString('ascii', 4, 8) !== 'ftyp') throw Error('Invalid MP4 header');
          async function* parts() { for (let n = 0; n < count; n++) yield* fs.createReadStream(path.join(storage, `${id}.${n}`)); }
          await pipeline(parts(), fs.createWriteStream(path.join(storage, `${id}.mp4`)));
          for (let n = 0; n < count; n++) await fsp.rm(path.join(storage, `${id}.${n}`));
          session.complete = true;
        }
        return json(res, { document_id: id, url: `${origin}/__media/${id}.mp4`, filename: session.filename, size_bytes: session.size_bytes, content_type: 'video/mp4' });
      }
      const detail = /^\/resources\/(manage|articles)\/([^/]+)(?:\/(publish|unpublish))?$/.exec(route);
      if (detail) {
        const item = items.find(i => i.content_id === detail[2]);
        if (!item || (req.method === 'GET' && detail[1] === 'articles' && item.status !== 'published')) return json(res, { message: 'Not found' }, 404);
        if (req.method === 'GET') return json(res, item);
        if (req.method === 'DELETE') item.status = 'archived';
        else if (detail[3]) { if (detail[3] === 'publish' && !item.body && !item.video_url) throw Error('Add content before publishing'); item.status = detail[3] === 'publish' ? 'published' : 'draft'; }
        else if (req.method === 'PUT') { const { content } = await body(req); Object.assign(item, content, { content_id: item.content_id, status: item.status }); }
        else throw Error('Unsupported local request');
        persist(); return json(res, { content_id: item.content_id });
      }
      if (route === '/resources/articles' && req.method === 'POST') {
        const { content } = await body(req); if (!content?.title?.trim()) throw Error('Title is required');
        const item = { ...content, content_id: randomUUID(), slug: content.slug || content.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'), status: 'draft' };
        items.push(item); persist(); return json(res, { content_id: item.content_id });
      }
      if (req.method === 'GET' && /^\/resources(?:\/(articles|featured|search|faqs))?$/.test(route)) return json(res, items.filter(i => i.status === 'published'));
      return json(res, { message: 'This action is not available in the local video preview.' }, 404);
    }
    const upload = /^\/__upload\/([a-f0-9-]{36})\/(\d+)$/.exec(p);
    if (upload && req.method === 'PUT') {
      const [, id, rawPart] = upload, n = Number(rawPart), session = sessions.get(id);
      if (!session || session.complete || session.expires < Date.now() || session.token !== url.searchParams.get('token') || n >= Math.ceil(session.size_bytes / partSize)) throw Error('Invalid upload session');
      const expected = Math.min(partSize, session.size_bytes - n * partSize);
      async function* bounded() { let size = 0; for await (const chunk of req) { size += chunk.length; if (size > expected) throw Error('Part too large'); yield chunk; } if (size !== expected) throw Error('Incomplete part'); }
      await pipeline(bounded(), fs.createWriteStream(path.join(storage, `${id}.${n}`)));
      res.writeHead(200); return res.end();
    }
    const media = /^\/__media\/([a-f0-9-]{36}\.mp4)$/.exec(p);
    if (media) return await sendFile(req, res, path.join(storage, media[1]), 'video/mp4');
    if (!['GET', 'HEAD'].includes(req.method)) return json(res, { message: 'Method not allowed' }, 405);
    let file = path.resolve(publicRoot, '.' + decodeURIComponent(p));
    if (!file.startsWith(publicRoot + path.sep)) file = path.join(publicRoot, 'index.html');
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) file = path.join(publicRoot, 'index.html');
    const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
    await sendFile(req, res, file, types[path.extname(file)] || 'application/octet-stream');
  } catch (error) { if (!res.headersSent && !res.destroyed) json(res, { message: error.message }, 400); else res.destroy(); }
});
server.listen(4317, '127.0.0.1', () => console.log(`${origin}/local/resource-editor — local test data in ${storage}`));
