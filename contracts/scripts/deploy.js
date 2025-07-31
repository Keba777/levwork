async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contract with account:", deployer.address);

  const JobContract = await ethers.getContractFactory("JobContract");
  const jobContract = await JobContract.deploy(); // No need to await .deployed()

  console.log("JobContract deployed to:", await jobContract.getAddress()); // v6 uses getAddress()
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
