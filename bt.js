let warriors = [
    { id: "W001", name:"Musashi", class: "Samurai", attack: 85, defense: 60},
    { id: "W002", name: "Ragnar", class: "Viking", attack: 92, defense: 70},
    { id: "W003", name: "Spartacus", class: "Gladiator", attack: 80, defense: 65},
    { id: "W004", name: "Lancelot", class: "Knight", attack: 75, defense: 85},
    { id: "W005", name: "Leonidas", class: "Spartan", attack: 88, defense: 72}
];

const displayCompatant = (listWarriors) => {
    listWarios.forEach((warrios) => {
        console.log(`id: ${warriors.id} | name: ${warriors.name} | class: ${warriors.class} | attack: ${warriors.attack} | defense: ${warriors.defense}`);
    });
};

const addCompatant = () => {

   let idExists = warriors.some(warrior => warrior.id === id);
   if (idExists) {
      console.log("Lỗi: ID đã tồn tại trong guild!");
      return;
   }
   let nameExists = warriors.some(
      (warrior)=> warrior.name.toLowerCase() == name.toLowerCase()
   );
   if (nameExists) {
      console.log("Tên chiến binh đã có trong guild.");
      return;
   }
   if (attack < 1 || attack > 100) {
      console.log("Chỉ số tấn công không hợp lệ (1 - 100).");
      return;
   }
   if (typeof defense !== "number" || defense < 0) {
      console.log("Chỉ số phòng thủ không thỏa mãn (>= 0).");
      return;
   }
   const validClasses = [
      "Samurai",
      "Viking",
      "Gladiator",
      "Ninja",
      "Knight",
      "Spartan"
   ];

   if (!validClasses.includes(warriorClass)) {
      console.log("Class không hợp lệ!");
      return;
   }
   let newWarrior = {
      id: id,
      name: name,
      class: warriorClass,
      attack: attack,
      defense: defense
   };

   warriors.push(newWarrior);
   console.log(`Đã thêm chiến binh!`);
};

 removeWarrior = (name, confirmDelete) => {

    let index = warriors.findIndex(
        warrior => warrior.name.toLowerCase() === name.toLowerCase()
    );

    if (index === -1) {
        console.log(`Chiến binh ${name} không có trong guild.`);
        return;
    }

    if (confirmDelete.toLowerCase() === "yes") {
        let removed = warriors.splice(index, 1);
        console.log(`Đã xóa chiến binh ${removed[0].name} thành công!`);
    } else {
        console.log("Đã hủy thao tác xóa.");
    }
};

 updateWarrior = () => {

    let warrior = warriors.find(
        warrior => warrior.name.toLowerCase() === name.toLowerCase()
    );

    if (!warrior) {
        console.log(`Chiến binh ${name} không có trong guild!`);
        return;
    }

    if (typeof newAttack !== "number" || newAttack < 1 || newAttack > 100) {
        console.log("Chỉ số tấn công không hợp lệ.");
        return;
    }

    if (typeof newDefense !== "number" || newDefense < 0) {
        console.log("Chỉ số phòng thủ không hợp lệ.");
        return;
    }

    warrior.attack = newAttack;
    warrior.defense = newDefense;

    console.log(`Đã cập nhật chiến binh: ${name}`);
};


let choice = +prompt(`
    =========================================
       ANCIENT WARRIORS GUILD - QUẢN LÝ GUILD
    =========================================
    1. Hiển thị danh sách chiến binh hiện tại
    2. Thêm chiến binh mới
    3. Xóa chiến binh
    4. Cập nhật thông tin chiến binh
    5. Tìm kiếm chiến binh (theo tên hoặc class)
    6. Tính tổng sức mạnh guild (attack + defense)
    7. Sắp xếp danh sách theo attack
    8. Kiểm tra độ cân bằng guild theo class
    9. Mô phỏng trận chiến 1v1
    0. Thoát chương trình
    =========================================   `);

    switch (choice) {
        case 1:
            displayCompatant();
            break;
        case 2:
         addCompatant();    
        break;
        case 3:
         removeWarrior();
            break;
        case 4:
            updateWarrior();
            break;
        case 0:
            console.log("Bạn đã thoát chương trình!!!");
            break;
        default:
            alert("Xin vui lòng nhập lại(0-9):")
            break;
    }
