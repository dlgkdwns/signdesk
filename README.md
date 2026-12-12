# SignDesk

> 한국어를 몰라 간판을 읽기 어려웠던 외국인을 위한 간판 단어 학습 앱 (영어 · 일본어 · 한국어)

실제 한국 거리의 간판 사진으로 단어의 **뜻과 발음**을 배우고, 퀴즈로 확인하는 모바일 학습 앱입니다.
중간고사 대체과제(생성형 AI)로 제작했습니다.

## 주요 기능

**학습**
- 카테고리 11개, 간판 단어 카드 99개 (안내문, 경고문, 날씨, 카페, 식당, 놀이시설, 쇼핑/생활, 공공기관, 한국 지역 이름, 이동수단, 안내/시설)
- 영어 · 일본어 · 한국어 3개 언어 지원
- 한국어·영어·발음(로마자)으로 단어 검색
- 카드를 눌러 뜻과 설명 보기, 한국어 발음 듣기(TTS)
- 체크 / 엑스 버튼으로 아는 단어와 모르는 단어 나눠 학습, 하트로 저장
- 퀴즈 3유형(직접 입력, 철자 고르기, 소리 듣고 고르기), 20초 후 초성 힌트, 틀린 문제 다시 풀기
- 공지사항, 이벤트, 문의사항 화면. 문의사항은 글쓰기와 목록이 동작하고, 공지사항·이벤트는 `design/notices.json`, `design/events.json`에 항목을 넣으면 표시됩니다. (서버가 없는 과제용 앱이라 현재는 내용이 비어 있고 안내 문구가 나옵니다.)

**신규 기능 5가지**
1. 첫 실행 화면: 언어 선택 → 앱 소개
2. 튜토리얼: 18단계 안내, 메뉴에서 다시 보기
3. 출석체크: 달력 표시, 연속 출석일
4. 단어 강조 ON/OFF: 간판 카드의 강조 박스를 켜고 끄기
5. 랭킹: 가장 많이 누르고 / 맞히고 / 틀린 간판 순위 (내 활동 기준)

## 폴더 구성

| 폴더 / 파일 | 내용 |
|---|---|
| `design/` | 앱 화면 소스(`index.html` 한 파일)와 이미지(`img/`), 이미지 프롬프트(`prompts/`) |
| `android-app/` | 웹 화면을 Android 앱으로 포장한 프로젝트 (Capacitor + 한국어 TTS 플러그인) |
| `PRD_SRS.md` | 요구사항 정의서 (PRD + SRS) |
| `qa/` | QA 점검 보고서 1~3차 (근거 스크린샷은 용량 때문에 아직 올리지 않았습니다) |

## 실행 방법

### 1) 웹으로 바로 보기
**https://dlgkdwns.github.io/signdesk/** 에서 바로 실행해 볼 수 있습니다. (휴대폰 화면 크기로 보면 가장 잘 보입니다.)

내려받아 실행하려면 `design/index.html`을 브라우저로 엽니다. (`img/` 폴더와 같은 위치에 있어야 이미지가 보입니다.)
발음 듣기는 브라우저의 음성 기능을 사용합니다.

### 2) Android 앱 설치하기
[Releases](../../releases)에서 `SignDesk-v1.0-debug.apk`를 내려받아 Android 휴대폰에 설치합니다.
("출처를 알 수 없는 앱" 설치 허용이 필요하고, 디버그용이라 스토어에는 등록하지 않았습니다.)

### 3) Android 앱 직접 빌드하기
필요한 것: Node.js, JDK 21, Android SDK

Gradle이 Android SDK를 찾을 수 있어야 합니다. 환경 변수 `ANDROID_HOME`에 SDK 경로를 지정하거나, `android-app/android/local.properties` 파일에 `sdk.dir=SDK경로`를 적어 둡니다. (Android Studio로 폴더를 열면 `local.properties`가 자동으로 만들어집니다.)

```bash
cd android-app
npm install
# design 폴더의 index.html, events.json, notices.json, img 폴더를 android-app/www 로 복사
npx cap sync android
cd android
./gradlew assembleDebug
```

설치 파일은 `android-app/android/app/build/outputs/apk/debug/app-debug.apk`에 만들어집니다.

## 사용 기술
- 화면: HTML / CSS / JavaScript (단일 파일, 프레임워크 없음)
- 앱 포장: Capacitor 8 (Android)
- 한국어 발음: Android TextToSpeech를 연결한 자체 플러그인 (`KoTtsPlugin.java`)

## AI 활용
- 코딩, 화면 수정, 점검: Claude (Claude Code)
- 간판 이미지 생성: Gemini
- 개발 방식: PRD+SRS 문서 → HTML 시안 → Android 앱, QA 보고서 3회, "재현 → 수정 → 재검증" 순서로 수정

## 출처 / 라이선스
- 글꼴: Pretendard (SIL Open Font License 1.1)
- 아이콘: Material Symbols (Apache License 2.0)
- 간판 사진과 일러스트는 이 앱을 위해 생성한 이미지입니다.

## 제작
컴퓨터공학부 이항준 (20221058)
