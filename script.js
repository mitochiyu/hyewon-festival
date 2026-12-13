/*
  목련제 사이트 데이터 수정 안내
  아래 BOOTHS, PERFORMANCES, MEAL_DATA만 바꾸면 화면 내용이 자동으로 바뀝니다.
  포스터 이미지는 poster: "images/club-poster.jpg"처럼 경로를 넣고,
  images 폴더에 파일을 넣은 뒤 모달 이미지 표시 기능을 추가할 수 있습니다.
*/

const BOOTHS = [
  { id: 1, name: "체험 부스 A", club: "동아리명 입력", program: "운영 프로그램을 입력해 주세요.", location: "체육관 왼쪽 앞", time: "운영 시간 추후 안내" },
  { id: 2, name: "체험 부스 B", club: "동아리명 입력", program: "운영 프로그램을 입력해 주세요.", location: "체육관 중앙 앞", time: "운영 시간 추후 안내" },
  { id: 3, name: "체험 부스 C", club: "동아리명 입력", program: "운영 프로그램을 입력해 주세요.", location: "체육관 오른쪽 앞", time: "운영 시간 추후 안내" },
  { id: 4, name: "체험 부스 D", club: "동아리명 입력", program: "운영 프로그램을 입력해 주세요.", location: "체육관 왼쪽 중앙", time: "운영 시간 추후 안내" },
  { id: 5, name: "체험 부스 E", club: "동아리명 입력", program: "운영 프로그램을 입력해 주세요.", location: "체육관 중앙", time: "운영 시간 추후 안내" },
  { id: 6, name: "체험 부스 F", club: "동아리명 입력", program: "운영 프로그램을 입력해 주세요.", location: "체육관 오른쪽 중앙", time: "운영 시간 추후 안내" }
];

const PERFORMANCES = [
  { order: 1, team: "참가 팀 입력", song: "공연곡 입력", note: "예정" },
  { order: 2, team: "참가 팀 입력", song: "공연곡 입력", note: "예정" },
  { order: 3, team: "참가 팀 입력", song: "공연곡 입력", note: "예정" },
  { order: 4, team: "참가 팀 입력", song: "공연곡 입력", note: "예정" }
];

const MEAL_DATA = {
  date: "축제 날짜 입력",
  menu: ["밥 메뉴", "국 메뉴", "주요리", "반찬", "후식"],
  allergy: "알레르기 유발 식품 번호와 실제 식단은 학교 공식 안내를 기준으로 입력해 주세요."
};

const boothGrid = document.querySelector("#boothGrid");
const boothList = document.querySelector("#boothList");
const modal = document.querySelector("#boothModal");

function openBooth(id) {
  const booth = BOOTHS.find(item => item.id === Number(id));
  if (!booth) return;
  document.querySelector("#modalTitle").textContent = booth.name;
  document.querySelector("#modalClub").textContent = booth.club;
  document.querySelector("#modalProgram").textContent = booth.program;
  document.querySelector("#modalMeta").textContent = `${booth.location} · ${booth.time}`;
  modal.hidden = false;
  document.querySelector("#modalClose").focus();
}

function renderBooths() {
  BOOTHS.forEach(booth => {
    const pin = document.createElement("button");
    pin.className = "booth-pin";
    pin.type = "button";
    pin.innerHTML = `<strong>${booth.name}</strong><small>${booth.club}</small>`;
    pin.addEventListener("click", () => openBooth(booth.id));
    boothGrid.appendChild(pin);

    const item = document.createElement("button");
    item.type = "button";
    item.textContent = `${String(booth.id).padStart(2, "0")}  ${booth.name}`;
    item.addEventListener("click", () => openBooth(booth.id));
    boothList.appendChild(item);
  });
}

function renderPerformances() {
  const tbody = document.querySelector("#performanceTable");
  PERFORMANCES.forEach(item => {
    const row = document.createElement("tr");
    [item.order, item.team, item.song, item.note].forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });
    tbody.appendChild(row);
  });
}

function renderMeal() {
  document.querySelector("#mealDate").textContent = MEAL_DATA.date;
  const list = document.querySelector("#mealList");
  MEAL_DATA.menu.forEach(food => {
    const item = document.createElement("li");
    item.textContent = food;
    list.appendChild(item);
  });
  document.querySelector("#allergyNote").textContent = MEAL_DATA.allergy;
}

document.querySelector("#modalClose").addEventListener("click", () => { modal.hidden = true; });
modal.addEventListener("click", event => { if (event.target === modal) modal.hidden = true; });
document.addEventListener("keydown", event => { if (event.key === "Escape") modal.hidden = true; });

const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

renderBooths();
renderPerformances();
renderMeal();
