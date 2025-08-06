import fs from "fs";
import { allocateDiscounts } from "./allocator.js";

// Ensure output folder exists
if (!fs.existsSync("./output")) {
  fs.mkdirSync("./output");
}

const inputPath = "./data/sampleInput.json";
const outputPath = "./output/sampleOutput.json";

// Read input data
const rawData = fs.readFileSync(inputPath);
const { siteKitty, salesAgents } = JSON.parse(rawData);

// Allocate discounts
const result = allocateDiscounts(siteKitty, salesAgents);

// Write output file
fs.writeFileSync(outputPath, JSON.stringify({ allocations: result }, null, 2));

console.log("Discount allocation complete. Check output/sampleOutput.json");
