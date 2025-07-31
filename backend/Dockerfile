# 1) Builder stage: fetch, compile & rename
FROM rust:1.88 AS builder

# Give Cargo more time & retries on slow networks
ENV CARGO_HTTP_TIMEOUT=600 \
    CARGO_NET_RETRY=5

WORKDIR /usr/src/app

# 1a) Copy just the manifests and main.rs so `cargo fetch` sees a target
COPY Cargo.toml Cargo.lock ./
COPY src/main.rs src/main.rs

# 1b) Fetch deps (cached unless manifest or main.rs changes)
RUN cargo fetch

# 1c) Copy all source, build release, then rename the binary
COPY . .
RUN cargo build --release \
 && mv target/release/backend target/release/levwork-backend

# 2) Runtime stage: tiny image with only the renamed binary + .env
FROM rust:1.88-slim

WORKDIR /usr/src/app

# bring in just the renamed binary
COPY --from=builder /usr/src/app/target/release/levwork-backend .

# bring in your .env
COPY .env .

# your existing CMD works unchanged:
CMD ["./levwork-backend"]
