#!/bin/zsh
cd "${0:A:h}" || exit 1
url=http://127.0.0.1:5173/
if curl -fs --max-time 2 "$url" | grep -q '<title>Shop_ot_bob'; then
  open "$url"
else
  npm run dev -- --host 127.0.0.1 --open
fi
