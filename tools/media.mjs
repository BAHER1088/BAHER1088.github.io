// Edit the embedded files without touching the surrounding markup or script.
// Run from the project folder, e.g. node tools/media.mjs get cv resume.pdf
import { readFileSync, renameSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';

const page = new URL('../index.html', import.meta.url);
const types = {
  '.pdf': 'application/pdf',
  '.mp4': 'video/mp4',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
};

function run([action = 'list', key, file]) {
  const html = readFileSync(page, 'utf8');
  const block = /<script type="application\/json" id="files">\s*({[^<]*})\s*<\/script>/.exec(html);
  if (!block) throw new Error('Missing media block in index.html.');
  const media = JSON.parse(block[1]);

  if (action === 'list') {
    for (const [name, url] of Object.entries(media)) {
      const [header, data] = url.split(',');
      const mime = header.slice(5, -7);
      const size = Math.ceil(Buffer.byteLength(data, 'base64') / 1024);
      console.log(name.padEnd(22), mime.padEnd(18), size + ' KB');
    }
    return;
  }

  if (!['get', 'set'].includes(action) || !key || !file) {
    throw new Error('Usage: node tools/media.mjs list | get KEY FILE | set KEY FILE');
  }
  if (!/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(key)) throw new Error('Use a simple media key.');
  const mime = types[extname(file).toLowerCase()];
  if (!mime) throw new Error('Use PNG, JPG, WebP, MP4 or PDF.');

  if (action === 'get') {
    if (!Object.hasOwn(media, key)) throw new Error('Unknown media key. Run list to see available files.');
    const [header, data] = media[key].split(',');
    if (header !== 'data:' + mime + ';base64') throw new Error('Use the file extension shown by list.');
    writeFileSync(file, Buffer.from(data, 'base64'), { flag: 'wx' });
    return;
  }

  // Only the CV and transition clips use non-image formats.
  const expected = key === 'cv' ? 'application/pdf' : ['dive', 'rewind'].includes(key) ? 'video/mp4' : 'image/';
  if (!mime.startsWith(expected)) throw new Error('Incompatible file type for ' + key);
  const bytes = readFileSync(file);
  if (!bytes.length) throw new Error('Cannot embed an empty file.');
  media[key] = 'data:' + mime + ';base64,' + bytes.toString('base64');

  // Write the complete replacement first so an interrupted write leaves the page intact.
  const json = JSON.stringify(media, null, 2).replaceAll('\n', '\n      ');
  const output = html.replace(block[1], () => json);
  const temp = new URL('../index.html.tmp', import.meta.url);
  writeFileSync(temp, output, { flag: 'wx' });
  renameSync(temp, page);
  console.log('Updated ' + key + ' in index.html');
}

try {
  run(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
