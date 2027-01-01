#!/bin/sh
# Read the packaged styles into an isolated, short-lived server on the CI runner.
set -eu
work=$(mktemp -d)
sock="$work/server"
cleanup() {
  tmux -S "$sock" kill-server 2>/dev/null || true
  rm -rf "$work"
}
trap cleanup EXIT
unset TMUX
export TERM=xterm-256color
version=$(node -p "require('./package.json').version")
unzip -q "release/v$version/Silkleaf-tmux.zip" -d "$work"
tmux -S "$sock" -f /dev/null new-session -d -s silkcheck 'sleep 45'
normalize() {
  printf '%s\n' "$1" | tr ',' '\n' | tr '[:upper:]' '[:lower:]' | sort
}
for mode in glow blush hush; do
  file="$work/silkleaf-$mode.conf"
  tmux -S "$sock" source-file "$file"
  style=$(tmux -S "$sock" show-options -gv status-style)
  expected=$(sed -n 's/^set -g status-style "\(.*\)"$/\1/p' "$file")
  test -n "$style"
  test "$(normalize "$style")" = "$(normalize "$expected")"
  echo "tmux $mode OK"
done
