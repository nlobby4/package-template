#!/usr/bin/env bash

# --------------------------------------------------
# Smoke test for the built package.
#
# Verifies that the ESM and/or CJS builds are importable and export at least
# one symbol after a production build.
#
# Usage:
#
# npm run build && bash scripts/linux/package/smoke.sh
# --------------------------------------------------

set -euo pipefail

echo "Running smoke test..."

# --------------------------
# Setup
# --------------------------

# Load dependent scripts
. "$(dirname "${BASH_SOURCE[0]}")/../utils/variables.sh"
. "$(dirname "${BASH_SOURCE[0]}")/../utils/utils.sh"

# --------------------------
# Pre-flight checks
# --------------------------

check_project_root
check_command node

if [ ! -d "dist" ]; then
  echo "$WARN No dist directory found, skipping smoke test"
  exit 0
fi

has_esm="false"
has_cjs="false"

if [ -f "dist/index.mjs" ]; then
  has_esm="true"
fi

if [ -f "dist/index.cjs" ]; then
  has_cjs="true"
fi

if [ "$has_esm" != "true" ] && [ "$has_cjs" != "true" ]; then
  echo "$ERROR No dist/index.mjs or dist/index.cjs found" >&2
  exit 1
fi

# --------------------------
# Smoke tests
# --------------------------

if [ "$has_esm" = "true" ]; then
  node --input-type=module << 'EOF'
import * as esm from "./dist/index.mjs";
const keys = Object.keys(esm);
if (keys.length === 0) {
  console.error("ESM: no exports found");
  process.exit(1);
}
console.log("ESM OK:", keys);
EOF
else
  echo "$INFO dist/index.mjs not found, skipping ESM smoke test"
fi

if [ "$has_cjs" = "true" ]; then
  node --eval "
const cjs = require('./dist/index.cjs');
const keys = Object.keys(cjs);
if (keys.length === 0) {
  console.error('CJS: no exports found');
  process.exit(1);
}
console.log('CJS OK:', keys);
"
else
  echo "$INFO dist/index.cjs not found, skipping CJS smoke test"
fi

echo "$OK Smoke test passed"
