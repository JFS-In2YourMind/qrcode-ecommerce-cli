# QR Code E-commerce (CLI)

Gerador de **QR Codes** em **Node.js** para links de produtos, rodando direto no **terminal**.  
Cria **PNG** e/ou **SVG** e mostra **prévia em ASCII** no console.

> Baseado no desafio DIO — projeto QRCode. Usei bibliotecas `qrcode` e `qrcode-terminal`.

## 🚀 Como começar
```bash
git clone https://github.com/JFS-In2YourMind/qrcode-ecommerce-cli.git
cd qrcode-ecommerce-cli
npm install
npm start -- --help
```

## ▶️ Exemplos
Gerar PNG (padrão) na pasta `out/`:
```bash
node src/index.js --url "https://minhaloja.com/p/123" --out out/qrcode-produto.png
```

Gerar **SVG**:
```bash
node src/index.js --url "https://minhaloja.com/p/123" --svg --out out/produto.svg
```

Prévia no terminal (ASCII) + PNG:
```bash
node src/index.js --url "https://minhaloja.com/p/123" --preview
```

Cores personalizadas (fundo claro, pontos escuros):
```bash
node src/index.js --url "https://minhaloja.com/p/123" --dark "#0F172A" --light "#FFFFFF"
```

Lote por arquivo texto (1 URL por linha):
```bash
node src/index.js --file ./urls.txt --svg
```

## 🔧 Opções
```
--url <string>       URL do produto (obrigatória, exceto com --file)
--file <path>        Arquivo com várias URLs (uma por linha)
--out <path>         Caminho do arquivo de saída (PNG ou SVG). Padrão: out/<timestamp>.png
--svg                Gera SVG ao invés de PNG
--preview            Mostra QR em ASCII no terminal
--margin <num>       Margem (pontos). Padrão: 2
--scale <num>        Escala (PNG). Padrão: 8
--dark <hex>         Cor dos pontos (ex.: "#000000")
--light <hex>        Cor do fundo (ex.: "#FFFFFF")
```

## 📁 Estrutura
```
qrcode-cli/
├─ src/
│  └─ index.js
├─ .gitignore
├─ package.json
└─ README.md
```

## 📝 Observações
- Validação simples de URL (precisa iniciar com http/https).
- Pasta `out/` é criada automaticamente se não existir.
- Em modo **lote** (`--file`), o nome do arquivo usa o slug da URL ou um índice incremental.

_Gerado em 2025-09-16_
