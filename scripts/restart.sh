#!/bin/zsh
# Rebuild and (re)start the production preview on :3039.
cd "$(dirname "$0")/.." || exit 1
pid=$(lsof -ti tcp:3039 -sTCP:LISTEN); [ -n "$pid" ] && kill $pid
npm run build >.next/build.log 2>&1 || { tail -30 .next/build.log; exit 1; }
nohup npm start >/dev/null 2>&1 &
sleep 2; echo "running on http://localhost:3039"
