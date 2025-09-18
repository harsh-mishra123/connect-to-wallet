import fs from "fs";
import solc from "solc";

const source = fs.readFileSync("contracts/Greeter.sol", "utf8");

const input = {
	language: "Solidity",
	sources: {
		"Greeter.sol": { content: source },
	},
	settings: {
		outputSelection: {
			"*": {
				"*": ["abi", "evm.bytecode"],
			},
		},
	},
};


const outputRaw = solc.compile(JSON.stringify(input));
const output = JSON.parse(outputRaw);
console.log("Solc output:", output);

if (output.errors) {
	for (const err of output.errors) {
		console.error(err.formattedMessage);
	}
}

if (output.contracts && output.contracts["Greeter.sol"] && output.contracts["Greeter.sol"].Greeter) {
	const contract = output.contracts["Greeter.sol"].Greeter;
	fs.writeFileSync("artifacts/Greeter.json", JSON.stringify(contract, null, 2));
	fs.writeFileSync("frontend/abi.json", JSON.stringify(contract.abi, null, 2));
	console.log("✅ Compiled. ABI + Bytecode written to artifacts/Greeter.json and ABI to frontend/abi.json");
} else {
	console.error("❌ Compilation failed or contract not found in output.");
}
