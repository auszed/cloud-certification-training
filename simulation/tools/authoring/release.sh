#!/bin/sh
# Check, import, test and open one microcredential, and commit each step.
# Usage: sh release.sh <cert> <track folder> "<Name>"
set -e
cert=$1; dir=work/$2; name=$3
run="uv run --no-project"
$run labs.py "$cert" "$dir"/*.lab
$run refs.py "$dir"/*.lab
$run review.py "$cert" "$2" $(ls "$dir"/*.pj | xargs -n1 basename | sed 's/\.pj$//')
$run ship.py "$cert" "$name" "$dir"/*.lab
$run ship.py "$cert" "$name" "$dir"/*.pj
$run --with playwright labtest.py "$cert"
$run micro.py ready "$cert"
cd ../..
uv run tools/validate.py --cert "$cert"
cd ..
git add simulation
git commit -qm "$name microcredential is ready

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
git log --oneline -3
