#!/bin/sh
# Fails while the template's starter page is still in the project: any file
# that holds the starter marker, outside docs (*.md), tools, and build output.
# The project's AGENTS.md says when to run it; Studio runs the same search
# when the agent ends.
set -eu

marker="laziness:starter"
cd "$(dirname "$0")/.."

set +e
found=$(grep -rIlFs --exclude='*.md' \
	--exclude-dir=.git --exclude-dir=node_modules --exclude-dir=.cache \
	--exclude-dir=.laziness --exclude-dir=.claude --exclude-dir=.agents \
	--exclude-dir=.output --exclude-dir=.nitro --exclude-dir=.tanstack \
	--exclude-dir=.vinxi --exclude-dir=.next --exclude-dir=.vercel \
	--exclude-dir=.netlify --exclude-dir=.wrangler \
	--exclude-dir=.content-collections \
	-- "$marker" .)
status=$?
set -e
# Build output at the root only: a folder named so deeper down is source.
found=$(printf '%s\n' "$found" | grep -Ev '^\./(out|build|dist|coverage)/' || true)

# The marker wins over any other answer: a folder grep could not read must
# not hide a starter page it did find.
if [ -n "$found" ]; then
	echo "The template's starter page is still here. Build the project's own home page in its place, as AGENTS.md says (\"The starter page\"):"
	echo "$found"
	exit 1
fi
if [ "$status" -gt 1 ]; then
	echo "check-starter: could not search the project" >&2
	exit 2
fi
echo "check-starter: the starter page is gone"
