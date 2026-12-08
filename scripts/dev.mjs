// Watch build for local linking: tsc --watch for the TypeScript, plus re-copying src/styles on change.
import { spawn } from 'node:child_process';
import { cpSync, watch } from 'node:fs';
import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('../src/styles', import.meta.url));
const out = fileURLToPath(new URL('../dist/styles', import.meta.url));
const copy = () => cpSync(src, out, { recursive: true });

copy();
let timer;
watch(src, { recursive: true }, () => {
  clearTimeout(timer);
  timer = setTimeout(() => { copy(); console.log(`${new Date().toLocaleTimeString()} - Styles copied.`); }, 50);
});

const tsc = spawn('npx', ['tsc', '-p', 'tsconfig.build.json', '--watch', '--preserveWatchOutput'], { stdio: 'inherit', shell: true });
tsc.on('exit', (code) => process.exit(code ?? 0));
