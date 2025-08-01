const fs = require('fs');
const dotenvPath = "../backend/.env"; 

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contract with account:", deployer.address);

  const JobContract = await ethers.getContractFactory("JobContract");
  const jobContract = await JobContract.deploy();

  const contractAddress = await jobContract.getAddress();

  console.log("JobContract deployed to:", contractAddress);

  // Append or update .env
  let env = fs.readFileSync(dotenvPath, "utf8");
  env = env.replace(/JOB_CONTRACT_ADDRESS_LOCALHOST=.*/g, `JOB_CONTRACT_ADDRESS_LOCALHOST=${contractAddress}`);
  if (!env.includes("JOB_CONTRACT_ADDRESS_LOCALHOST")) {
    env += `\nJOB_CONTRACT_ADDRESS_LOCALHOST=${contractAddress}`;
  }
  fs.writeFileSync(dotenvPath, env);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
