import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';
import QRCode from 'qrcode';
import qrcodeTerminal from 'qrcode-terminal';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.replace(/^--/, '');
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        args[key] = true;
      } else {
        args[key] = next;
        i++;
      }
    }
  }
  return args;
}

function help() {
  console.log(`
QR Code E-commerce (CLI)
Uso:
  node src/index.js --url "https://minhaloja.com/produto/123" [opções]
  node src/index.js --file urls.txt [opções]

Opções:
  --url <string>       URL do produto (obrigatória, exceto com --file)
  --file <path>        Arquivo com várias URLs (uma por linha)
  --out <path>         Caminho do arquivo de saída (PNG/SVG). Padrão: out/<timestamp>.png
  --svg                Gera SVG ao invés de PNG
  --preview            Mostra QR em ASCII no terminal
  --margin <num>       Margem (pontos). Padrão: 2
  --scale <num>        Escala (PNG). Padrão: 8
  --dark <hex>         Cor dos pontos (ex.: "#000000")
  --light <hex>        Cor do fundo (ex.: "#FFFFFF")
  --help               Mostra esta ajuda
`);
}

function isValidUrl(u) {
  try {
    const url = new URL(u);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function ensureOutDir(p) {
  const dir = path.dirname(p);
  fs.mkdirSync(dir, { recursive: true });
}

function slugFromUrl(u) {
  try {
    const url = new URL(u);
    const pathname = url.pathname.replace(/\/$/, '');
    const last = pathname.split('/').filter(Boolean).pop() || 'produto';
    return last.replace(/[^a-z0-9-_]/gi, '_');
  } catch {
    return 'produto';
  }
}

async function generateOne(url, outPath, asSvg, opts) {
  if (!isValidUrl(url)) throw new Error(`URL inválida: ${url}`);

  const qrOptions = {
    margin: Number(opts.margin ?? 2),
    color: {
      dark: opts.dark || '#000000',
      light: opts.light || '#FFFFFF'
    }
  };

  if (opts.preview) {
    qrcodeTerminal.generate(url, { small: true });
  }

  ensureOutDir(outPath);
  if (asSvg) {
    const svg = await QRCode.toString(url, { ...qrOptions, type: 'svg' });
    fs.writeFileSync(outPath, svg, 'utf-8');
  } else {
    const buf = await QRCode.toBuffer(url, { ...qrOptions, scale: Number(opts.scale ?? 8) });
    fs.writeFileSync(outPath, buf);
  }
  return outPath;
}

async function main() {
  const args = parseArgs(process.argv);
  if (args.help || (!args.url && !args.file)) {
    help();
    process.exit(0);
  }

  const asSvg = !!args.svg;
  const outGiven = args.out;
  const opts = args;

  const outputs = [];

  if (args.file) {
    const filePath = path.resolve(process.cwd(), String(args.file));
    if (!fs.existsSync(filePath)) {
      console.error('Arquivo não encontrado:', filePath);
      process.exit(1);
    }
    const lines = fs.readFileSync(filePath, 'utf-8').split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
      const url = lines[i];
      const baseName = slugFromUrl(url) || `qrcode_${i+1}`;
      const ext = asSvg ? '.svg' : '.png';
      const outPath = path.resolve(process.cwd(), outGiven || path.join('out', `${baseName}${ext}`));
      try {
        const p = await generateOne(url, outPath, asSvg, opts);
        outputs.push(p);
        console.log('✅ Gerado:', p);
      } catch (e) {
        console.error('❌ Erro ao gerar para', url, '-', e.message);
      }
    }
  } else if (args.url) {
    const url = String(args.url);
    const baseName = slugFromUrl(url);
    const ext = asSvg ? '.svg' : '.png';
    const outPath = path.resolve(process.cwd(), outGiven || path.join('out', `${baseName}${ext}`));
    try {
      const p = await generateOne(url, outPath, asSvg, opts);
      outputs.push(p);
      console.log('✅ Gerado:', p);
    } catch (e) {
      console.error('❌ Erro:', e.message);
      process.exit(1);
    }
  }

  if (outputs.length) {
    console.log('\nArquivos criados:\n - ' + outputs.join('\n - '));
  }
}

main().catch(err => {
  console.error('Erro inesperado:', err);
  process.exit(1);
});
