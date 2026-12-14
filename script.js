/*
  목련제 사이트 데이터 수정 안내
  아래 BOOTHS, PERFORMANCES, MEAL_DATA만 바꾸면 화면 내용이 자동으로 바뀝니다.
  포스터 이미지는 poster: "images/club-poster.jpg"처럼 경로를 넣고,
  images 폴더에 파일을 넣은 뒤 모달 이미지 표시 기능을 추가할 수 있습니다.
*/

const BOOTHS = [
  { id: 1, name: "배드민턴 A반", club: "배드민턴 A반", program: "운영 프로그램을 입력해 주세요.", location: "체육관 무대 왼쪽", time: "운영 시간 추후 안내" },
  { id: 2, name: "배드민턴 B반", club: "배드민턴 B반", program: "운영 프로그램을 입력해 주세요.", location: "체육관 무대 오른쪽", time: "운영 시간 추후 안내" },
  { id: 3, name: "무대앞 중앙*", club: "무대앞 중앙*", program: "운영 프로그램을 입력해 주세요.", location: "체육관 무대앞 중앙", time: "운영 시간 추후 안내" },

  { id: 4, name: "시네마토크반", club: "시네마토크반", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 좌1", time: "운영 시간 추후 안내" },
  { id: 5, name: "수학탐구반", club: "수학탐구반", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 좌2", time: "운영 시간 추후 안내" },
  { id: 6, name: "사람심리연구반", club: "사람심리연구반", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 좌3", time: "운영 시간 추후 안내" },
  { id: 7, name: "화생방", club: "화생방", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 좌4", time: "운영 시간 추후 안내" },
  { id: 8, name: "교지편집반", club: "교지편집반", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 좌5", time: "운영 시간 추후 안내" },
  { id: 9, name: "경영동아리 윤슬", club: "경영동아리 윤슬", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 좌6", time: "운영 시간 추후 안내" },
  { id: 10, name: "문헌정보반_미서당", club: "문헌정보반_미서당", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 좌7", time: "운영 시간 추후 안내" },
  { id: 11, name: "보드게임제작반", club: "보드게임제작반", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 좌8", time: "운영 시간 추후 안내" },

  { id: 12, name: "메이킹디콘", club: "메이킹디콘", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 우1", time: "운영 시간 추후 안내" },
  { id: 13, name: "맛있는생활과학반", club: "맛있는생활과학반", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 우2", time: "운영 시간 추후 안내" },
  { id: 14, name: "과학잡지반", club: "과학잡지반", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 우3", time: "운영 시간 추후 안내" },
  { id: 15, name: "인간행동과 심리", club: "인간행동과 심리", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 우4", time: "운영 시간 추후 안내" },
  { id: 16, name: "건강탐구반", club: "건강탐구반", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 우5", time: "운영 시간 추후 안내" },
  { id: 17, name: "자연사랑반", club: "자연사랑반", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 우6", time: "운영 시간 추후 안내" },
  { id: 18, name: "학부모회", club: "학부모회", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 우7", time: "운영 시간 추후 안내" }
];

const PERFORMANCES = [
  { order: 1, team: "참가 팀 입력", song: "공연곡 입력", note: "예정" },
  { order: 2, team: "참가 팀 입력", song: "공연곡 입력", note: "예정" },
  { order: 3, team: "참가 팀 입력", song: "공연곡 입력", note: "예정" },
  { order: 4, team: "참가 팀 입력", song: "공연곡 입력", note: "예정" }
];

const MEAL_DATA = {
  date: "12.18",
  menu: ["불고기볶음밥", "꼬지어묵우동", "닭강정", "양상추샐러드&블루베리","반달단무지", "모구모구"],
  allergy: "난류⁠(1) · 우유⁠(2) · 대두⁠(5) · 밀⁠(6) · 고등어⁠(7) · 새우⁠(9) · 토마토⁠(12) · 아황산류⁠(13) · 닭고기⁠(15) · 쇠고기⁠(16) · 조개류⁠(18)"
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
