# Smart Discount Allocation Engine

This project implements a Smart Discount Allocation Engine to fairly distribute a fixed discount amount (called "siteKitty") among a set of sales agents based on multiple performance-related factors.

## Objective

To build a fair and tunable engine that allocates discounts among agents by calculating weighted scores using:

- Performance Score
- Seniority in months
- Target Achieved Percent
- Number of Active Clients

## Technologies Used

- Language: Node.js (JavaScript)
- Input format: JSON
- Output format: JSON and Console
- Testing: Manual and Automated

## Approach

1. Normalization  
   Since the agent attributes have different scales, we normalize each of them by dividing the value by the maximum in the list.

2. Weighted Scoring  
   Each parameter is assigned a weight to calculate the final score:
   - Performance Score: 40%
   - Target Achieved Percent: 30%
   - Seniority: 20%
   - Active Clients: 10%

3. Proportional Distribution  
   Each agent's share is calculated as:
   share = (agent_score / total_score) * siteKitty

4. Rounding  
   Final assigned discount is rounded to 2 decimal places.

5. Justification  
   Each agent receives a human-readable explanation for their assigned discount based on simple rules.

6. Robustness  
   The system handles edge cases like equal scores, empty or zero inputs, and prevents division-by-zero errors.

## Assumptions

- All agents have numeric, non-negative data.
- siteKitty is a positive number.
- At least one agent is always present.
- If total scores are zero, the system defaults to equal distribution.
- Justifications are rule-based and deterministic.
- Weights are fixed in code but can be easily changed.

## Sample Input (data/sampleInput.json)

{
  "siteKitty": 10000,
  "salesAgents": [
    {
      "id": "A1",
      "performanceScore": 90,
      "seniorityMonths": 18,
      "targetAchievedPercent": 85,
      "activeClients": 12
    },
    {
      "id": "A2",
      "performanceScore": 70,
      "seniorityMonths": 6,
      "targetAchievedPercent": 60,
      "activeClients": 8
    }
  ]
}

## Sample Output (output/sampleOutput.json)

{
  "allocations": [
    {
      "id": "A1",
      "assignedDiscount": 6000,
      "justification": "High performer with long-term loyalty"
    },
    {
      "id": "A2",
      "assignedDiscount": 4000,
      "justification": "Moderate performance with potential for growth"
    }
  ]
}

## Test Cases

1. Normal Case  
   Two agents with different values. Output shows different assigned discounts.

2. All Same Scores Case  
   [
     { "id": "A", "performanceScore": 50, "seniorityMonths": 10, "targetAchievedPercent": 50, "activeClients": 5 },
     { "id": "B", "performanceScore": 50, "seniorityMonths": 10, "targetAchievedPercent": 50, "activeClients": 5 }
   ]  
   Expected: Both agents receive exactly 50% of siteKitty.

3. Rounding Edge Case  
   [
     { "id": "A", "performanceScore": 50, "seniorityMonths": 10, "targetAchievedPercent": 50, "activeClients": 5 },
     { "id": "B", "performanceScore": 50, "seniorityMonths": 10, "targetAchievedPercent": 50, "activeClients": 5 }
   ]  
   With siteKitty: 9999.99  
   Expected: Each agent gets approximately 4999.99. Total sum stays within 1 unit difference from original.

## How to Run

Install dependencies (none required, but included for compatibility):
npm install

Run the main program using sample input:
npm start

Run the interactive version to enter input manually:
npm run interactive

Run test cases:
npm test

## Submission Checklist

- [x] Working code
- [x] Sample input/output
- [x] Three test cases:
  - Normal case
  - All-same scores case
  - Rounding edge case
- [x] README file with:
  - Approach
  - Assumptions

## Future Improvements

- Add configuration file for weights
- Add min/max discount caps per agent
- Improve justification using AI/ML
- Convert to a web API or GUI-based tool
