export function calculateScores(agents) {
  const max = {
    performance: Math.max(...agents.map(a => a.performanceScore), 1),
    seniority: Math.max(...agents.map(a => a.seniorityMonths), 1),
    target: Math.max(...agents.map(a => a.targetAchievedPercent), 1),
    clients: Math.max(...agents.map(a => a.activeClients), 1),
  };

  return agents.map(agent => {
    return (
      (agent.performanceScore / max.performance) * 0.4 +
      (agent.seniorityMonths / max.seniority) * 0.2 +
      (agent.targetAchievedPercent / max.target) * 0.3 +
      (agent.activeClients / max.clients) * 0.1
    );
  });
}
