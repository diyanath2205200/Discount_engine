export function roundToTwoDecimals(value) {
  return Math.round(value * 100) / 100;
}

export function generateJustification(agent) {
  if (agent.performanceScore > 85 && agent.seniorityMonths > 12)
    return "High performer with long-term loyalty";
  else if (agent.targetAchievedPercent > 80)
    return "Consistently meets targets";
  else if (agent.activeClients >= 10)
    return "Manages many active clients";
  else
    return "Moderate performance with potential for growth";
}
