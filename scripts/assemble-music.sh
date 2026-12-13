#!/bin/sh
set -eu

export LC_ALL=C
mkdir -p public/music
work_dir=$(mktemp -d public/music/.assemble.XXXXXX)
trap 'rm -rf -- "$work_dir"' EXIT

for recording in californication wonderwall; do
  cat "media/music/$recording.part-"* > "$work_dir/$recording.mp4"
done

(cd "$work_dir" && shasum -a 256 -c ../../../media/music/SHA256SUMS)
mv "$work_dir/"*.mp4 public/music/
