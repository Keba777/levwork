use ethers::abi::Abi;
use ethers::contract::Contract;
use ethers::prelude::*;
use ethers::providers::{Http, Provider};
use once_cell::sync::Lazy;
use std::env;
use std::fs;
use std::str::FromStr;
use std::sync::Arc;
use std::time::Duration;

use anyhow::{bail, Result};

// Load RPC URLs from .env
static LOCALHOST_RPC_URL: Lazy<String> =
    Lazy::new(|| env::var("LOCALHOST_RPC_URL").expect("LOCALHOST_RPC_URL must be set"));
static ETHEREUM_RPC_URL: Lazy<String> =
    Lazy::new(|| env::var("ETHEREUM_RPC_URL").expect("ETHEREUM_RPC_URL must be set"));
static POLYGON_RPC_URL: Lazy<String> =
    Lazy::new(|| env::var("POLYGON_RPC_URL").expect("POLYGON_RPC_URL must be set"));
static ARBITRUM_RPC_URL: Lazy<String> =
    Lazy::new(|| env::var("ARBITRUM_RPC_URL").expect("ARBITRUM_RPC_URL must be set"));

// Load contract addresses from .env
static JOB_CONTRACT_ADDRESS_LOCALHOST: Lazy<Address> = Lazy::new(|| {
    Address::from_str(
        &env::var("JOB_CONTRACT_ADDRESS_LOCALHOST")
            .expect("Missing JOB_CONTRACT_ADDRESS_LOCALHOST"),
    )
    .unwrap()
});
static JOB_CONTRACT_ADDRESS_ETHEREUM: Lazy<Address> = Lazy::new(|| {
    Address::from_str(
        &env::var("JOB_CONTRACT_ADDRESS_ETHEREUM").expect("Missing JOB_CONTRACT_ADDRESS_ETHEREUM"),
    )
    .unwrap()
});
static JOB_CONTRACT_ADDRESS_POLYGON: Lazy<Address> = Lazy::new(|| {
    Address::from_str(
        &env::var("JOB_CONTRACT_ADDRESS_POLYGON").expect("Missing JOB_CONTRACT_ADDRESS_POLYGON"),
    )
    .unwrap()
});
static JOB_CONTRACT_ADDRESS_ARBITRUM: Lazy<Address> = Lazy::new(|| {
    Address::from_str(
        &env::var("JOB_CONTRACT_ADDRESS_ARBITRUM").expect("Missing JOB_CONTRACT_ADDRESS_ARBITRUM"),
    )
    .unwrap()
});

/// Load the ABI from a local JSON file and parse into ethers::abi::Abi
fn load_abi() -> Result<Abi> {
    let abi_path = "src/contracts/JobContract.json"; // 🔧 correct path
    let abi_str = fs::read_to_string(abi_path)?;
    let abi = serde_json::from_str::<Abi>(&abi_str)?;
    Ok(abi)
}

/// Connect to the provider and contract based on chain name
async fn connect_to_contract(
    chain: &str,
) -> Result<(Contract<Provider<Http>>, Arc<Provider<Http>>)> {
    let (rpc_url, address) = match chain {
        "localhost" => (LOCALHOST_RPC_URL.clone(), *JOB_CONTRACT_ADDRESS_LOCALHOST),
        "ethereum" => (ETHEREUM_RPC_URL.clone(), *JOB_CONTRACT_ADDRESS_ETHEREUM),
        "polygon" => (POLYGON_RPC_URL.clone(), *JOB_CONTRACT_ADDRESS_POLYGON),
        "arbitrum" => (ARBITRUM_RPC_URL.clone(), *JOB_CONTRACT_ADDRESS_ARBITRUM),
        _ => bail!("Unsupported chain"),
    };

    let provider =
        Provider::<Http>::try_from(rpc_url.clone())?.interval(Duration::from_millis(2000));
    let provider = Arc::new(provider);

    let abi = load_abi()?;
    let contract = Contract::new(address, abi, provider.clone());

    Ok((contract, provider))
}

/// Get job count from the smart contract
pub async fn get_job_count(chain: &str) -> Result<u64> {
    let (contract, _) = connect_to_contract(chain).await?;
    let count: U256 = contract
        .method::<(), U256>("getJobCount", ())?
        .call()
        .await?;
    Ok(count.as_u64())
}
