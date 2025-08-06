import { calculateScores } from "./normalizer.js";
import { roundToTwoDecimals, generateJustification } from "./utils.js";

export function allocateDiscounts(kitty, agents) {
  const scores = calculateScores(agents);
  const totalScore = scores.reduce((sum, val) => sum + val, 0);
  const allocations = [];

  agents.forEach((agent, index) => {
    const proportion = totalScore > 0 ? scores[index] / totalScore : 1 / agents.length;
    const amount = roundToTwoDecimals(kitty * proportion);

    allocations.push({
      id: agent.id,
      assignedDiscount: amount,
      justification: generateJustification(agent),
    });
  });

  return allocations;
}
