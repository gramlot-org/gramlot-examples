ARG NODE_IMAGE=gramlot-gallery-node:local
FROM ${NODE_IMAGE} AS node
FROM rust:slim-trixie AS rust-base
RUN apt-get update && apt-get install -y --no-install-recommends libsqlite3-dev && rm -rf /var/lib/apt/lists/*

FROM rust-base AS build
COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY source/ /src/
ENV GRAMLOT_JS=/src/gramlot/core/js GRAMLOT_EXAMPLES=/src/gramlot/examples GRAMLOT_GALLERY_CATALOG=/src/prepared/catalog.json GRAMLOT_GALLERY_ROUTES=/src/prepared/routes.rs
WORKDIR /src/gramlot/gramlot-rust-server/gallery
RUN --mount=type=cache,target=/usr/local/cargo/registry --mount=type=cache,target=/target \
    expected=$(sed -n 's/^version = "\([^"]*\)".*/\1/p' /src/asqueel/asqueel-rs/Cargo.toml | head -1) && \
    cargo tree --depth 1 --prefix none | grep -Fx "asqueel v$expected" && \
    cargo build --locked --jobs 1 --target-dir /target && cp /target/debug/gramlot-rust-gallery /tmp/gallery && strip /tmp/gallery

FROM rust-base
COPY --from=build /tmp/gallery /usr/local/bin/gramlot-gallery
COPY --chmod=755 rust-entrypoint.sh /usr/local/bin/gallery-start
COPY runtime/ /opt/gallery/
ENV HOST=0.0.0.0 PORT=8080
USER 1000
EXPOSE 8080
ENTRYPOINT ["gallery-start"]
