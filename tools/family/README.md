# 우준앱 코드 조각

배포되는 건 저장소 맨 위 `index.html` 한 파일이에요(오프라인·느린 인터넷에서도 한 번에 열리게).
고칠 때는 이 폴더의 조각을 고치고 합쳐요.

```
python3 tools/family/build.py   # 조각 → index.html
python3 tools/family/split.py   # index.html → 조각 (index.html을 직접 고쳤을 때 다시 맞추기)
```

- `index.src.html` : 화면 뼈대(HTML). `<!--@inc js/...-->` 자리에 조각이 들어가요.
- `js/`, `css/` : 들어가는 순서대로 번호가 붙어 있어요. 번호 순서가 곧 실행 순서예요.
- build.py는 index.html이 조각과 따로 고쳐져 있으면 덮어쓰지 않고 멈춰요.

| 파일 | 크기 | 첫 설명 |
|---|---|---|
| js/002-base.js | 2KB | 브라우저 기본 알림창(woojun-family.web.app 내용:) 대신 앱 테마 알림 |
| js/005-base.js | 0KB |  |
| js/008-voice.js | 1KB |  |
| js/015-meals.js | 6KB |  |
| js/016-tasks.js | 2KB |  |
| js/017-growth.js | 24KB | 성장·발달: 개월별 발달 체크 (참고용 안내 문구는 일반적인 발달 이정표를 쉬운 말로 직접 정리) |
| js/018-base.js | 1KB | 식재료 알레르기 반응 종류 |
| js/019-childcare.js | 33KB | 홈 화면: 2페이지(옆으로 넘기기) + 위젯 순서/페이지 설정 + 육아 시계 위젯 |
| js/020-base.js | 6KB | 공통 선택 UI: 날짜(date) · 기간(range) · 월(month) — 앱 전체에서 이 모듈 하나만 사용 |
| js/021-base.js | 2KB |  |
| js/023-calendar.js | 103KB | 모든 기존 앱 저장 동작을 감지해 Firebase 동기화 대기열에 전달 |
| js/024-sync.js | 40KB | www.gstatic.com/firebasejs/13.4.0/firebase-app.js"; |
| js/025-base.js | 1KB |  |
| js/026-base.js | 7KB | family_ 접두어가 없어 클라우드 동기화 대상이 아님 |
| js/027-base.js | 3KB | Remove legacy navigation affordances if any earlier rendering pass rec |
| js/028-base.js | 0KB | Calendar close: capture the actual tap before any nested modal listene |
| js/029-base.js | 1KB | Handle the tap at pointer-down so the date cell underneath cannot rece |
| js/030-base.js | 0KB | Calendar close is handled on pointer-down, above any date-cell hit tar |
| js/031-tasks.js | 1KB | Shorten only the large home tile label; preserve its destination and s |
| js/032-calendar.js | 6KB | Intentionally do not focus an input or open the keyboard. |
| js/033-calendar.js | 2KB | Keep the page behind either calendar overlay stationary; only the over |
| js/034-base.js | 0KB | Closing the add form releases the fixed background scroll lock. |
| js/035-base.js | 0KB |  |
| js/036-calendar.js | 9KB | Day selection uses a capture handler so the selected date and lower de |
| js/037-base.js | 2KB | Save the family profile directly before legacy handlers run. This guar |
| js/038-calendar.js | 3KB | month/year chooser closes when tapping anywhere outside; month label c |
| js/039-calendar.js | 0KB | Close the calendar search field when the user taps blank calendar spac |
| js/040-calendar.js | 1KB |  |
| js/041-base.js | 0KB |  |
| js/042-growth.js | 19KB |  |
| js/043-meals.js | 8KB |  |
| js/045-base.js | 0KB |  |
| js/047-base.js | 1KB | 팝업 대신: 누른 칸 바로 아래에 목록이 펼쳐지고 그 자리에서 고름 |
| js/051-meds.js | 227KB |  |
| js/052-base.js | 0KB |  |
| js/053-base.js | 3KB | Home overview: the existing mission design is untouched; tasks and sho |
| js/054-base.js | 1KB | Rebuild the home overview with separate, independent task and shopping |
| js/055-period.js | 3KB | Menstrual labels and controls |
| js/056-calendar.js | 4KB | family title sync moved to renderFamilyNameLabels() (no observer loop) |
| js/057-calendar.js | 1KB | Intercept the public navigation method so all entry paths are covered, |
| js/059-meals.js | 54KB | 식단표 첫 화면: 두 기능 중 하나를 선택한 뒤 해당 화면만 표시 |
| js/062-childcare.js | 36KB | 아이 이름 찾기: ① 정확히 일치 ② 첫째·둘째 ③ 비슷한 발음(자모 비교, 예: 연중·연준이→연준) — 못 찾으면 '' |
| js/063-ledger.js | 8KB | 금액은 새벽배송 기록에만 남김 (가계부는 '나의 가계부' 앱에서) |
| js/064-calendar.js | 9KB |  |
| js/065-base.js | 2KB |  |
| js/066-meals.js | 1KB | 식단표: 기록 보기 ↔ 저장 자리 바꾸기 |
| js/067-base.js | 7KB |  |
| js/068-base.js | 0KB |  |
| js/069-tasks.js | 1KB | 반복 할 일: 완료한 뒤 다음 주기에 다시 노출 |
| js/070-clothes.js | 1KB | 요일 고르기 (등원복·준비물 같은 모양). 아무것도 안 골랐으면 '요일' |
| js/072-base.js | 1KB |  |
| js/073-base.js | 8KB | 최종 팔레트: 색 정의는 CSS([data-pal]), 여기서는 역할만 지정 |
| js/074-ledger.js | 1KB | 가계부: 설정을 저장 왼쪽으로, 머리줄에는 홈으로만, 월 라벨 누르면 월 이동 |
| js/076-calendar.js | 14KB | 캘린더 자동 추가: 예약 캡처 사진(OCR) · 문자 붙여넣기 · 공유하기로 받은 내용 |
| js/078-tv.js | 17KB | TV 시청 시간 관리: 하루 최대 시간 · 타이머 · 누적 · 다 쓰면 음성+알람 (육아 기록 카드 + 홈 위젯) |
| js/080-sync.js | 1KB | github.com/asdfwes-cpu/woo-june-family-app/raw/main/woojun.apk'; /* AP |
| js/093-base.js | 0KB |  |
| js/094-base.js | 2KB |  |
| js/097-base.js | 0KB | 캘린더를 옆으로 밀면 한 달씩 넘어감 (왼쪽으로 밀면 다음 달) |
| js/098-tasks.js | 12KB | 할 일: 매주 반복에 요일(선택) → 그 요일 3일 전부터만 보임 / 완료한 할 일·장보기는 2일만 목록에, 홈 위젯에는 안  |
| js/099-meds.js | 12KB | 엄마아빠 투약: 약 등록(먹는 때·기간·메모) → 오늘 먹을 약을 눌러 체크, 최근 7일 기록 |
| js/100-base.js | 2KB | 자녀관리 켜기/끄기(자녀 없는 가족) + 첫째·둘째 삭제 |
| js/102-fridge.js | 8KB |  |
| js/104-growth.js | 3KB | ===== 앱 화면은 확대 안 되게 + 성장 그래프만 두 손가락 확대/축소 (문서 전체에서 한 번만 받음) ===== |
| js/106-childcare.js | 1KB | ===== 육아 기록 계산기: 가계부와 같은 그림·버튼 ===== |
| js/108-alarm.js | 0KB | ===== 안드로이드 앱에 바로 알람 맞추기 (TV 타이머처럼 지금 시작하는 알람: 서버를 기다리지 않음) ===== |
| js/109-tasks.js | 0KB | ===== 날짜가 바뀌면 화면 새로 고침: 앱을 며칠 켜 둔 채로 다시 열어도 '오늘' 식단·할 일·투약이 지난 날짜로 남지  |
| js/111-calendar.js | 7KB | ===== 다른 캘린더 가져오기: 구글·삼성 캘린더에서 내보낸 .ics (또는 .zip) 파일 ===== |
| js/112-calendar.js | 7KB | ===== 캘린더 색: 전에 쓴 색 다시 쓰기 + 색 이름표(생일·병원 등) ===== |
| js/113-clothes.js | 2KB | 등원복·준비물: 월~금 칸을 누르면 그 요일이 골라지고, 그날 적어 둔 내용이 입력칸에 들어와 바로 고칠 수 있음 |
| js/114-base.js | 8KB | 기념일 그림 (직접 그린 SVG, 이모지 아님). 노랑·보라·분홍 테마 색 |
| js/118-fridge.js | 65KB | ---------- 그림 (앱 파스텔 톤) ---------- |
| js/119-news.js | 1KB | 앱을 켜 둔 채 새 버전이 올라오면: 다시 볼 때(화면 켤 때) 확인해서 ‘새로 보기’ 안내 |
| js/121-base.js | 3KB | 글씨가 큰 폰(글자 크기 설정)에서도 버튼·칩·제목이 줄바꿈되지 않게: 넘치면 그 칸에 맞게 글씨를 조금씩 줄여요 (최소 72 |
| js/123-base.js | 3KB | 우리 테마 색 고르기: 기본(시스템) 색상 선택 창 대신 |
| js/124-meals.js | 1KB | 식단 추가: 스크롤해서 입력하지 않고 새 창(아래에서 올라오는 창)으로 |
| js/126-base.js | 1KB |  |
| js/127-diary.js | 78KB | ---------- 일정 꾸미기(일기) + 월·주·일 보기 ---------- |
| js/132-base.js | 0KB |  |
| js/135-calendar.js | 1KB |  |
| js/136-tasks.js | 5KB | 할 일: 캘린더에서 넣고 보기 (저장은 할 일 목록에) |
| js/138-tasks.js | 2KB | 할 일 화면: 체크 색 고르기 |
| js/140-tasks.js | 3KB | 체크리스트 입력 칸 (할 일 화면·캘린더 할 일) |
| js/144-base.js | 0KB |  |
| js/147-fridge.js | 2KB |  |
| css/001-base.css | 1KB |  |
| css/003-tv.css | 1548KB | Gowun Dodum (고운돋움) Copyright 2021 The Gowun Dodum Project Authors (htt |
| css/004-calendar.css | 16KB |  |
| css/006-base.css | 2KB |  |
| css/007-base.css | 5KB |  |
| css/009-base.css | 0KB |  |
| css/010-base.css | 3KB | 계산기: 입력·내역·통계·예산 줄 아래 따로 한 줄, 오른쪽 끝에 탭 한 칸 너비로 |
| css/011-base.css | 9KB |  |
| css/012-base.css | 2KB |  |
| css/013-base.css | 0KB | 하루종일 상자: 높이 제한(24px) 때문에 3줄 제목의 윗줄이 가려지던 문제 → 높이 제한 없애고 칸 너비만큼 쓰고 3줄까지 |
| css/014-base.css | 0KB |  |
| css/022-base.css | 1KB |  |
| css/044-base.css | 2KB |  |
| css/046-calendar.css | 0KB |  |
| css/048-base.css | 1KB |  |
| css/049-base.css | 0KB |  |
| css/050-base.css | 3KB |  |
| css/058-base.css | 1KB |  |
| css/060-base.css | 1KB |  |
| css/061-base.css | 11KB |  |
| css/071-calendar.css | 72KB | 함께 쓰는 가족 |
| css/075-widget.css | 11KB | 홈 2페이지 |
| css/077-base.css | 1KB |  |
| css/079-base.css | 4KB |  |
| css/081-base.css | 1KB |  |
| css/082-base.css | 0KB |  |
| css/083-base.css | 2KB |  |
| css/084-base.css | 0KB |  |
| css/085-base.css | 0KB |  |
| css/086-base.css | 0KB | A: 단독 버튼은 기존 삭제 버튼과 같은 연보라 단색 |
| css/087-base.css | 0KB |  |
| css/088-base.css | 12KB |  |
| css/089-base.css | 9KB |  |
| css/090-base.css | 1KB | 캘린더 상세보기 (새로 정리): 내용 / 시간 / 위치 / 메모 한 줄씩 |
| css/091-period.css | 1KB | 날짜 칸 줄 배치: 날짜(24px) 다음 1번째 줄=공휴일 이름, 5번째 줄=스티커, 7번째(마지막) 줄=생리·가임기 띠. 한 |
| css/092-base.css | 0KB |  |
| css/095-growth.css | 1KB | 식재료 '태어난 지': 성장발달의 태어난 지와 똑같은 모양 (글자 폭만큼만 노랑→보라→분홍 그라데이션) |
| css/096-base.css | 0KB | 준비물 줄과 다음 아이 칩 사이 여백 |
| css/101-base.css | 1KB |  |
| css/103-base.css | 2KB |  |
| css/105-base.css | 1KB |  |
| css/107-base.css | 1KB |  |
| css/110-base.css | 3KB |  |
| css/115-base.css | 2KB |  |
| css/116-base.css | 1KB | 나란히 있는 버튼: 취소·저장처럼 옅은 보라 → 진한 보라 |
| css/117-fridge.css | 22KB | 설정·저장 버튼과 같은 그라데이션 상자 |
| css/120-base.css | 0KB |  |
| css/122-base.css | 2KB |  |
| css/125-base.css | 0KB |  |
| css/128-base.css | 10KB |  |
| css/129-base.css | 7KB |  |
| css/130-base.css | 5KB |  |
| css/131-calendar.css | 1KB |  |
| css/133-base.css | 0KB |  |
| css/134-calendar.css | 0KB |  |
| css/137-base.css | 0KB |  |
| css/139-base.css | 0KB |  |
| css/141-base.css | 2KB |  |
| css/142-base.css | 0KB |  |
| css/143-diary.css | 1KB | 일기장 글씨·여백을 종이 너비에 비례 → 쓸 때와 볼 때 줄바꿈이 같게 |
| css/145-base.css | 0KB |  |
| css/146-fridge.css | 0KB |  |
| css/148-base.css | 3KB | Family/child settings accordion: text and chevron only, no enclosing b |
| css/149-base.css | 1KB |  |
| css/150-fridge.css | 11KB | 캘린더 겹침 순서: 일정 글씨(기간 막대 포함) > 사진 스티커 > 생리·가임기 막대 |
