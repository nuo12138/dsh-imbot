import { build } from 'esbuild';
import { mkdir, writeFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const ROOT = process.cwd();
const LIB_DIR = join(ROOT, 'lib');
const TEST_OUT_DIR = join(ROOT, 'dist-test');

await mkdir(LIB_DIR, { recursive: true });
await mkdir(TEST_OUT_DIR, { recursive: true });

// 1. Build Host Cordis plugin bundle (ESM, Node target, pure JS deps externalized)
await build({
  entryPoints: [join(ROOT, 'src/host/index.ts')],
  outfile: join(LIB_DIR, 'index.js'),
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node20',
  sourcemap: true,
  external: [
    'ws',
    'qrcode',
    '@whiskeysockets/baileys',
    '@deepseek-ai/*',
    'node:*',
  ],
  banner: {
    js: '// dsh-imbot host plugin bundle (DeepSeek Harness)\n',
  },
});

// 2. Build Browser Client plugin wrapped in window.__ModuleLoader__.load(...)
// Matches @deepseek-ai/dsh-client-modules runtime contract.
const clientExternals = [
  'react',
  'react/jsx-runtime',
  '@deepseek-ai/dsh-client-runtime/client',
  '@deepseek-ai/dsh-client-ui-primitives',
  '@deepseek-ai/dsh-client-ui-slots',
  '@deepseek-ai/dsh-client-ui-settings',
  '@deepseek-ai/dsh-client-web-react',
];

const clientResult = await build({
  entryPoints: [join(ROOT, 'src/client/index.tsx')],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  jsx: 'automatic',
  sourcemap: 'inline',
  external: clientExternals,
});

const rawClientCode = clientResult.outputFiles[0].text;
const wrappedClientCode = [
  'window.__ModuleLoader__.load({',
  '  id: "dsh-imbot",',
  '  factory: (require) => {',
  '    var module = { exports: {} };',
  '    var exports = module.exports;',
  '    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });',
  rawClientCode,
  '    return module.exports;',
  '  }',
  '});',
  '',
].join('\n');

await writeFile(join(LIB_DIR, 'client.js'), wrappedClientCode, 'utf8');

// 3. Build test suites if test/ exists
try {
  const entries = await readdir(join(ROOT, 'test'));
  const testFiles = entries.filter((f) => f.endsWith('.test.ts')).map((f) => join(ROOT, 'test', f));
  if (testFiles.length > 0) {
    await build({
      entryPoints: testFiles,
      outdir: TEST_OUT_DIR,
      bundle: true,
      format: 'esm',
      platform: 'node',
      target: 'node20',
      sourcemap: true,
      external: ['ws', 'qrcode', '@whiskeysockets/baileys', 'node:*'],
    });
  }
} catch {
  // test/ not created yet
}

console.log('[dsh-imbot] Build complete -> lib/index.js, lib/client.js');
