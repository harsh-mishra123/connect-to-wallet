import "dotenv/config";
import { ethers } from "ethers";
import fs from "fs";

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

const contractJson = JSON.parse(fs.readFileSync("Greeter.json", "utf8"));

async function main() {
	const factory = new ethers.ContractFactory(
		contractJson.abi,
		contractJson.evm.bytecode.object,
		wallet
	);

	console.log("⏳ Deploying...");
	const contract = await factory.deploy("Hello from ethers!");
	await contract.waitForDeployment();

	console.log("✅ Contract deployed at:", await contract.getAddress());
}

main().catch(console.error);
