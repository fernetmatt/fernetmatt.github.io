#!/bin/sh
# Start the site locally with Jekyll inside Docker.
# Usage: ./serve.sh [port]     (default port: 4000)
# Open http://localhost:<port> when the log shows "Server running".
set -e

PORT="${1:-4000}"
IMAGE="ruby:3.3"
NAME="fernetmatt-jekyll"
GEMS="fernetmatt-jekyll-gems"   # Docker volume, keeps installed gems between runs
cd "$(dirname "$0")"

if ! docker info >/dev/null 2>&1; then
  echo "Docker is not running. Start Docker Desktop, then try again." >&2
  exit 1
fi

# Remove an old container with the same name, if one exists.
docker rm -f "$NAME" >/dev/null 2>&1 || true

# Use an interactive terminal only when there is one (Ctrl+C stops the server).
TTY=""
[ -t 0 ] && TTY="-it"

exec docker run --rm $TTY \
  --name "$NAME" \
  -p "$PORT:4000" -p 35729:35729 \
  -v "$PWD:/site" -w /site \
  -v "$GEMS:/usr/local/bundle" \
  "$IMAGE" \
  sh -c 'bundle install --quiet && bundle exec jekyll serve --host 0.0.0.0 --livereload --force_polling --drafts'
