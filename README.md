# 혜원여자고등학교 목련제 안내 사이트

## 파일
- `index.html`: 페이지 구조
- `style.css`: 디자인과 모바일 화면
- `script.js`: 부스/장기자랑/급식 데이터와 클릭 기능

## 내 컴퓨터에서 확인하기
1. ZIP 압축을 풉니다.
2. `index.html`을 브라우저에서 엽니다.
3. 부스 버튼을 눌러 상세 팝업이 열리는지 확인합니다.

## GitHub에 올리고 공개하기
1. GitHub에서 새 Repository를 만듭니다. 예: `mokryeon-festival`
2. 이 폴더 안의 파일 4개를 저장소 최상위(root)에 업로드합니다.
3. 저장소의 **Settings → Pages**로 이동합니다.
4. **Build and deployment**에서 `Deploy from a branch`를 선택합니다.
5. Branch는 `main`, 폴더는 `/ (root)`로 선택하고 Save를 누릅니다.
6. 잠시 기다린 뒤 Pages에 표시되는 주소로 접속합니다.

## 실제 축제 정보로 바꾸기
`script.js` 맨 위의 세 부분을 수정합니다.
- `BOOTHS`: 부스별 `name`, `club`, `program`, `location`, `time`
- `PERFORMANCES`: 공연 `order`, `team`, `song`, `note`
- `MEAL_DATA`: `date`, `menu`, `allergy`

현재 들어 있는 부스/공연/급식 정보는 모두 교체용 예시 데이터입니다.
실제 학교 정보로 확인한 뒤 공개하세요.

## 체육관 지도 주의
현재 지도는 클릭 기능 확인을 위한 단순 배치 예시입니다.
실제 체육관 도면과 부스 위치를 받아 `BOOTHS` 순서와 배치를 조정해야 합니다.
