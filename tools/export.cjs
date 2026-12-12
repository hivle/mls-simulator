'use strict';
// Inline only the local assets referenced by the entry page, in document order.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const html = read('index.html')
  .replace(
    /src="(assets\/portraits\/\w+\.webp)"/g,
    (_, file) =>
      'src="data:image/webp;base64,' +
      fs.readFileSync(path.join(root, file)).toString('base64') +
      '"',
  )
  .replace(
    /<link rel="stylesheet" href="(css\/[^"]+)"\s*\/?>/g,
    (_, file) => '<style>\n' + read(file) + '</style>',
  )
  .replace(
    /<script src="(js\/[^"]+)"><\/script>/g,
    (_, file) => '<script>\n' + read(file) + '\n</script>',
  );
if (html.includes('<script src=') || html.includes('rel="stylesheet"'))
  throw new Error('Unbundled asset');
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist', 'MLS-Quest.html'), html);
