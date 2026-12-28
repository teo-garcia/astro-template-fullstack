#!/usr/bin/env bash

set -euo pipefail

image=${1:?container image is required}
scratch=$(mktemp -d)
container=

# Invoked by the EXIT trap.
# shellcheck disable=SC2329
cleanup() {
  if [[ -n "$container" ]]; then
    docker rm --force "$container" >/dev/null 2>&1 || true
  fi
  rm -rf -- "$scratch"
}

trap cleanup EXIT

container=$(docker run --detach --publish 127.0.0.1::3000 "$image")
base_url=http://$(docker port "$container" 3000/tcp)

for ((attempt = 1; attempt <= 30; attempt++)); do
  if curl --fail --silent --max-time 2 "$base_url/api/health" >/dev/null; then
    break
  fi
  if ((attempt == 30)); then
    docker logs "$container"
    exit 1
  fi
  sleep 1
done

fail() {
  printf '%s\n' "$*" >&2
  exit 1
}

check_response() {
  local path=$1 expected_status=$2 mime=$3 status header
  status=$(curl --silent --show-error --max-time 5 --dump-header "$scratch/headers" \
    --output "$scratch/body" --write-out '%{http_code}' "$base_url$path")

  [[ "$status" == "$expected_status" ]] || fail "$path returned HTTP $status, expected $expected_status"
  grep -Eiq "^Content-Type:[[:space:]]*$mime([[:space:]]*;|[[:space:]]*$)" "$scratch/headers" \
    || fail "$path is missing Content-Type $mime"

  for header in Content-Security-Policy Cross-Origin-Opener-Policy Permissions-Policy \
    Referrer-Policy X-Content-Type-Options X-Frame-Options; do
    grep -Eiq "^$header:[[:space:]]*[^[:space:]]" "$scratch/headers" \
      || fail "$path is missing $header"
  done
}

check_response / 200 text/html
grep -Eq '<title>[^<]+[|] Home</title>' "$scratch/body" || fail 'Home page title is missing'

check_response /api/health 200 application/json
jq -e '.status == "ok" and (.timestamp | type == "string" and length > 0) and (.version | type == "string" and length > 0)' \
  "$scratch/body" >/dev/null || fail 'Health JSON is invalid'

check_response /missing-page 404 text/html
grep -Eq '<title>[^<]+[|] Page not found</title>' "$scratch/body" || fail 'Custom 404 page title is missing'

check_response /favicon.svg 200 'image/svg[+]xml'
grep -Fq '<svg' "$scratch/body" || fail 'Favicon SVG is missing'

