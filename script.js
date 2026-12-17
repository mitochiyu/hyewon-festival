
/*
  목련제 사이트 데이터 수정 안내
  아래 BOOTHS, PERFORMANCES, MEAL_DATA만 바꾸면 화면 내용이 자동으로 바뀝니다.
*/

const BOOTHS = [
  // 무대 바로 아래
  { id: 1, zone: "stage-left", name: "배드민턴 A반", club: "무대 앞", program: "운영 프로그램을 입력해 주세요.", location: "체육관 무대 왼쪽" ,poster: "assets/배드민턴A반.png" },
  { id: 3, zone: "center", name: "무대앞 중앙*", program: "운영 프로그램을 입력해 주세요.", location: "체육관 무대앞 중앙" },

  // 강당 좌1 ~ 좌8
  { id: 4, zone: "left", name: "시네마토크반", club: "강당 좌1", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 좌1", poster: "assets/시네마토크 1.png" },
  { id: 5, zone: "left", name: "수학탐구반", club: "강당 좌2",  location: "체육관 강당 좌2", poster: "assets/수학탐구반.png"},
  { id: 6, zone: "left", name: "사람심리연구반", club: "강당 좌3", location: "체육관 강당 좌3", poster: "assets/사람심리.png"},
  { id: 7, zone: "left", name: "화생방", club: "강당 좌4", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 좌4" , poster: "assets/화생방 1.png" },
  { id: 8, zone: "left", name: "교지편집반", club: "강당 좌5", location: "체육관 강당 좌5", poster: "assets/교지편집반.jpeg"},
  { id: 9, zone: "left", name: "경영동아리 윤슬", club: "강당 좌6", location: "체육관 강당 좌6", poster: "assets/경영동아리 윤슬.png" },
  { id: 10, zone: "left", name: "문헌정보반_미서당", club: "강당 좌7", location: "체육관 강당 좌7", poster: "assets/미서당.png" },
  { id: 11, zone: "left", name: "보드게임제작반", club: "강당 좌8", location: "체육관 강당 좌8", poster: "assets/보드게임제작반.png" },

  // 강당 우1 ~ 우7
  {
    id: 12,
    zone: "right",
    name: "메이킹디콘",
    club: "강당 우1",
    poster: "assets/robot-team-1.png",
    program: "자율주행 및 로봇 팀 체험 부스",
    time: "1부 선착순 예약 / 2부 현장대기",
    teams: [
      {
        category: "자율주행 팀",
        title: "라인·경로 주행 & 센서 제어",
        desc: "무대앞 중앙 타원형 트랙 위에서 주행 시연 및 체험 진행"
      },
      {
        category: "로봇 팀",
        title: "로봇 메카니즘 & 동작 제어",
        desc: "로봇 구동 시연 및 현장 조작 체험 진행"
      }
    ],
    notice: {
      part1: "1부 · 선착순 예약 10명 (이름, 학번, 전화번호 작성)",
      part2: "2부 · 별도 예약 없이 현장대기 순으로 체험 진행"
    }
  },
  { id: 13, zone: "right", name: "맛있는생활과학반", club: "강당 우2", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 우2",activities: [
  {
    name: "과일청",
    image: "assets/맛생_과일청포스터-1.png"
  },
  {
    name: "천연 항생 물질",
    image: "assets/맛생_천연 항생 물질 포스터-1.png"
  },
  {
    name: "향균 미스트",
    image: "assets/맛생_항균미스트포스터-1.png"
  }
] },
  { id: 14, zone: "right", name: "과학잡지반", club: "강당 우3",  location: "체육관 강당 우3" , poster: "assets/과학잡지반.png" },
  { id: 15, zone: "right", name: "인간행동과 심리", club: "강당 우4", location: "체육관 강당 우4", poster: "assets/인간행동과 심리 2.png"},
  { id: 16, zone: "right", name: "건강탐구반", club: "강당 우5", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 우5",  poster: "assets/건강탐구반 1.png" },
  { id: 17, zone: "right", name: "자연사랑반", club: "강당 우6", program: "운영 프로그램을 입력해 주세요.", location: "체육관 강당 우6",  poster: "assets/자연사랑 2 (1).png"  },
  { id: 18, zone: "right", name: "학부모회", club: "강당 우7", program: "레트로 키링 만들기 - 학부모들의 어린시절 추억을 함꼐 공유하고 자녀와 공감하기", location: "체육관 강당 우7" },

  // 본관 부스 3개소
  { id: 19, zone: "main", name: "배드민턴B반", club: "본관 · 혜원짐", program: "배드민턴B반 체험 및 전시 부스", location: "본관 · 혜원짐", time: "운영 시간 추후 안내" , poster: "assets/배드민턴B반.png" },
  { id: 20, zone: "main", name: "탁구반", club: "본관 · 혜원짐", program: "탁구반 체험 및 전시 부스", location: "본관 · 혜원짐", time: "운영 시간 추후 안내" , poster: "assets/탁구반.png"  },
  { id: 21, zone: "main", name: "미술반", club: "본관 · 미술실", program: "미술반 작품 전시 및 체험 부스", location: "본관 · 미술실", time: "운영 시간 추후 안내" ,poster: "assets/미술부.png"  }
];

const PERFORMANCES = [
  { order: 1, team: "텐텐 (10)", song: "오늘부터 우리는, cheer up, gentle man", note: "댄스" },
  { order: 2, team: "부캉이 (1)", song: "시차", note: "노래" },
  { order: 3, team: "혜원걸스 (2)", song: "sun kiss, 으르렁", note: "댄스" },
  { order: 4, team: "유서깊은사이 (2)", song: "anymotion, 퀸덤", note: "댄스" },
  { order: 5, team: "절대영도 (5)", song: "Antifreeze", note: "밴드" },
  { order: 6, team: "예똥이 (1)", song: "개화", note: "노래" },
  { order: 7, team: "고배김아 (4)", song: "레모네이드, igloo", note: "댄스" },
  { order: 8, team: "1학년 김예원 황혜린 (2)", song: "SaWaDiKa, Rude boy remix", note: "댄스" },
  { order: 9, team: "용담희 윤효빈 (2)", song: "big poppa, tick tock", note: "댄스" },
  { order: 10, team: "신성현 (1)", song: "like jennie", note: "댄스" },
  { order: 11, team: "102 (2)", song: "10 minutes, nobody knows", note: "댄스" }
];

const MEAL_DATA = {
  date: "12.18",
  menu: ["불고기볶음밥", "꼬지어묵우동", "닭강정", "양상추샐러드&블루베리", "반달단무지", "모구모구"],
  allergy: "난류(1) · 우유(2) · 대두(5) · 밀(6) · 고등어(7) · 새우(9) · 토마토(12) · 아황산류(13) · 닭고기(15) · 쇠고기(16) · 조개류(18)"
};

const boothGrid = document.querySelector("#boothGrid");
const boothList = document.querySelector("#boothList");
const modal = document.querySelector("#boothModal");

function openBooth(id) {
  const booth = BOOTHS.find(item => item.id === Number(id));
  if (!booth) return;

  document.querySelector("#modalTitle").textContent = booth.name;
  document.querySelector("#modalClub").textContent = booth.club || "";
  document.querySelector("#modalProgram").textContent = booth.program;
  document.querySelector("#modalMeta").textContent = `${booth.location} · ${booth.time}`;

  // 부스별 포스터 표시
  const posterArea = modal.querySelector("#modalPoster");

 if (posterArea) {
  posterArea.innerHTML = "";

  if (booth.poster) {
    const posterImg = document.createElement("img");
    posterImg.src = booth.poster;
    posterImg.alt = `${booth.name} 포스터`;
    posterImg.loading = "lazy";

    posterArea.appendChild(posterImg);

    if (booth.id === 12) {
      const pdfLink = document.createElement("a");

      pdfLink.href = "assets/제작기_완성.pdf";
      pdfLink.target = "_blank";
      pdfLink.rel = "noopener noreferrer";
      pdfLink.textContent = "제작기를 보고 싶다면? →";
      pdfLink.className = "poster-pdf-link";

      posterArea.appendChild(pdfLink);
    }
  } else {
    posterArea.textContent = "등록된 포스터가 없습니다.";
  }
}
  // 메이킹디콘 부스에서만 예약 영역 표시
  const reservationSection = modal.querySelector("#decon-reservation");

  if (reservationSection) {
    reservationSection.hidden = Number(id) !== 12;
  }

  // 맛생 활동별 포스터 표시
  const existingTasteExtra = modal.querySelector("#tasteScienceExtra");

  if (existingTasteExtra) {
    existingTasteExtra.remove();
  }

  if (Array.isArray(booth.activities) && booth.activities.length > 0) {
    const tasteWrap = document.createElement("div");
    tasteWrap.id = "tasteScienceExtra";
    tasteWrap.className = "taste-science-extra";

    const heading = document.createElement("h3");
    heading.textContent = "활동 알아보기";
    tasteWrap.appendChild(heading);

    const activityButtons = document.createElement("div");
    activityButtons.className = "taste-activity-buttons";

    const activityPoster = document.createElement("div");
    activityPoster.className = "taste-activity-poster";

    booth.activities.forEach(activity => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = activity.name;
      button.className = "taste-activity-button";

      button.addEventListener("click", () => {
        activityPoster.innerHTML = "";

        const image = document.createElement("img");
        image.src = activity.image;
        image.alt = `${activity.name} 포스터`;
        image.loading = "lazy";

        activityPoster.appendChild(image);
      });

      activityButtons.appendChild(button);
    });

    tasteWrap.appendChild(activityButtons);
    tasteWrap.appendChild(activityPoster);

    const modalMeta = modal.querySelector("#modalMeta");

    if (modalMeta) {
      modalMeta.insertAdjacentElement("afterend", tasteWrap);
    }
  }

  // 이전 부스의 추가 정보 제거
  const existingExtra = modal.querySelector("#makingDeconExtra");

  if (existingExtra) {
    existingExtra.remove();
  }

  // 메이킹디콘 팀별 설명과 참여 안내
  if (Array.isArray(booth.teams) && booth.teams.length > 0) {
    const extraWrap = document.createElement("div");
    extraWrap.id = "makingDeconExtra";
    extraWrap.className = "making-decon-modal-extra";

    const teamGrid = document.createElement("div");
    teamGrid.className = "making-decon-teams";

    
   booth.teams.forEach(team => {
  const card = document.createElement("div");
  card.className = "making-decon-team-card";

  card.innerHTML = `
    <span class="team-badge">${team.category}</span>
    <strong>${team.title}</strong>
    <p>${team.desc}</p>
  `;

  if (team.category === "로봇 팀") {
    const detailButton = document.createElement("button");
    detailButton.type = "button";
    detailButton.textContent = "자세히 알아보기 ↓";
    detailButton.className = "robot-detail-button";

    const media = document.createElement("div");
    media.hidden = true;
    media.className = "robot-team-media";

    media.innerHTML = `
      <h3>로봇팀 활동 소개</h3>

      <div>
        <h4>① 로봇팀 활동 사진</h4>
        <img
          src="assets/robot-team-photo.webp.png"
          alt="로봇팀 활동 사진"
          loading="lazy"
          style="width:100%;height:auto;border-radius:10px;"
        >
      </div>

      <div>
        <h4>② 로봇 작동 영상</h4>
        <video
          controls
          playsinline
          preload="metadata"
          style="width:100%;max-height:520px;background:#000;border-radius:10px;"
        >
          <source src="assets/robot-team-video.mp4" type="video/mp4">
          브라우저에서 영상을 재생할 수 없습니다.
        </video>
      </div>
    `;

    detailButton.addEventListener("click", () => {
      media.hidden = !media.hidden;
      detailButton.textContent = media.hidden
        ? "자세히 알아보기 ↓"
        : "접기 ↑";
    });

    card.appendChild(detailButton);
    card.appendChild(media);
  }

  teamGrid.appendChild(card);
});

// 팀 카드 목록을 추가
extraWrap.appendChild(teamGrid);

    

    if (booth.notice) {
      const noticeBox = document.createElement("div");
      noticeBox.className = "making-decon-notice";

      noticeBox.innerHTML = `
        <div class="notice-title">체험 참여 안내</div>
        <ul>
          <li><strong>[1부]</strong> ${booth.notice.part1.replace("1부 · ", "")}</li>
          <li><strong>[2부]</strong> ${booth.notice.part2.replace("2부 · ", "")}</li>
        </ul>
      `;

      extraWrap.appendChild(noticeBox);
    }

    const modalMeta = modal.querySelector("#modalMeta");

    if (modalMeta) {
      modalMeta.insertAdjacentElement("afterend", extraWrap);
    }
  }

  modal.hidden = false;
  document.querySelector("#modalClose").focus();
}

function createBoothPin(booth) {
  const pin = document.createElement("button");
  pin.className = "booth-pin";
  pin.type = "button";

  if (booth.id === 12) {
    pin.classList.add("booth-pin--makingdecon");
  }

  if (booth.zone === "center") {
    pin.innerHTML = `
      <div class="center-track-visual" aria-hidden="true">
        <div class="center-track-oval">
          <span class="track-pt pt-start">시작</span>
          <span class="track-pt pt-gift">선물던지기</span>
          <span class="track-pt pt-crosswalk">횡단보도</span>
          <span class="track-pt pt-quiz">인물퀴즈</span>
          <span class="track-pt pt-dart">다트</span>
          <div class="center-track-core">
            <span class="track-tree">🎄</span>
            <strong>${booth.name}</strong>
          </div>
        </div>
      </div>
    `;
  } else {
    const clubHtml = booth.club ? `<small>${booth.club}</small>` : "";

    const stickersHtml = booth.id === 12
      ? `
        <span class="decon-stickers" aria-hidden="true">
          <i class="sticker sticker-tree">🎄</i>
          <i class="sticker sticker-santa">🎅</i>
          <i class="sticker sticker-car">🚙</i>
          <i class="sticker sticker-bot">🤖</i>
        </span>
      `
      : "";

    pin.innerHTML = `${stickersHtml}<strong>${booth.name}</strong>${clubHtml}`;
  }

  pin.addEventListener("click", () => openBooth(booth.id));

  return pin;
}

function renderBooths() {
  const leftCol = document.createElement("div");
  leftCol.className = "floor-col floor-left";

  const centerCol = document.createElement("div");
  centerCol.className = "floor-col floor-center";

  const stageRow = document.createElement("div");
  stageRow.className = "floor-stage-row";

  const rightCol = document.createElement("div");
  rightCol.className = "floor-col floor-right";

  const mainZoneBox = document.createElement("div");
  mainZoneBox.className = "floor-main-zone";
  mainZoneBox.innerHTML = `<div class="floor-main-title">본관 (혜원짐 · 미술실)</div><div class="floor-main-pins"></div>`;
  const mainPinsWrap = mainZoneBox.querySelector(".floor-main-pins");

  BOOTHS.forEach(booth => {
    const pin = createBoothPin(booth);

    if (booth.zone === "stage-left" || booth.zone === "stage-right") {
      stageRow.appendChild(pin);
    } else if (booth.zone === "center") {
      pin.classList.add("center-pin");
      centerCol.appendChild(pin);
    } else if (booth.zone === "left") {
      leftCol.appendChild(pin);
    } else if (booth.zone === "right") {
      rightCol.appendChild(pin);
    } else if (booth.zone === "main") {
      pin.classList.add("booth-pin--main");
      mainPinsWrap.appendChild(pin);
    }
  });

  centerCol.prepend(stageRow);
  boothGrid.innerHTML = "";
  boothGrid.append(leftCol, centerCol, rightCol, mainZoneBox);

  // 부스 목록: '무대앞 중앙*' 제외 + 가나다순 정렬 + 메이킹디콘 꾸미기
  const sortedListBooths = BOOTHS
    .filter(booth => booth.zone !== "center")
    .sort((a, b) => a.name.localeCompare(b.name, "ko"));

  boothList.innerHTML = "";

  sortedListBooths.forEach(booth => {
    const item = document.createElement("button");
    item.type = "button";

    if (booth.id === 12) {
      item.className = "booth-list-item--makingdecon";
      item.innerHTML = `
        <span class="decon-stickers" aria-hidden="true">
          <i class="sticker sticker-tree">🎄</i>
          <i class="sticker sticker-santa">🎅</i>
          <i class="sticker sticker-car">🚙</i>
          <i class="sticker sticker-bot">🤖</i>
        </span>
        <strong>${booth.name}</strong>
      `;
    } else {
      item.textContent = booth.name;
    }

    item.addEventListener("click", () => openBooth(booth.id));
    boothList.appendChild(item);
  });
}


function renderPerformances() {
  const tbody = document.querySelector("#performanceTable");
  tbody.innerHTML = "";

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
  list.innerHTML = "";

  MEAL_DATA.menu.forEach(food => {
    const item = document.createElement("li");
    item.textContent = food;
    list.appendChild(item);
  });

  document.querySelector("#allergyNote").textContent = MEAL_DATA.allergy;
}

document.querySelector("#modalClose").addEventListener("click", () => {
  modal.hidden = true;
});

modal.addEventListener("click", event => {
  if (event.target === modal) {
    modal.hidden = true;
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    modal.hidden = true;
  }
});

const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

renderBooths();
renderPerformances();
renderMeal();


// 메이킹디콘 1부 구글 시트 실시간 선착순 10명 예약 연동
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxqzzdD3IcjJidgLf6HHJczsoXXLaucC0yOAQakSdaUX0OXwVDH-dG3buCkshXuwhRuzg/exec";

// 예약 오픈 시간 (한국 시간 2026년 12월 18일 오전 9시)
const RESERVE_OPEN_TIME = new Date("2026-12-18T09:00:00+09:00").getTime();

const deconReserveForm = document.querySelector("#deconReserveForm");
const reserveStatusText = document.querySelector("#reserveStatusText");
const reserveSubmitBtn = document.querySelector("#reserveSubmitBtn");
const reserveResultEl = document.querySelector("#reserveResult");
const reserveClosedNotice = document.querySelector("#reserveClosedNotice");

function isBeforeOpenTime() {
  return Date.now() < RESERVE_OPEN_TIME;
}

function applyBeforeOpenState() {
  if (reserveStatusText) {
    reserveStatusText.innerHTML = `<strong>오전 9시 오픈 예정</strong>`;
  }
  if (deconReserveForm) {
    deconReserveForm.hidden = true;
  }
  if (reserveClosedNotice) {
    reserveClosedNotice.hidden = true;
  }
  if (reserveResultEl) {
    reserveResultEl.hidden = false;
    reserveResultEl.className = "reserve-result is-error";
    reserveResultEl.innerHTML = `
      <strong>지금은 예약 가능 시간이 아닙니다.</strong><br>
      오늘(12월 18일) 오전 9시부터 선착순 10명 예약이 시작됩니다.
    `;
  }
}

function applyClosedState() {
  if (reserveStatusText) {
    reserveStatusText.innerHTML = `<strong>마감 완료</strong> (10 / 10명)`;
  }
  if (deconReserveForm) {
    deconReserveForm.hidden = true;
  }
  if (reserveClosedNotice) {
    reserveClosedNotice.hidden = false;
  }
}

function applyOpenState(remain) {
  if (reserveStatusText) {
    reserveStatusText.innerHTML = `잔여 인원: <strong>${remain}</strong> / 10명`;
  }
  if (deconReserveForm) {
    deconReserveForm.hidden = false;
  }
  if (reserveClosedNotice) {
    reserveClosedNotice.hidden = true;
  }
  if (reserveResultEl && reserveResultEl.textContent.includes("예약 가능 시간이 아닙니다")) {
    reserveResultEl.hidden = true;
  }
}

async function syncSeatStatus() {
  if (!deconReserveForm || !APPS_SCRIPT_URL.startsWith("http")) {
    return;
  }

  // 오전 9시 전이면 예약 막기
  if (isBeforeOpenTime()) {
    applyBeforeOpenState();
    return;
  }

  try {
    const res = await fetch(APPS_SCRIPT_URL);
    const data = await res.json();

    if (data.closed) {
      applyClosedState();
    } else {
      applyOpenState(data.remain);
    }
  } catch {
    if (reserveStatusText) {
      reserveStatusText.textContent = "선착순 10명 접수 중";
    }
  }
}

if (deconReserveForm) {
  syncSeatStatus();

  deconReserveForm.addEventListener("submit", async event => {
    event.preventDefault();

    // 제출 시점에도 오전 9시 전인지 한 번 더 체크
    if (isBeforeOpenTime()) {
      applyBeforeOpenState();
      return;
    }

    const studentId = document.querySelector("#resStudentId").value.trim();
    const name = document.querySelector("#resName").value.trim();
    const phone = document.querySelector("#resPhone").value.trim();

    if (!studentId || !name || !phone) {
      return;
    }

    reserveSubmitBtn.disabled = true;
    reserveSubmitBtn.textContent = "예약 확인 중...";
    reserveResultEl.hidden = true;

    try {
      const res = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify({
          studentId,
          name,
          phone
        })
      });

      const data = await res.json();

      if (data.ok) {
        deconReserveForm.reset();

        reserveResultEl.hidden = false;
        reserveResultEl.className = "reserve-result is-success";
        reserveResultEl.innerHTML = `
          <strong>예약 완료! (${data.order}번째 / 10명)</strong><br>
          ${studentId} ${name}님, 1부 예약이 접수되었습니다.
        `;

        if (data.closed) {
          applyClosedState();
        } else {
          applyOpenState(data.remain);
        }
      } else if (data.reason === "closed") {
        applyClosedState();
      } else if (data.reason === "duplicate") {
        reserveResultEl.hidden = false;
        reserveResultEl.className = "reserve-result is-error";
        reserveResultEl.textContent = `학번 ${studentId}님은 이미 1부 예약이 완료되었습니다.`;
      }
    } catch {
      reserveResultEl.hidden = false;
      reserveResultEl.className = "reserve-result is-error";
      reserveResultEl.textContent = "일시적인 연결 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.";
    } finally {
      reserveSubmitBtn.disabled = false;
      reserveSubmitBtn.textContent = "1부 예약 신청하기";
    }
  });
}

// 체육관 / 콘서트홀 좌석 배치도 탭 전환
document.addEventListener("click", (event) => {
  const tab = event.target.closest(".seating-tab");
  if (!tab) return;

  const targetId = tab.dataset.seatingTarget;
  if (!targetId) return;

  document.querySelectorAll(".seating-tab").forEach((btn) => {
    const isActive = btn === tab;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  document.querySelectorAll(".seating-panel").forEach((panel) => {
    panel.hidden = panel.id !== targetId;
  });
});

