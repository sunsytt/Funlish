const fs = require('fs');
const path = require('path');

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    entry.isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d);
  }
}

fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist', { recursive: true });

copyDir('apps/estudiante/dist', 'dist/alumno');
copyDir('apps/docente/dist', 'dist/docente');

fs.writeFileSync('dist/index.html', `
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><title>Funlish</title></head>
<body>
  <h1>Funlish</h1>
  <a href="/alumno/">Entrar como alumno</a><br/>
  <a href="/docente/">Entrar como docente</a>
</body>
</html>
`);

console.log('✅ Build combinado en /dist');
