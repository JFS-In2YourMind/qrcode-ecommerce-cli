Projeto desenvolvido em Node.js para geração de QR Codes personalizados diretamente no terminal.
Permite criar QR Codes de links de produtos, facilitando o acesso a páginas de venda online.

 Como usar
git clone https://github.com/JFS-In2YourMind/qrcode-ecommerce-cli.git
cd qrcode-ecommerce-cli
npm install
npm start -- --help

Exemplos
# Gerar PNG
node src/index.js --url "https://minhaloja.com/p/123" --out out/produto.png

# Gerar SVG
node src/index.js --url "https://minhaloja.com/p/123" --svg

# Prévia no terminal (ASCII)
node src/index.js --url "https://minhaloja.com/p/123" --preview

🛠️ Tecnologias

Node.js

qrcode

qrcode-terminal

 Objetivo

Este projeto faz parte de um desafio da DIO para praticar Node.js e criar ferramentas úteis em linha de comando.
