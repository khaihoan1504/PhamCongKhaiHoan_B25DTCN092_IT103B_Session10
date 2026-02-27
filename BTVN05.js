const teamHistory = [
  {
    name: "Messi",
    position: "Forward",
    nationality: "Argentina",
    seasons: {
      "2022-2023": { matches: 34, goals: 21, assists: 14, yellowCards: 3 },
      "2023-2024": { matches: 32, goals: 25, assists: 15, yellowCards: 2 },
      "2024-2025": { matches: 28, goals: 18, assists: 12, yellowCards: 1 },
    },
  },
  {
    name: "Ronaldo",
    position: "Forward",
    nationality: "Portugal",
    seasons: {
      "2022-2023": { matches: 38, goals: 28, assists: 8, yellowCards: 5 },
      "2023-2024": { matches: 35, goals: 30, assists: 10, yellowCards: 4 },
      "2024-2025": { matches: 30, goals: 22, assists: 9, yellowCards: 3 },
    },
  },
];

const generatePlayerSeasonReport = (playerName, teamHistory) => {
  const passPlayerName = teamHistory.find((player) => {
    return player.name === playerName;
  });

  const totalMatches = Object.values(passPlayerName.seasons).reduce(
    (sum, season) => {
      return sum + season.matches;
    },
    0,
  );

  const totalGoals = Object.values(passPlayerName.season).reduce(
    (sum, season) => {
      return sum + season.goals;
    },
    0,
  );

  const totalAssists = Object.values(passPlayerName.season).reduce(
    (sum, season) => {
      return sum + season.assists;
    },
    0,
  );

  const totalYellowCards = Object.values(passPlayerName.season).reduce(
    (sum, season) => {
      return sum + season.yellowCards;
    },
    0,
  );

  const resultAvgGoalsPerMatches = totalGoals / totalMatches;
  const resultAvgAssistsPerMatches = totalAssists / totalMatches;
  const avgGoalsPerMatches = resultAvgGoalsPerMatches.toFixed(2);
  const avgAssistsPerMatches = resultAvgAssistsPerMatches.toFixed(2);

  const seasonsEntries = Object.entries(passPlayerName.seasons);

  const bestSeasonData = seasonsEntries.reduce((best, current) => {
    const [currentName, currentStats] = current;
    const [bestName, bestStats] = best;

    if (currentStats.goals > bestStats.goals) {
      return current;
    } else if (
      currentStats.goals === bestStats.goals &&
      currentStats.assists > bestStats.assists
    ) {
      return current;
    }
    return best;
  });

  const report = {
    name: passPlayerName.name,
    position: passPlayerName.position,
    nationality: passPlayerName.nationality,
    totalMatches: totalMatches,
    totalGoals: totalGoals,
    totalAssists: totalAssists,
    totalYellowCards: totalYellowCards,
    averageGoalsPerMatch: avgGoalsPerMatches,
    averageAssistsPerMatch: avgAssistsPerMatches,
    bestSeason: {
      season: bestSeasonData[0],
      goals: bestSeasonData[1].goals,
      assists: bestSeasonData[1].assists,
    },
  };

  return report;
};

console.log(generatePlayerSeasonReport("Messi", teamHistory));
