#!/bin/sh
# Start the simulator on Linux or macOS (builds the server with cargo), then open http://localhost:8000
cd "$(dirname "$0")"
exec cargo run --release --manifest-path server/Cargo.toml -- serve "$@"
