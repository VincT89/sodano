import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In sviluppo (npm run dev) PHP non gira: simuliamo contact.php per provare il modulo.
const devContactMock = {
  name: 'dev-contact-mock',
  configureServer(server) { mock(server); },
  configurePreviewServer(server) { mock(server); }
};
function mock(server) {
    server.middlewares.use('/contact.php', (req, res) => {
      let body = '';
      req.on('data', (c) => { body += c; });
      req.on('end', () => {
        console.log('\n[contact.php simulato] richiesta ricevuta:', body);
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ ok: true, dev: true }));
      });
    });
}

// Il countdown è una pagina a sé in public/countdown: in sviluppo e in anteprima /countdown/ deve aprire
// il suo index.html (online ci pensa il server), altrimenti si vedrebbe il sito.
const countdownPage = {
  name: 'countdown-page',
  configureServer(server) { server.middlewares.use(rewriteCountdown); },
  configurePreviewServer(server) { server.middlewares.use(rewriteCountdown); }
};
// Come in produzione (.htaccess): fino alla mezzanotte del 1° gennaio 2027 le home (/, /en/, /de/, /nl/) mostrano prima il countdown,
// finché "Entra nel sito" non imposta il cookie sodano_cd per la sessione.
const LAUNCH = Date.UTC(2026, 11, 31, 23, 0, 0);
function rewriteCountdown(req, res, next) {
  const [path, query] = req.url.split('?');
  const q = query ? '?' + query : '';
  if (path === '/countdown' || path === '/countdown/') req.url = '/countdown/index.html' + q;
  else if (/^\/((en|de|nl)\/)?(index\.html)?$/.test(path) && req.method === 'GET' && Date.now() < LAUNCH
    && !/(^|;\s*)sodano_cd=1/.test(req.headers.cookie || '') && (req.headers.accept || '').includes('text/html')) {
    req.url = '/countdown/index.html' + q;
  }
  next();
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), devContactMock, countdownPage],
  server: { port: 5173, open: true },
  build: {
    chunkSizeWarningLimit: 2500, // il globo 3D è un pezzo separato, caricato solo vicino alla sezione
    copyPublicDir: !isSsrBuild // la build per il prerendering non ha bisogno di video e immagini
  }
}));
