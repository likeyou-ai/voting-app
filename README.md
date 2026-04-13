# 모바일 투표 시스템 - 설치 가이드

## 📁 파일 구조
```
voting-app/
├── index.html          ← 메인 앱
├── firebase-config.js  ← Firebase 설정 (수정 필요)
├── kakao-config.js     ← 카카오/네이버 설정 (수정 필요)
├── naver-callback.html ← 네이버 로그인 콜백
├── manifest.json       ← PWA 설정
└── README.md
```

---

## ✅ 배포 순서 (총 약 30분)

### 1단계: Firebase 설정 (10분)

1. https://console.firebase.google.com 접속
2. **프로젝트 만들기** 클릭
3. 프로젝트 이름 입력 → 생성 완료
4. **웹 앱 추가** (</> 아이콘) 클릭
5. 표시된 `firebaseConfig` 내용을 `firebase-config.js`에 복사
6. 왼쪽 메뉴 → **Firestore Database** → **데이터베이스 만들기** → 테스트 모드 선택
7. **규칙** 탭에서 아래 내용으로 교체 후 게시:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /polls/{pollId} {
      allow read: if true;
      allow create: if true;
      allow update: if true;
    }
  }
}
```

---

### 2단계: 카카오 로그인 설정 (10분)

1. https://developers.kakao.com 접속 → 로그인
2. **내 애플리케이션** → **애플리케이션 추가**
3. 앱 이름 입력 → 저장
4. **앱 키** → **JavaScript 키** 복사 → `kakao-config.js`의 `kakaoAppKey`에 붙여넣기
5. 왼쪽 메뉴 **플랫폼** → **Web** → **사이트 도메인** 등록:
   - `https://YOUR_PROJECT.vercel.app`
6. 왼쪽 메뉴 **카카오 로그인** → **활성화** ON
7. **Redirect URI** 추가: `https://YOUR_PROJECT.vercel.app`
8. **동의항목** → 닉네임 필수 동의 설정

---

### 3단계: 네이버 로그인 설정 (선택, 10분)

> ⚠️ 네이버 로그인은 서버가 필요합니다.
> 간단히 카카오만 먼저 사용하고, 네이버는 나중에 추가해도 됩니다.

1. https://developers.naver.com 접속
2. **Application** → **애플리케이션 등록**
3. **네이버 로그인** API 선택
4. **Callback URL**: `https://YOUR_PROJECT.vercel.app/naver-callback.html`
5. **Client ID** 복사 → `kakao-config.js`의 `naverClientId`에 붙여넣기

---

### 4단계: Vercel 배포 (5분)

#### 방법 A: 드래그앤드롭 (가장 쉬움)
1. https://vercel.com 접속 → 회원가입 (GitHub로)
2. **Add New Project** → 폴더 업로드 또는 GitHub 연결
3. 이 폴더 전체를 드래그 → 배포

#### 방법 B: CLI
```bash
npm i -g vercel
cd voting-app
vercel
```

---

### 5단계: 관리자 ID 등록

1. 앱에 카카오로 로그인
2. 브라우저 개발자 도구 → Console 탭에서 로그 확인
3. 출력된 ID (예: `kakao_12345678`)를 `firebase-config.js`의 `adminIds`에 추가
4. 다시 배포

---

## 🚀 기능 요약

| 기능 | 설명 |
|------|------|
| 카카오/네이버 로그인 | 본인 인증 |
| 관리자 | 투표 생성, 결과 확인, 종료/재개 |
| 일반 사용자 | 투표 참여, 중복 방지 |
| 마감 날짜/시간 | 자동 마감 처리 |
| 익명/기명 | 투표 생성 시 선택 |
| 결과 엑셀 다운로드 | .xlsx 파일로 저장 |
| PWA | 홈화면 추가 → 앱처럼 사용 |
| 실시간 업데이트 | Firebase로 결과 실시간 반영 |

---

## ❓ 문제 해결

**카카오 로그인이 안 돼요**
- 플랫폼에 현재 도메인이 등록되어 있는지 확인

**Firebase 연결이 안 돼요**
- `firebase-config.js`의 값이 정확한지 확인
- Firestore 규칙이 올바른지 확인

**데모 모드로 실행됩니다**
- `firebase-config.js`에 실제 설정값이 없으면 로컬 저장소 사용
- 새로고침 시 데이터 유지되지만 기기 간 공유 불가
