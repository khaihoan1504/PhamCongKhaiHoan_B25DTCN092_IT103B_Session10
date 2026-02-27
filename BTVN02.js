const player = {
  name: "De Bruyne",
  position: "Midfielder",
  goals: 8,
  assists: 25,
  matchesPlayed: 35,
};

const addPerformanceScore = (player) => {
  const performance = (player.goals + player.assists) / player.matchesPlayed;
  const resultPerformance = performance.toFixed(2);
  player.performancePerMatch = resultPerformance;
  if (resultPerformance >= 1) {
    player.isKeyPlayer = "true";
  } else {
    player.isKeyPlayer = "false";
  }
  console.log(player);
};

addPerformanceScore(player);
