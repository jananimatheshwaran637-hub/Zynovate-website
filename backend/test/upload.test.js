const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { _internal } = require('../src/middleware/upload');
const { escapeCsv } = require('../src/utils/csvExport');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'zyn-upload-test-'));
test.after(() => fs.rmSync(tmp, { recursive: true, force: true }));

const write = (name, buf) => {
  const p = path.join(tmp, name);
  fs.writeFileSync(p, buf);
  return p;
};
const png = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(32)]);
const jpeg = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(32)]);
const webp = Buffer.concat([Buffer.from('RIFF'), Buffer.alloc(4), Buffer.from('WEBP'), Buffer.alloc(16)]);
const mp4 = Buffer.concat([Buffer.alloc(4), Buffer.from('ftypisom'), Buffer.alloc(16)]);
const webm = Buffer.concat([Buffer.from([0x1a, 0x45, 0xdf, 0xa3]), Buffer.alloc(32)]);

test('genuine files pass signature verification', () => {
  assert.ok(_internal.verifyContent({ path: write('a.png', png), mimetype: 'image/png' }));
  assert.ok(_internal.verifyContent({ path: write('a.jpg', jpeg), mimetype: 'image/jpeg' }));
  assert.ok(_internal.verifyContent({ path: write('a.webp', webp), mimetype: 'image/webp' }));
  assert.ok(_internal.verifyContent({ path: write('a.mp4', mp4), mimetype: 'video/mp4' }));
  assert.ok(_internal.verifyContent({ path: write('a.webm', webm), mimetype: 'video/webm' }));
});

test('content that lies about its type is rejected', () => {
  const php = Buffer.from('<?php system($_GET["c"]); ?>' + ' '.repeat(40));
  assert.ok(!_internal.verifyContent({ path: write('evil.png', php), mimetype: 'image/png' }));
  assert.ok(!_internal.verifyContent({ path: write('evil.mp4', png), mimetype: 'video/mp4' }));
  assert.ok(!_internal.verifyContent({ path: write('x.bin', png), mimetype: 'application/octet-stream' }));
});

test('SVG: plain vector passes, active content is rejected', () => {
  const ok = '<?xml version="1.0"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10"/></svg>';
  assert.ok(_internal.verifyContent({ path: write('ok.svg', ok), mimetype: 'image/svg+xml' }));
  for (const bad of [
    '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg"><a href="javascript:alert(1)"><rect/></a></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg"><foreignObject><div/></foreignObject></svg>',
    '<!DOCTYPE svg [<!ENTITY x "y">]><svg xmlns="http://www.w3.org/2000/svg"></svg>',
    '<html><body>not an svg at all, just html here</body></html>',
  ]) {
    assert.ok(!_internal.verifyContent({ path: write('bad.svg', bad), mimetype: 'image/svg+xml' }), bad);
  }
});

test('extension must agree with the MIME type', () => {
  const m = _internal.extensionMatches;
  assert.ok(m({ mimetype: 'image/png', originalname: 'Logo.PNG' }, _internal.IMAGE_TYPES));
  assert.ok(m({ mimetype: 'image/jpeg', originalname: 'photo.jpeg' }, _internal.IMAGE_TYPES));
  assert.ok(!m({ mimetype: 'image/png', originalname: 'shell.php' }, _internal.IMAGE_TYPES));
  assert.ok(!m({ mimetype: 'image/png', originalname: 'shell.php.png.exe' }, _internal.IMAGE_TYPES));
  assert.ok(!m({ mimetype: 'text/html', originalname: 'x.html' }, _internal.IMAGE_TYPES));
  assert.ok(!m({ mimetype: 'video/mp4', originalname: 'movie.avi' }, _internal.VIDEO_TYPES));
});

test('stored filenames cannot traverse directories or carry client extensions', () => {
  for (const name of ['../../etc/passwd.png', '..\\..\\win.png', 'a/b/c.png', 'x.php.png', '\u0000evil.png', '...png']) {
    const out = _internal.makeFilename({ mimetype: 'image/png', originalname: name }, _internal.IMAGE_TYPES);
    assert.strictEqual(path.basename(out), out, name);
    assert.match(out, /^\d+-[0-9a-f]{12}-[A-Za-z0-9_-]{1,40}\.png$/, `${name} -> ${out}`);
  }
  const a = _internal.makeFilename({ mimetype: 'video/mp4', originalname: 'same.mp4' }, _internal.VIDEO_TYPES);
  const b = _internal.makeFilename({ mimetype: 'video/mp4', originalname: 'same.mp4' }, _internal.VIDEO_TYPES);
  assert.notStrictEqual(a, b, 'filenames must be unique');
});

test('CSV export neutralises spreadsheet formulas but keeps phone numbers readable', () => {
  assert.strictEqual(escapeCsv('=HYPERLINK("http://evil")'), '"\'=HYPERLINK(""http://evil"")"');
  assert.strictEqual(escapeCsv('@SUM(A1)'), "'@SUM(A1)");
  assert.strictEqual(escapeCsv('-2+3+cmd|calc'), "'-2+3+cmd|calc");
  assert.strictEqual(escapeCsv('+91 98765 43210'), '+91 98765 43210');
  assert.strictEqual(escapeCsv('hello, world'), '"hello, world"');
  assert.strictEqual(escapeCsv(null), '');
});
