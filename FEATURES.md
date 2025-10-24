# 🔥 Tmitim - 실시간 폰 사용 모니터링 앱

## ✨ 새로운 기능

### 📱 실시간 화면 상태 자동 감지

앱이 **자동으로** 스마트폰의 사용 상태를 감지합니다:

- **포그라운드 (앱 사용 중)**: 온도 자동 상승
- **백그라운드 (앱 꺼짐)**: 온도 자동 하강
- 사용자가 수동으로 ON/OFF할 필요 없음!

### 🎯 사용자 정의 임계치

- 설정 버튼(⚙️)을 눌러 원하는 임계치 설정
- 50°C ~ 100°C 범위에서 선택 가능
- 내 스타일에 맞게 조절!

### 🔒 스마트 잠금 시스템

임계치에 도달하면:
1. 자동으로 **30분 잠금**
2. 잠금 중에도 **비상통화 가능** (911 등)
3. 잠금 타이머가 화면에 표시
4. 잠금 상태는 앱을 재시작해도 유지

### 💾 데이터 지속성

- **AsyncStorage** 사용
- 앱을 종료해도 온도 유지
- 잠금 상태도 계속 유지
- 설정도 자동 저장

---

## 🎮 사용 방법

### 1단계: 앱 실행
```bash
npm start
```

### 2단계: QR 코드 스캔
- Expo Go 앱으로 스캔
- 앱이 자동으로 로드됨

### 3단계: 사용 시작
1. **자동 감지 시작**: 앱이 자동으로 화면 상태 감지
2. **온도 게이지 확인**: 실시간 온도 변화 관찰
3. **임계치 설정**: ⚙️ 버튼으로 원하는 온도 설정
4. **자동 모니터링**: 이제 앱이 알아서 관리!

---

## 🔧 기술 스택

### 화면 상태 감지
```javascript
import { AppState } from 'react-native';

AppState.addEventListener('change', (nextAppState) => {
  if (nextAppState === 'active') {
    // 폰 사용 중 → 온도 상승
  } else {
    // 백그라운드 → 온도 하강
  }
});
```

### 데이터 저장
```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

// 온도 저장
await AsyncStorage.setItem('@temperature', temperature.toString());

// 온도 불러오기
const savedTemp = await AsyncStorage.getItem('@temperature');
```

### 잠금 로직
```javascript
if (temperature >= threshold && !isLocked) {
  setIsLocked(true);
  setLockTimeRemaining(30); // 30분
  // 실제 폰 잠금은 네이티브 모듈 필요
}
```

---

## 🎯 주요 개선사항

### Before (이전)
❌ 수동으로 ON/OFF 버튼 클릭  
❌ 임계치 고정 (100°)  
❌ 시뮬레이션만 가능  
❌ 데이터 저장 안됨

### After (현재)
✅ 자동으로 화면 상태 감지  
✅ 임계치 사용자 설정 (50~100°)  
✅ 실제 앱 상태 감지  
✅ AsyncStorage로 데이터 영구 저장  
✅ 잠금 상태 유지

---

## 📊 온도 계산 로직

```javascript
// 1초마다 업데이트
setInterval(() => {
  if (isPhoneActive) {
    // 포그라운드: +0.5°/초
    temperature += 0.5;
  } else {
    // 백그라운드: -0.3°/초
    temperature -= 0.3;
  }
  
  // 0° ~ 100° 범위 제한
  temperature = Math.max(0, Math.min(temperature, 100));
}, 1000);
```

---

## 🚀 다음 단계 (향후 개발)

### Phase 2: 네이티브 기능
- [ ] 실제 화면 ON/OFF 감지 (네이티브 모듈)
- [ ] 실제 폰 잠금 기능 (Android: Device Admin)
- [ ] 비상통화 화이트리스트

### Phase 3: 고급 기능
- [ ] 백그라운드 서비스 (앱 꺼져도 작동)
- [ ] 푸시 알림 (온도 경고)
- [ ] 사용 통계 및 그래프

### Phase 4: 보상 시스템
- [ ] 일일 목표 달성 체크
- [ ] 아이템 획득 시스템
- [ ] 치장품 적용

---

## 💡 테스트 방법

### 자동 감지 테스트
1. 앱 실행
2. 온도 게이지 확인 (포그라운드 → 온도 상승)
3. 홈 버튼 눌러 백그라운드로 이동
4. 다시 앱 열기 → 온도가 하강했는지 확인

### 임계치 테스트
1. ⚙️ 버튼 클릭
2. 임계치를 낮게 설정 (예: 50°)
3. 앱 사용하며 온도 상승 관찰
4. 50° 도달 시 잠금 알림 확인

### 데이터 지속성 테스트
1. 온도를 특정 값으로 올림
2. 앱 완전 종료
3. 앱 재실행
4. 온도가 그대로 유지되는지 확인

---

**만든이**: Tmitim Team  
**버전**: 2.0.0 (실시간 감지 버전)  
**업데이트**: 2025-10-25
