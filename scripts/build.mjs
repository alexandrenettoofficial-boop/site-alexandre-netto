// Copia os arquivos do site estático para a pasta dist/ (usada pela Hostinger como pasta de saída).
import { cpSync, rmSync, mkdirSync, existsSync } from 'node:fs';
const out = 'dist';
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const item of ['index.html', 'assets', '.htaccess', 'robots.txt', 'sitemap.xml', 'google269f64a4684c1943.html']) {
  if (existsSync(item)) cpSync(item, `${out}/${item}`, { recursive: true });
}
console.log('Site copiado para dist/');
