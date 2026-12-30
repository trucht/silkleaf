#!/bin/sh
# Sample the current terminal palette without changing any settings.
printf 'Silkleaf   ANSI   0–7  /  8–15\n'
for base in 30 90; do
  for offset in 0 1 2 3 4 5 6 7; do
    printf '\033[%sm  Aa ▆▆\033[0m' "$((base + offset))"
  done
  printf '\n'
done
printf '\033[32m+ added\033[0m   \033[33m~ changed\033[0m   \033[31m- deleted\033[0m\n'
