# The Game Of Earth

실제 지도, 지금 이 순간의 날씨, 실제 해의 위치로 만든 한국을 걸어 다니는 웹 게임입니다.
설치 없이 크롬이나 삼성 인터넷에서 열립니다. (WebGL2 필요)

## 켜는 방법

빌드 과정이 없습니다. 이 폴더를 그대로 GitHub Pages에 올리면 됩니다.

1. 저장소에 이 폴더의 내용을 올립니다.
2. 저장소의 Settings > Pages 에서 Branch를 `main`, 폴더를 `/ (root)` 로 고릅니다.
3. 1~2분 뒤 `https://아이디.github.io/저장소이름/` 에서 열립니다.

파이어베이스를 연결하기 전에는 **체험 모드**(이 기기에만 저장, 혼자 플레이)로 동작합니다.

## 파이어베이스 연결

1. [파이어베이스 콘솔](https://console.firebase.google.com)에서 프로젝트를 만들고 웹 앱을 추가합니다.
2. Authentication > 로그인 방법에서 **Google**과 **이메일/비밀번호**를 켭니다.
3. Authentication > 설정 > 승인된 도메인에 `아이디.github.io` 를 추가합니다.
4. Realtime Database를 만들고, 규칙 탭에 `database.rules.json` 내용을 붙여 넣고 게시합니다.
5. 프로젝트 설정에서 받은 값 5개를 `js/config.js` 맨 위 `firebaseConfig` 에 넣습니다.

`firebaseConfig` 값은 공개되어도 되는 식별자이고, 데이터는 4번의 규칙이 지킵니다.

## 조작

| | PC | 휴대폰 |
|---|---|---|
| 걷기 / 뛰기 | WASD / Shift | 왼쪽 끌기 / 끝까지 밀기 |
| 둘러보기 | 마우스 | 오른쪽 끌기 |
| 말 걸기 | E | 사람 앞에서 오른쪽 톡 |
| 채팅 (자동으로 읽어 줌) | T | 왼쪽 위 작은 버튼 |
| 목소리로 말하기 | G | 마이크 버튼 |
| 화면 메뉴 | U | 왼쪽 위 작은 버튼 |
| 지도 / 설정 / 꾸미기 / 동작 | M / O / I / R | 메뉴 버튼 |
| 1인칭·3인칭 | V | 시점 버튼 |

## 폴더

- `js/config.js` 설정값 (파이어베이스, 지도·날씨 서버 주소)
- `js/world.worker.js` 지도 자료를 건물·길·지형으로 바꾸는 부분 (원본 `src/world.worker.src.js`, esbuild로 묶음)
- `js/` 하늘, 물, 눈·비, 사람, 옷, 상점, 전광판, 교통, 음성, 온라인
- `assets/ads/` 전광판 광고 영상 130편 (모두 가상 브랜드)

## 실제와 다른 점

- 건물의 위치·윤곽·층수·이름은 OpenStreetMap 자료입니다. 높이가 없는 건물은 넓이와 종류로 추정하고, 외벽 무늬는 규칙으로 만듭니다. 스트리트뷰 사진은 쓰지 않습니다.
- 1층 상점은 지도에 등록된 가게만 나오고, 안쪽 배치는 업종별 규칙으로 만듭니다.
- 날씨는 기상 모델의 현재값입니다. 관측소 실측과 조금 다를 수 있습니다.

## 자료 출처

- 지도 © [OpenStreetMap 기여자](https://www.openstreetmap.org/copyright) (ODbL), OpenMapTiles, OpenFreeMap
- 고도 Mapzen Terrain Tiles (AWS Open Data)
- 날씨 [Open-Meteo](https://open-meteo.com/) (CC BY 4.0), 예비 [MET Norway](https://api.met.no/) (CC BY 4.0)
- 장소 찾기 Photon, 예비 Nominatim
- 사람 모델 MakeHuman (CC0), ara3d (MIT)
- 동작 mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.
- 목소리 Supertonic 3 (OpenRAIL-M)
- 별 d3-celestial (BSD), 나무 ez-tree (MIT), 3D three.js (MIT)
