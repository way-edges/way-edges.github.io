#!/usr/bin/env bash
# Builds the latest release at / and master at /master/ into ./out
# usage: build.sh <way-edges checkout> <release tag> [master ref]
set -euo pipefail

repo=$(realpath "$1")
release=$2
master=${3:-origin/master}
cd "$(dirname "$0")"

build() { # <git ref> <label> <base path>
  BASE_PATH=$3 node content/sync.mjs "$repo" "$1"
  BASE_PATH=$3 NEXT_PUBLIC_DOC_VERSION=$2 NEXT_PUBLIC_RELEASE=$release bun run build
}

rm -rf out out-master
build "$master" master /master
mv out out-master
build "$release" "$release" ""
mv out-master out/master
