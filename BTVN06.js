const players = [
  {
    name: "Messi",
    position: "Forward",
    age: 36,
    goals: 25,
    assists: 15,
    matches: 34,
    yellowCards: 3,
  },
  {
    name: "Ronaldo",
    position: "Forward",
    age: 39,
    goals: 30,
    assists: 10,
    matches: 38,
    yellowCards: 4,
  },
  {
    name: "Neymar",
    position: "Forward",
    age: 32,
    goals: 18,
    assists: 20,
    matches: 32,
    yellowCards: 5,
  },
  {
    name: "De Bruyne",
    position: "Midfielder",
    age: 32,
    goals: 8,
    assists: 25,
    matches: 35,
    yellowCards: 1,
  },
  {
    name: "Kante",
    position: "Midfielder",
    age: 33,
    goals: 2,
    assists: 5,
    matches: 28,
    yellowCards: 2,
  },
  {
    name: "Van Dijk",
    position: "Defender",
    age: 32,
    goals: 5,
    assists: 3,
    matches: 36,
    yellowCards: 2,
  },
  {
    name: "Alisson",
    position: "Goalkeeper",
    age: 31,
    goals: 0,
    assists: 1,
    matches: 37,
    yellowCards: 0,
  },
];

function generateRankingReport(minMatches, playersList) {
  let filteredPlayers = [];
  for (let i = 0; i < playersList.length; i++) {
    if (playersList[i].matches >= minMatches) {
      filteredPlayers.push(playersList[i]);
    }
  }

  let analyzedPlayers = [];
  for (let i = 0; i < filteredPlayers.length; i++) {
    let p = filteredPlayers[i];
    let perf = (p.goals + p.assists) / p.matches;
    let eff = perf - (p.yellowCards / p.matches) * 10;

    let newObj = {
      name: p.name,
      goals: p.goals,
      assists: p.assists,
      matches: p.matches,
      yellowCards: p.yellowCards,
      performanceScore: Number(perf.toFixed(2)),
      efficiencyScore: Number(eff.toFixed(2)),
    };
    analyzedPlayers.push(newObj);
  }

  analyzedPlayers.sort(function (a, b) {
    if (b.efficiencyScore !== a.efficiencyScore) {
      return b.efficiencyScore - a.efficiencyScore;
    }
    if (b.performanceScore !== a.performanceScore) {
      return b.performanceScore - a.performanceScore;
    }
    return b.goals - a.goals;
  });

  console.log("XẾP HẠNG ĐỘI BÓNG (từ " + minMatches + " trận trở lên)");
  for (let i = 0; i < analyzedPlayers.length; i++) {
    let p = analyzedPlayers[i];
    console.log(
      i +
        1 +
        ". " +
        p.name +
        " - Efficiency: " +
        p.efficiencyScore +
        " | Performance: " +
        p.performanceScore +
        " | Goals: " +
        p.goals,
    );
  }

  console.log("----------------------------");
  console.log("Tổng số cầu thủ xếp hạng: " + analyzedPlayers.length);

  if (analyzedPlayers.length > 0) {
    console.log("Cầu thủ xuất sắc nhất: " + analyzedPlayers[0].name);

    let sumEff = 0;
    let count = 0;
    let limit = 3;
    if (analyzedPlayers.length < 3) {
      limit = analyzedPlayers.length;
    }

    for (let i = 0; i < limit; i++) {
      sumEff += analyzedPlayers[i].efficiencyScore;
      count++;
    }
    let avgEff = sumEff / count;
    console.log("Trung bình efficiency top 3: " + avgEff.toFixed(2));
  }
}

generateRankingReport(30, players);
