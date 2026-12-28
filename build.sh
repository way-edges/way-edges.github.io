#!/usr/bin/env bash
# usage: build.sh <way-edges checkout> <release tag>
set -euo pipefail

repo=$(realpath "$1")
release=$2
cd "$(dirname "$0")"
root=$PWD
rm -rf build out

# build_book <git ref> <label> <site url> <output dir> <link to the other version>
build_book() {
  local dir=$root/build/$2
  mkdir -p "$dir"
  git -C "$repo" archive "$1" doc | tar x -C "$dir"
  mv "$dir/doc" "$dir/src"
  rm -rf "$dir/src/notes"
  for f in README.md SUMMARY.md; do
    [ -e "$dir/src/$f" ] || cp "fallback/$f" "$dir/src/$f"
  done
  # mdBook renders README.md as index.html but doesn't rewrite links to it
  find "$dir/src" -name '*.md' ! -name SUMMARY.md -exec sed -i 's/README\.md)/index.html)/g' {} +
  printf '\n> This documents **%s**. %s\n' "$2" "$5" >>"$dir/src/README.md"
  cp book.toml "$dir/book.toml"
  [ "$3" != / ] || cat redirects.toml >>"$dir/book.toml"
  MDBOOK_BOOK__TITLE="way-edges $2" MDBOOK_OUTPUT__HTML__SITE_URL="$3" \
    mdbook build "$dir" --dest-dir "$4"
}

build_book "$release" "$release" / "$root/out" \
  'Using the `-git` package? Read the [master docs](https://way-edges.github.io/master/).'
build_book HEAD master /master/ "$root/out/master" \
  'It may describe unreleased changes; see the [latest release docs](https://way-edges.github.io/).'
