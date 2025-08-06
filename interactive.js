import readline from "readline";
import { allocateDiscounts } from "./src/allocator.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise(resolve => rl.question(question, answer => resolve(answer)));
}

async function main() {
  const kitty = parseFloat(await ask("Enter total siteKitty amount: "));
  const numAgents = parseInt(await ask("Enter number of agents: "));
  const agents = [];

  for (let i = 0; i < numAgents; i++) {
    console.log(`Agent ${i + 1}:`);
    const id = await ask("ID: ");
    const performanceScore = parseFloat(await ask("Performance Score: "));
    const seniorityMonths = parseInt(await ask("Seniority (months): "));
    const targetAchievedPercent = parseFloat(await ask("Target Achieved (%): "));
    const activeClients = parseInt(await ask("Active Clients: "));

    agents.push({
      id,
      performanceScore,
      seniorityMonths,
      targetAchievedPercent,
      activeClients,
    });
  }

  rl.close();
  const result = allocateDiscounts(kitty, agents);

  console.log("Discount Allocation Result:");
  console.log(JSON.stringify(result, null, 2));
}

main();
