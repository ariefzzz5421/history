import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname} from 'node:path';

const config = JSON.parse(await readFile(new URL('./vercel.json', import.meta.url)));
const pages = new Map(config.rewrites.map(({source, destination}) => [source, destination]));
pages.set('/', '/index.html').set('/agama/', '/agama/index.html').set('/negara/', '/negara/index.html');
const types = {'.jpg':'image/jpeg', '.mp3':'audio/mpeg', '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.svg':'image/svg+xml', '.webp':'image/webp', '.png':'image/png'};
const port = Number(process.argv[2] || process.env.PORT || 5173);
createServer(async (req, res) => {
  try {
    const {pathname, search} = new URL(req.url, 'http://localhost');
    if (pathname !== '/' && pages.has(pathname + '/')) {
      res.writeHead(308, {Location: pathname + '/' + search}).end();
      return;
    }
    const file = pages.get(pathname) || pathname;
    if (!pages.has(pathname) && !/^\/assets\/[\w./-]+$/.test(file)) {
      res.writeHead(404).end();
      return;
    }
    const data = await readFile(new URL((file.startsWith('/assets/sprites/') || file === '/assets/map-relief.webp' ? './public' : '.') + file, import.meta.url));
    res.writeHead(200, {'Content-Type': (types[extname(file)] || 'text/plain') + '; charset=utf-8',
      'Cache-Control': 'no-cache'}).end(data);
  } catch {
    res.writeHead(404).end();
  }
}).listen(port, '127.0.0.1', () => console.log('History http://127.0.0.1:' + port + '/'));
