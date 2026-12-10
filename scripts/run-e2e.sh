#!/usr/bin/env bash
# Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
# SPDX-License-Identifier: Apache-2.0
#
# Installs @aws/amazon-location-utilities-auth-helper (plus the AWS SDK clients
# used by the e2e suite) into an isolated tmp directory, then runs the Node
# built-in test runner against it.
#
# Usage: scripts/run-e2e.sh [package-spec] [node --test options...]
#   package-spec defaults to the latest published version. Pass an exact
#   version (e.g. @aws/amazon-location-utilities-auth-helper@1.3.3) or the path
#   to an `npm pack` tarball to test that instead. Any further arguments go to
#   `node --test`, e.g. --test-name-pattern=withAPIKey to run a subset.
#
# The test file is copied into the tmp directory because ES module imports
# ignore NODE_PATH: bare specifiers resolve only from node_modules folders
# above the importing file.

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PACKAGE_SPEC="${1:-@aws/amazon-location-utilities-auth-helper@latest}"
shift || true

# Resolve a local tarball path before changing directory.
if [[ -f "$PACKAGE_SPEC" ]]; then
  PACKAGE_SPEC="$(cd "$(dirname "$PACKAGE_SPEC")" && pwd)/$(basename "$PACKAGE_SPEC")"
fi

TMP_DIR="$(mktemp -d -t auth-helper-e2e-XXXXXXXX)"
trap 'rm -rf "$TMP_DIR"' EXIT

echo "Installing $PACKAGE_SPEC into $TMP_DIR"
(
  cd "$TMP_DIR"
  npm init -y >/dev/null
  # --ignore-scripts: no dependency install script runs in a job that may
  # hold test credentials.
  npm install --silent --no-audit --no-fund --ignore-scripts \
    "$PACKAGE_SPEC" \
    @aws-sdk/client-geo-maps@latest \
    @aws-sdk/client-geo-places@latest \
    @aws-sdk/client-geo-routes@latest \
    @aws-sdk/client-location@latest
)

INSTALLED_VERSION="$(node -p "require('$TMP_DIR/node_modules/@aws/amazon-location-utilities-auth-helper/package.json').version")"
echo "Testing @aws/amazon-location-utilities-auth-helper@$INSTALLED_VERSION on Node.js $(node --version)"

cp "$REPO_ROOT/e2e/authHelper.e2e.mjs" "$TMP_DIR/"
# --test-force-exit: the Cognito credential provider's internal client keeps
# keep-alive sockets open, which would otherwise stop the process from exiting
# after the tests finish. Needs Node.js 22 or later.
node --test --test-force-exit "$@" "$TMP_DIR/authHelper.e2e.mjs"
