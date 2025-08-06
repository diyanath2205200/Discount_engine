import { allocateDiscounts } from "../src/allocator.js";
import assert from "assert";

// Test case 1: Normal input
const agentsNormal = [
  { id: "A1", performanceScore: 90, seniorityMonths: 18, targetAchievedPercent: 85, activeClients: 12 },
  { id: "A2", performanceScore: 70, seniorityMonths: 6, targetAchievedPercent: 60, activeClients: 8 }
];

// Test case 2: All same values
const agentsSame = [
  { id: "A", performanceScore: 50, seniorityMonths: 10, targetAchievedPercent: 50, activeClients: 5 },
  { id: "B", performanceScore: 50, seniorityMonths: 10, targetAchievedPercent: 50, activeClients: 5 }
];

// Test case 3: Rounding edge case
const agentsRounding = [
  { id: "A", performanceScore: 50, seniorityMonths: 10, targetAchievedPercent: 50, activeClients: 5 },
  { id: "B", performanceScore: 50, seniorityMonths: 10, targetAchievedPercent: 50, activeClients: 5 }
];

function runTests() {
  const result1 = allocateDiscounts(10000, agentsNormal);
  assert.strictEqual(result1.length, 2);
  console.log("Test 1 Passed");

  const result2 = allocateDiscounts(9999, agentsSame);
  assert.strictEqual(result2[0].assignedDiscount, result2[1].assignedDiscount);
  console.log("Test 2 Passed");

  const result3 = allocateDiscounts(9999.99, agentsRounding);
  const total = result3.reduce((sum, a) => sum + a.assignedDiscount, 0);
  assert.ok(Math.abs(total - 9999.99) < 1);
  console.log("Test 3 Passed");
}

runTests();
