// ══════════════════════════════════════════════════════
// Firebase 설정
// ══════════════════════════════════════════════════════
// 1. https://console.firebase.google.com 접속
// 2. 새 프로젝트 생성 → 웹 앱 추가
// 3. 아래 값을 Firebase 콘솔에서 복사해서 붙여넣기
// 4. Firestore Database → 테스트 모드로 시작
// ══════════════════════════════════════════════════════

var firebaseConfig = {
  apiKey: "AIzaSyB0TUOeqDFVssDCeKmlGL7iw0Pdb_Anins",
  authDomain: "my-voting-app-94ee9.firebaseapp.com",
  projectId: "my-voting-app-94ee9",
  storageBucket: "my-voting-app-94ee9.firebasestorage.app",
  messagingSenderId: "864587066543",
  appId: "1:864587066543:web:836d816263c248d11cb85a"
};

// ══════════════════════════════════════════════════════
// 관리자 사용자 ID 목록
// 카카오 로그인 후 콘솔에서 확인한 ID를 입력하세요
// 형식: 'kakao_123456789'
// ══════════════════════════════════════════════════════
var adminIds = [
  'kakao_YOUR_KAKAO_USER_ID',
  'naver_YOUR_NAVER_USER_ID'
];
