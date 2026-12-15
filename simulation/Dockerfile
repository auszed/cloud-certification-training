# The simulator in one container: the Rust server serves both the API (SQLite) and the site.

FROM rust:1-slim-trixie AS build
WORKDIR /src
COPY server/ .
RUN --mount=type=cache,target=/usr/local/cargo/registry \
    --mount=type=cache,target=/src/target \
    cargo build --release && cp target/release/sim /sim

FROM debian:trixie-slim
WORKDIR /app
COPY --from=build /sim /usr/local/bin/sim
COPY index.html style.css ./
COPY js/ js/
COPY assets/ assets/
COPY video/ video/
COPY data/content.db data/content.db
EXPOSE 8000
CMD ["sim", "serve", "--host", "0.0.0.0", "--progress", "/progress/progress.db"]
