let squads = [
  { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
  { id: 2, name: "Tran Van B", goals: 5, position: "MF" },
  { id: 3, name: "Le Van C", goals: 0, position: "DF" },
  { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
  { id: 5, name: "Dang Van E", goals: 0, position: "GK" },
];

let choice;

/**
 * Ham hien thi danh sach cac cau thu
 * @param {*} squads mang cau thu
 */
const renderPlayer = (squads) => {
  console.info("Danh sach cau thu");
  squads.forEach((player) => {
    console.log(
      `Mã [${player.id}] - [${player.name}] ([${player.position}]): [${player.goals}] bàn`,
    );
  });
};

/**
 * Ham them cau thu
 * @param {*} squads Mang chua danh sach cau thu
 * @param {*} player Thong tin cau thu can them
 */
const createPlayer = (squads, player) => {
  squads.push(player);
};

/**
 * Ham tim kiem cau thu theo id
 * @param {*} squads Danh sach cau thu can tim kiem
 * @param {*} id Id can tim kiem
 * @returns Neu tim thay tra doi tuong cau thu, neu khong tim thay tra ve undefined
 */
const searchPlayer = (squads, id) => {
  const findPlayer = squads.find((player) => player.id === id);

  return findPlayer;
};

const updateGoals = (squads, id) => {
  // Tim kiem vi tri cua cau thu theo id
  const indexPlayer = squads.findIndex((player) => player.id === id);
  // Kiem tra dieu kien xem cau thu co ton tai khong?
  if (indexPlayer !== -1) {
    const newGoals = +prompt("Nhap so ban thang moi");

    squads[indexPlayer].goals = newGoals;
    alert("Cap nhat ban thang cua cau thu thanh cong");
  } else {
    console.log("Khong tim thay cau thu");
  }
};

const deletePlayer = (squads, id) => {
  const indexPlayer = squads.findIndex((player) => player.id === id);
  if (indexPlayer !== -1) {
    // Xoa cau thu khoi mang
    squads.splice(indexPlayer, 1);
    alert("Xoa cau thu thanh cong");
  } else {
    console.log("Khong tim thay cau thu");
  }
};

do {
  choice = +prompt(
    `
    --- FOOTBALL MANAGER PRO ---
        1. Xem đội hình
        2. Thêm cầu thủ
        3. Tìm kiếm (theo ID)
        4. Cập nhật bàn thắng
        5. Xóa cầu thủ (Chuyển nhượng)
        0. Thoát
        `,
  );

  switch (choice) {
    case 1:
      renderPlayer(squads);
      break;
    case 2:
      // Lay thong tin nguoi dung
      const name = prompt("Nhap ten cau thu");
      const position = prompt("Nhap ten vi tri");
      const goals = +prompt("Nhap so ban thang");
      const id = squads.lenght + 1;

      // Validated du lieu (tu lam)

      // Gom cac du lieu tu nguoi dung thanh mot doi tuong
      const newPlayer = {
        id,
        name,
        goals,
        position,
      };

      // Goi ham them moi
      createPlayer(squads, newPlayer);

      // Hien thi thong bao them thanh cong
      alert("Them cau thu thanh cong");
      break;
    case 3:
      const playerIdSearch = +prompt("Nhap id can tim kiem");

      const resultSearch = searchPlayer(squads, playerIdSearch);

      if (resultSearch) {
        console.log(
          `Mã [${player.id}] - [${player.name}] ([${player.position}]): [${player.goals}] bàn`,
        );
      } else {
        console.log("Khong tim thay thong tin cau thu");
      }
      break;
    case 4:
      const playerIdUpdateGoals = +prompt(
        "Nhap id cau thu can cap nhat ban thang",
      );

      updateGoals(squads, playerIdUpdateGoals);
      break;
    case 5:
      break;
    case 0:
      alert("Thoat chuong trinh");
      break;

    default:
      alert("Lua chon khong hop le");
      break;
  }
} while (choice !== 0);
