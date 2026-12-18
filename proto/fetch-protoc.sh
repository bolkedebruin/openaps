#!/bin/sh
#
# fetch-protoc.sh VERSION DEST: download the protoc release that generates
# wire/*.pb.go and unpack it into DEST (DEST/bin/protoc). The archive's
# SHA-256 must match the table below; a version without entries is refused.

set -eu

VERSION="$1"
DEST="$2"

case "$(uname -s)-$(uname -m)" in
    Linux-x86_64)               PLATFORM=linux-x86_64 ;;
    Linux-aarch64|Linux-arm64)  PLATFORM=linux-aarch_64 ;;
    Darwin-arm64)               PLATFORM=osx-aarch_64 ;;
    Darwin-x86_64)              PLATFORM=osx-x86_64 ;;
    *) echo "fetch-protoc: no pinned protoc for $(uname -s)-$(uname -m)" >&2; exit 1 ;;
esac

# Digests as published on the GitHub release.
case "$VERSION-$PLATFORM" in
    37.1-linux-x86_64)   SHA256=46f17ec11a31c78aee697c1e588924b8a3c85d72ffbd10690f6b617a331e4bd8 ;;
    37.1-linux-aarch_64) SHA256=9a7af4dd2e1fbfd72d84cf8c98733198d0aae28966871e57dca5e90236cc7462 ;;
    37.1-osx-aarch_64)   SHA256=54960dc0dd71d714d653ec2050bd3f3b0e8393f4c3f174dffc89445e5cee601f ;;
    37.1-osx-x86_64)     SHA256=47eb86a5ea0eed207916b81534774ab046036a66c2678cc3c2310c41cda9c2ed ;;
    *) echo "fetch-protoc: no checksum for protoc $VERSION on $PLATFORM" >&2; exit 1 ;;
esac

ZIP="protoc-$VERSION-$PLATFORM.zip"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

curl -fsSL --connect-timeout 10 --max-time 120 -o "$WORK/$ZIP" \
    "https://github.com/protocolbuffers/protobuf/releases/download/v$VERSION/$ZIP"

if command -v sha256sum >/dev/null 2>&1; then
    got=$(sha256sum "$WORK/$ZIP" | awk '{print $1}')
else
    got=$(shasum -a 256 "$WORK/$ZIP" | awk '{print $1}')
fi
if [ "$got" != "$SHA256" ]; then
    echo "fetch-protoc: $ZIP has SHA-256 $got, want $SHA256" >&2
    exit 1
fi

unzip -q "$WORK/$ZIP" -d "$WORK/out"
rm -rf "$DEST"
mkdir -p "$(dirname "$DEST")"
mv "$WORK/out" "$DEST"
