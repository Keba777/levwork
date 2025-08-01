use ethers::prelude::*;
use ethers::providers::{Provider, Http};
use ethers::contract::Contract;
use std::sync::Arc;
use std::env;
use once_cell::sync::Lazy;
use std::str::FromStr;
use std::time::Duration;
use serde_json::Value;
use std::fs;

use anyhow::{Result, bail};

// Load RPC URLs from .env
static LOCALHOST_RPC_URL: Lazy<String> = Lazy::new(|| {
    env::var("LOCALHOST_RPC_URL").expect("LOCALHOST_RPC_URL must be set")
});
static ETHEREUM_RPC_URL: Lazy<String> = Lazy::new(|| {
    env::var("ETHEREUM_RPC_URL").expect("ETHEREUM_RPC_URL must be set")
});
static POLYGON_RPC_URL: Lazy<String> = Lazy::new(|| {
    env::var("POLYGON_RPC_URL").expect("POLYGON_RPC_URL must be set")
});
static ARBITRUM_RPC_URL: Lazy<String> = Lazy::new(|| {
    env::var("ARBITRUM_RPC_URL").expect("ARBITRUM_RPC_URL must be set")
});

// Load contract addresses from .env
static JOB_CONTRACT_ADDRESS_LOCALHOST: Lazy<Address> = Lazy::new(|| {
    Address::from_str(&env::var("JOB_CONTRACT_ADDRESS_LOCALHOST").expect("Missing JOB_CONTRACT_ADDRESS_LOCALHOST")).unwrap()
});
static JOB_CONTRACT_ADDRESS_ETHEREUM: Lazy<Address> = Lazy::new(||
