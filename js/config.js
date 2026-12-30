// ============================================================
//  The Game Of Earth 설정
//  파이어베이스 콘솔 > 프로젝트 설정 > 내 앱(웹) 에서 받은 값을 아래에 붙여 넣으면
//  구글/이메일 로그인과 온라인(다른 플레이어·음성·채팅)이 켜집니다.
// ============================================================
export const firebaseConfig = {
  apiKey: 'AIzaSyB2p0b3dX_lky0OsxPg-JHJqXRlSo1s5NM', authDomain: 'the-game-of-earth-2711c.firebaseapp.com',
  databaseURL: 'https://the-game-of-earth-2711c-default-rtdb.asia-southeast1.firebasedatabase.app',
  projectId: 'the-game-of-earth-2711c', storageBucket: 'the-game-of-earth-2711c.firebasestorage.app',
  messagingSenderId: '596017989473', appId: '1:596017989473:web:48c1571af2d8159874a720'
};
export const CONFIG = {
  // 지도: OpenStreetMap 벡터 타일(매주 갱신). 앞의 주소가 실패하면 다음 주소를 시도
  vectorTileJSON: ['https://tiles.openfreemap.org/planet'],
  // 고도: Terrarium 형식 (AWS Open Data)
  elevation: 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',
  weather: 'https://api.open-meteo.com/v1/forecast',
  // 위 서버가 막히면(하루 사용량 초과 등) 노르웨이 기상청 자료로 대신한다
  weather2: 'https://api.met.no/weatherapi/locationforecast/2.0/complete',
  search: 'https://photon.komoot.io/api/',
  search2: 'https://nominatim.openstreetmap.org/search',
  // 사람 모델 자료(MakeHuman CC0). 비워 두면 jsDelivr CDN에서 받음
  humanAssets: 'https://cdn.jsdelivr.net/npm/ara3d-data@1.4.0/assets/',
  // NPC 신경망 음성(Supertonic 3, 한국어). 설정에서 켤 때만 약 145MB를 한 번 받음
  voiceCDN: 'https://cdn.jsdelivr.net/npm/', ortCDN: 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/',
  firebaseSDK: 'https://www.gstatic.com/firebasejs/12.6.0/',
  korea: { s: 33.0, n: 38.62, w: 124.5, e: 131.95 },
  // 브이월드(국토교통부) 웹지엘 3D지도 API 인증키: 실제 3D 건물. 등록한 사이트 주소에서만 쓸 수 있는 공개용 키
  vworldKey: '579AACE9-D184-4571-A84B-92E5B63C45F4',
  iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
};
export const online = () => !!(firebaseConfig.apiKey && firebaseConfig.databaseURL);
// 개발용: 로컬에서만 ?mock=1 로 가짜 지도 서버 사용
if (/^(127\.0\.0\.1|localhost)$/.test(location.hostname) && new URLSearchParams(location.search).has('mock')) { if (!/[?&]on\b/.test(location.search)) firebaseConfig.apiKey = ''; Object.assign(CONFIG, { vworldKey: /[?&]vw\b/.test(location.search) ? 'mock' : '', vworldMock: 1, vectorTileJSON: [location.origin + '/mock/planet'], elevation: location.origin + '/mock/elev/{z}/{x}/{y}.png', weather: location.origin + '/mock/weather', weather2: location.origin + '/mock/weather2', humanAssets: location.origin + '/ara/', search: location.origin + '/mock/search', voiceCDN: location.origin + '/voice/', ortCDN: location.origin + '/lab/node_modules/onnxruntime-web/dist/' }); }
