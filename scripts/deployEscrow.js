const { ethers } = require("hardhat");

const USDC_ADDRESS = "0x3600000000000000000000000000000000000000";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with:", deployer.address);

  const Escrow = await ethers.getContractFactory("Escrow");
  const contract = await Escrow.deploy(USDC_ADDRESS);
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  console.log("Escrow deployed to:", address);
  console.log("\nAdd this to your frontend .env.local:");
  console.log(`NEXT_PUBLIC_ESCROW_CONTRACT_ADDRESS=${address}`);
  console.log("\nVerify on ArcScan:");
  console.log(`https://testnet.arcscan.app/address/${address}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
