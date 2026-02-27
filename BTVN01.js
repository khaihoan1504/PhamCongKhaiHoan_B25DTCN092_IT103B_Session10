const player = {
  name: "Messi",
  position: "Forward",
  age: 36,
  goals: 25,
  assists: 15,
};

const showPlayerInfo = (player) => {
  const total = player.goals + player.assists;
  console.log(
    `
    Ten: ${player.name}
    Vi tri: ${player.position}
    Tuoi: ${player.age}
    Ban thang mua nay: ${player.goals}
    Kien tao mua nay: ${player.assists}

    Tong dong gop: ${total}
    `,
  );
};

showPlayerInfo(player);
