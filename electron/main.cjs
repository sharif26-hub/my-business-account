const { app, BrowserWindow } = require('electron');
const http = require('http');
const fs = require('fs');
const path = require('path');
let server;
function startLocalServer() {
  return new Promise((resolve, reject) => {
    const root = path.resolve(__dirname, '..');
    server = http.createServer((req, res) => {
      const pathname = decodeURIComponent((req.url || '/').split('?')[0]);
      const requested = pathname === '/' ? '/index.html' : pathname;
      const file = path.resolve(root, '.' + requested);
      if (!file.startsWith(root + path.sep) && file !== path.join(root, 'index.html')) { res.writeHead(403); return res.end('Forbidden'); }
      fs.readFile(file, (err, data) => {
        if (err) { res.writeHead(404); return res.end('Not found'); }
        const ext = path.extname(file);
        const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png'};
        res.writeHead(200, {'Content-Type': types[ext] || 'application/octet-stream','Cache-Control':'no-store'});
        res.end(data);
      });
    });
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve(server.address().port));
  });
}
app.whenReady().then(async () => {
  const port = await startLocalServer();
  const win = new BrowserWindow({width:1280,height:850,minWidth:360,minHeight:600,autoHideMenuBar:true,webPreferences:{contextIsolation:true,nodeIntegration:false}});
  await win.loadURL(`http://localhost:${port}/`);
  win.on('closed', () => { if (server) server.close(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('before-quit', () => { if (server) server.close(); });
