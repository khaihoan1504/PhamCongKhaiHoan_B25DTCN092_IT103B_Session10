const players = [
  { name: "Messi", years: 18, salary: 100 },
  { name: "Ronaldo", years: 20, salary: 95 },
  { name: "Neymar", years: 12, salary: 90 },
  { name: "Mbappe", years: 7, salary: 85 },
  { name: "Haaland", years: 5, salary: 80 },
  { name: "Modric", years: 22, salary: 70 },
  { name: "Benzema", years: 19, salary: 75 },
];

const analyzeSalary = (minYears, teamPlayer) => {
  const passMinYears = teamPlayer.filter((player) => player.years >= minYears);

  if (passMinYears.length !== 0) {
    const totalSalary = passMinYears.reduce((acc, cur) => {
      return acc + cur.salary;
    }, 0);

    const highestPaid = passMinYears.reduce((min, player) => {
      return player.salary < min.salary ? player : min;
    });

    const lowestPaid = passMinYears.reduce((max, player) => {
      return player.salary > max.salary ? player : max;
    });

    const analyzeSalary = {
      totalSalary,
      highestPaid,
      lowestPaid,
    };

    console.log(analyzeSalary);
  } else {
    const analyzeSalary = {
      totalSalary: 0,
      highestPaid: null,
      lowestPaid: null,
    };

    console.log(analyzeSalary);
  }
};

analyzeSalary(30, players);
