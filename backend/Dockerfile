# 1) Builder stage: fetch, compile & rename
FROM rust:1.88 AS builder

# Give Cargo more time & retries on slow networks
ENV CARGO_HTTP_TIMEOUT=600 \
    CARGO_NET_RETRY=5

WORKDIR /usr/src/app

# Ensure DATABASE_URL is available for sqlx macros at compile time
ARG DATABASE_URLK
ENV DATABASE_URL=${DATABASE_URL}

# Install sqlx-cli with only the Postgres driver (no chrono here)
RUN cargo install sqlx-cli --no-default-features --features postgres

# Copy manifests and main.rs to prime the build cache
COPY Cargo.toml Cargo.lock ./
COPY src/main.rs src/main.rs

# Fetch dependencies (cached unless manifests or main.rs change)
RUN cargo fetch

# Copy the rest of the source tree
COPY . .

# Optionally: generate sqlx metadata for offline mode
# RUN sqlx prepare -- --lib

# Build in release mode and rename the binary
RUN cargo build --release \
    && mv target/release/backend target/release/levwork-backend

# 2) Runtime stage: tiny image with only the renamed binary + .env
FROM rust:1.88-slim

WORKDIR /usr/src/app

# Copy the compiled backend binary
COPY --from=builder /usr/src/app/target/release/levwork-backend .

# Copy your environment file (make sure it contains DATABASE_URL)
COPY .env .

# If your binary needs system libraries (e.g. libssl), install them here:
# RUN apt-get update && apt-get install -y libssl-dev && rm -rf /var/lib/apt/lists/*

# Entrypoint
CMD ["./levwork-backend"]
