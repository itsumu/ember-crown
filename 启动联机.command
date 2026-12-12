#!/bin/zsh
set -eu
cd "${0:A:h}"
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
export PORT="${PORT:-4183}"
address="http://localhost:$PORT/"
if curl --noproxy '*' --silent --max-time 2 "$address" | grep -Fq '烬冠之巅 · Ember Crown'; then
  print "联机服务正在运行，打开 $address"
  open "$address"
  exit 0
fi
if ! command -v node >/dev/null; then
  print "联机需要 Node.js 22 或更高版本。也可直接打开 dist/ember-crown.html 单人游玩。"
  exit 1
fi
if [[ ! -f node_modules/three/build/three.module.js || ! -f node_modules/ws/index.js ]]; then
  npm ci --omit=dev
fi
(
  for i in {1..25}; do
    if curl --noproxy '*' --silent --max-time 1 "$address" | grep -Fq '烬冠之巅 · Ember Crown'; then
      open "$address"
      break
    fi
    sleep .25
  done
) &
print "请保持此窗口开启。按 Control + C 可停止联机。"
exec node server.mjs
