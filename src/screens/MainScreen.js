import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  TouchableOpacity,
  Animated,
} from 'react-native';
import TemperatureGauge from '../components/TemperatureGauge';
import StatusCard from '../components/StatusCard';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const MainScreen = () => {
  const [temperature, setTemperature] = useState(36.5); // 현재 온도
  const [isPhoneOn, setIsPhoneOn] = useState(false); // 폰 상태
  const [dayCount, setDayCount] = useState(0); // 성공한 날짜
  const [lockTime, setLockTime] = useState(0); // 잠금 시간 (분)
  
  const maxTemp = 100; // 최대 온도 (임계치)
  const targetTemp = 80; // 경고 온도
  
  const pulseAnim = new Animated.Value(1);

  // 온도 증가/감소 시뮬레이션
  useEffect(() => {
    const interval = setInterval(() => {
      setTemperature(prev => {
        if (isPhoneOn) {
          // 폰이 켜져있으면 온도 상승
          return Math.min(prev + 0.5, maxTemp);
        } else {
          // 폰이 꺼져있으면 온도 하강
          return Math.max(prev - 0.3, 0);
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPhoneOn]);

  // 임계치 도달 시 처리
  useEffect(() => {
    if (temperature >= maxTemp) {
      // 여기서 폰 잠금 로직 구현
      setLockTime(30); // 30분 잠금 (예시)
    }
  }, [temperature]);

  // 애니메이션 효과
  useEffect(() => {
    if (temperature > targetTemp) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [temperature > targetTemp]);

  const togglePhone = () => {
    setIsPhoneOn(!isPhoneOn);
  };

  const getTemperatureColor = () => {
    if (temperature < 40) return '#4CAF50'; // 안전 (초록)
    if (temperature < 60) return '#FFC107'; // 주의 (노랑)
    if (temperature < 80) return '#FF9800'; // 경고 (오렌지)
    return '#F44336'; // 위험 (빨강)
  };

  const getStatusMessage = () => {
    if (temperature < 40) return '안전 상태';
    if (temperature < 60) return '주의 필요';
    if (temperature < 80) return '경고 상태';
    return '위험! 임계치 근접';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>열 관리 시스템</Text>
        <Text style={styles.subtitle}>Tmitim</Text>
      </View>

      {/* 온도 게이지 */}
      <View style={styles.gaugeContainer}>
        <TemperatureGauge 
          temperature={temperature}
          maxTemp={maxTemp}
          color={getTemperatureColor()}
        />
        <Animated.View style={[
          styles.tempDisplay,
          { transform: [{ scale: pulseAnim }] }
        ]}>
          <Text style={[styles.tempValue, { color: getTemperatureColor() }]}>
            {temperature.toFixed(1)}°
          </Text>
          <Text style={styles.statusText}>{getStatusMessage()}</Text>
        </Animated.View>
      </View>

      {/* 상태 카드들 */}
      <View style={styles.statsContainer}>
        <StatusCard 
          icon="calendar"
          title="연속 성공"
          value={`${dayCount}일`}
          color="#2196F3"
        />
        <StatusCard 
          icon="trophy"
          title="다음 보상"
          value={`${Math.max(0, 3 - dayCount)}일 남음`}
          color="#FF9800"
        />
      </View>

      {/* 폰 상태 토글 버튼 */}
      <View style={styles.controlContainer}>
        <TouchableOpacity 
          style={[
            styles.toggleButton,
            { backgroundColor: isPhoneOn ? '#F44336' : '#4CAF50' }
          ]}
          onPress={togglePhone}
        >
          <Ionicons 
            name={isPhoneOn ? "phone-portrait" : "phone-portrait-outline"} 
            size={40} 
            color="white" 
          />
          <Text style={styles.buttonText}>
            {isPhoneOn ? '폰 사용 중' : '폰 OFF'}
          </Text>
          <Text style={styles.buttonSubtext}>
            {isPhoneOn ? '탭하여 OFF' : '탭하여 ON'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* 온도 정보 */}
      <View style={styles.infoContainer}>
        <View style={styles.infoRow}>
          <Ionicons name="arrow-up" size={20} color="#F44336" />
          <Text style={styles.infoText}>
            폰 ON: 온도 상승 (+0.5°/초)
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="arrow-down" size={20} color="#4CAF50" />
          <Text style={styles.infoText}>
            폰 OFF: 온도 하강 (-0.3°/초)
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="warning" size={20} color="#FF9800" />
          <Text style={styles.infoText}>
            임계치: {maxTemp}° (잠금 발동)
          </Text>
        </View>
      </View>

      {/* 잠금 상태 표시 */}
      {lockTime > 0 && (
        <View style={styles.lockAlert}>
          <Ionicons name="lock-closed" size={24} color="white" />
          <Text style={styles.lockText}>
            폰 잠김! {lockTime}분 남음 (통화 가능)
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#FF6B35',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    fontSize: 14,
    color: 'white',
    opacity: 0.9,
  },
  gaugeContainer: {
    alignItems: 'center',
    marginVertical: 30,
  },
  tempDisplay: {
    alignItems: 'center',
    marginTop: 20,
  },
  tempValue: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  statusText: {
    fontSize: 18,
    color: '#666',
    marginTop: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  controlContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  toggleButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 25,
    borderRadius: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 10,
  },
  buttonSubtext: {
    fontSize: 14,
    color: 'white',
    opacity: 0.8,
    marginTop: 5,
  },
  infoContainer: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    padding: 15,
    borderRadius: 10,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 10,
  },
  lockAlert: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#F44336',
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  lockText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default MainScreen;
