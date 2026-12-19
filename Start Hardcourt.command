#!/bin/zsh
cd "${0:A:h}" || exit 1
nodebin=$(command -v node)
if [[ -z "$nodebin" ]]; then nodebin='/Applications/ChatGPT.app/Contents/Resources/node'; fi
if [[ ! -x "$nodebin" ]]; then echo 'Install Node 24 to run Hardcourt.'; exit 1; fi
if [[ ! -d node_modules/ws ]]; then npm ci --ignore-scripts || exit 1; fi
echo "Open http://127.0.0.1:8787 in your browser. Keep this window open."
exec "$nodebin" server.cjs
