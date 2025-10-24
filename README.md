# 🔥 Tmitim - 열 관리 앱

React Native + Expo로 만든 스마트폰 사용 습관 관리 앱입니다.

## 📱 주요 기능

### 1. 가상 온도 시스템
- 📱 **폰 ON**: 가상 온도가 상승 (+0.5°/초)
- 📴 **폰 OFF**: 가상 온도가 하강 (-0.3°/초)
- 🌡️ **실시간 온도 게이지**: 시각적으로 현재 상태 확인

### 2. 잠금 시스템
- ⚠️ 임계치(100°) 도달 시 자동 잠금
- 📞 잠금 중에도 통화는 가능
- ⏰ 설정된 시간 동안 폰 사용 제한

### 3. 보상 시스템
- 🎁 **달성 목표**: 3일, 7일, 15일, 30일, 50일
- 🎯 **보상 종류**:
  - 아이템: 열 관리를 도와주는 도구
  - 치장품: 앱 꾸미기용 아이템

## 🚀 빠른 시작

### 필수 사항
- Node.js 18 이상
- 스마트폰 (Android 또는 iOS)
- Expo Go 앱 설치

### 1단계: 앱 실행

```bash
npm start
```

### 2단계: 스마트폰에서 실행

#### 방법 A: QR 코드 스캔 (권장)
1. 스마트폰에 **Expo Go** 앱 설치
   - [Android - Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)
2. Expo Go 앱을 열고 터미널에 표시된 **QR 코드 스캔**
3. 앱이 자동으로 로드됩니다! 🎉

#### 방법 B: Android 에뮬레이터
```bash
# Android Studio 에뮬레이터를 먼저 실행한 후
npm run android
```

## 🎮 앱 사용 방법

1. **🌡️ 온도 게이지**: 중앙의 원형 게이지가 현재 온도를 표시합니다
2. **📴 폰 OFF 버튼 클릭**: 폰을 켜면 온도가 상승합니다
3. **색상 변화 관찰**: 온도에 따라 초록 → 노랑 → 오렌지 → 빨강으로 변합니다
4. **📊 통계 카드**: 연속 성공 일수와 다음 보상까지 남은 날짜 표시
5. **⚠️ 100° 도달 시**: 화면 하단에 잠금 경고가 나타납니다

## 🏗️ 프로젝트 구조

```
tmitim/
├── App.js                          # 메인 앱 & 네비게이션
├── src/
│   ├── screens/
│   │   └── MainScreen.js          # 메인 화면
│   └── components/
│       ├── TemperatureGauge.js    # 온도 게이지
│       └── StatusCard.js           # 상태 카드
├── assets/                         # 앱 아이콘, 스플래시
├── package.json
└── app.json
```

## � 주요 라이브러리

- **React Native**: 0.74.5
- **Expo**: ~51.0.0
- **React Navigation**: 네비게이션
- **React Native SVG**: 온도 게이지
- **AsyncStorage**: 로컬 데이터 저장

## 🎨 디자인 컬러

- **Primary**: `#FF6B35` (주황)
- **Safe**: `#4CAF50` (초록)
- **Warning**: `#FFC107` (노랑)
- **Alert**: `#FF9800` (오렌지)
- **Danger**: `#F44336` (빨강)

## � 개발 팁

- **리로드**: 앱에서 흔들기 또는 `r` 키를 눌러 리로드
- **개발자 메뉴**: 앱에서 `d` 키
- **서버 종료**: 터미널에서 `Ctrl+C`

## 📝 라이선스

MIT License

---

**버전**: 1.0.0  
**최종 업데이트**: 2025-10-25

