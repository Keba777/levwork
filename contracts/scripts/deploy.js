const fs = require('fs');
const path = require('path');
const dotenvPath = path.resolve(__dirname, "../backend/.env");

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contract with account:", deployer.address);

  const JobContract = await ethers.getContractFactory("JobContract");
  const jobContract = await JobContract.deploy();

  const contractAddress = await jobContract.getAddress();

  console.log("JobContract deployed to:", contractAddress);

  let envContent = "";

  try {
    envContent = fs.existsSync(dotenvPath)
      ? fs.readFileSync(dotenvPath, "utf8")
      : "";
  } catch (err) {
    console.warn("Failed to read .env file, creating new one...");
  }

  const envLines = envContent.split("\n").filter(Boolean);
  let found = false;

  const newLines = envLines.map((line) => {
    if (line.startsWith("JOB_CONTRACT_ADDRESS_LOCALHOST=")) {
      found = true;
      return `JOB_CONTRACT_ADDRESS_LOCALHOST=${contractAddress}`;
    }
    return line;
  });

  if (!found) {
    newLines.push(`JOB_CONTRACT_ADDRESS_LOCALHOST=${contractAddress}`);
  }

  fs.writeFileSync(dotenvPath, newLines.join("\n") + "\n");
  console.log(`✅ Contract address written to .env: ${dotenvPath}`);
}

main().catch((error) => {
  console.error("❌ Deployment failed:", error);
  process.exitCode = 1;
});
