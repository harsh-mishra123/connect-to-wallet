import "dotenv/config";
import { ethers } from "ethers";
import fs from "fs";

const CONTRACT_ADDRESS = "0xeE1e9B4ead0AFeBc06a30606e8E8E6498195e21a";
const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

const contractJson = JSON.parse(fs.readFileSync("Greeter.json", "utf8"));
const contract = new ethers.Contract(CONTRACT_ADDRESS, contractJson.abi, wallet);

async function main() {
	const current = await contract.greet();
	console.log("Current greeting:", current);

	const tx = await contract.setGreeting("Hi from no-Hardhat setup!");
	console.log("Tx sent:", tx.hash);
	await tx.wait();

	const updated = await contract.greet();
	console.log("Updated greeting:", updated);
}

main().catch(console.error);
