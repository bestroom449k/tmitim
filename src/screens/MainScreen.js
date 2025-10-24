import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  TouchableOpacity,
  Animated,
  Modal,
  TextInput,
  Alert,
  AppState,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DeviceInfo from 'react-native-device-info';
import TemperatureGauge from '../components/TemperatureGauge';
import StatusCard from '../components/StatusCard';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const MainScreen = () => {
  const [temperature, setTemperature] = useState(36.5);
  const [isPhoneActive, setIsPhoneActive] = useState(true);
  const [isLocked, setIsLocked] = useState(false);
  const [lockTimeRemaining, setLockTimeRemaining] = useState(0);
  const [threshold, setThreshold] = useState(100);
  const [dayCount, setDayCount] = useState(0);
  const [showThresholdModal, setShowThresholdModal] = useState(false);
  const [tempThreshold, setTempThreshold] = useState('100');
  const [deviceInfo, setDeviceInfo] = useState({
    brand: '',
    model: '',
    systemVersion: '',
    isTablet: false,
    batteryLevel: 0,
  });
  
  const targetTemp = 80;
  const pulseAnim = new Animated.Value(1);

  // 기기 정보 로드
  useEffect(() => {
    const loadDeviceInfo = async () => {
      try {
        const brand = await DeviceInfo.getBrand();
        const model = await DeviceInfo.getModel();
        const systemVersion = await DeviceInfo.getSystemVersion();
        const isTablet = await DeviceInfo.isTablet();
        const batteryLevel = await DeviceInfo.getBatteryLevel();
        
        setDeviceInfo({
          brand,
          model,
          systemVersion,
          isTablet,
          batteryLevel: Math.round(batteryLevel * 100),
        });
      } catch (error) {
        console.error('기기 정보 로드 실패:', error);
      }
    };
    
    loadDeviceInfo();
    
    // 배터리 레벨 1분마다 업데이트
    const batteryInterval = setInterval(async () => {
      try {
        const batteryLevel = await DeviceInfo.getBatteryLevel();
        setDeviceInfo(prev => ({
          ...prev,
          batteryLevel: Math.round(batteryLevel * 100),
        }));
      } catch (error) {
        console.error('배터리 정보 업데이트 실패:', error);
      }
    }, 60000);
    
    return () => clearInterval(batteryInterval);
  }, []);

  // 앱 상태 감지
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState === 'active') {
        setIsPhoneActive(true);
      } else {
        setIsPhoneActive(false);
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  // 온도 업데이트
  useEffect(() => {
    const interval = setInterval(() => {
      setTemperature(prev => {
        let newTemp = prev;
        
        if (isPhoneActive) {
          newTemp = Math.min(prev + 0.5, 100);
        } else {
          newTemp = Math.max(prev - 0.3, 0);
        }

        if (newTemp >= threshold && !isLocked) {
          setIsLocked(true);
          setLockTimeRemaining(30);
        }

        AsyncStorage.setItem('@temperature', newTemp.toString()).catch(console.error);
        return newTemp;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPhoneActive, threshold, isLocked]);

  // 잠금 타이머
  useEffect(() => {
    if (isLocked && lockTimeRemaining > 0) {
      const timer = setInterval(() => {
        setLockTimeRemaining(prev => {
          if (prev <= 1) {
            setIsLocked(false);
            return 0;
          }
          return prev - 1;
        });
      }, 60000);

      return () => clearInterval(timer);
    }
  }, [isLocked, lockTimeRemaining]);

  // 데이터 로드
  useEffect(() => {
    AsyncStorage.getItem('@temperature')
      .then(savedTemp => {
        if (savedTemp) setTemperature(parseFloat(savedTemp));
      })
      .catch(console.error);
  }, []);

  // 애니메이션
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

  const getTemperatureColor = () => {
    if (temperature < 40) return '#4CAF50';
    if (temperature < 60) return '#FFC107';
    if (temperature < 80) return '#FF9800';
    return '#F44336';
  };

  const getStatusMessage = () => {
    if (isLocked) return '🔒 폰 잠김 (비상통화 가능)';
    if (temperature < 40) return '✅ 안전 상태';
    if (temperature < 60) return '⚠️ 주의 필요';
    if (temperature < 80) return '🔥 경고 상태';
    return '🚨 위험! 임계치 근접';
  };

  const handleThresholdSave = () => {
    const newThreshold = parseFloat(tempThreshold);
    if (newThreshold >= 50 && newThreshold <= 100) {
      setThreshold(newThreshold);
      setShowThresholdModal(false);
      Alert.alert('✅ 설정 완료', `임계치가 ${newThreshold}°로 설정되었습니다.`);
    } else {
      Alert.alert('❌ 오류', '임계치는 50°에서 100° 사이여야 합니다.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>열 관리 시스템</Text>
        <Text style={styles.subtitle}>Tmitim v2.0 - Device Info</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 온도 게이지 */}
        <View style={styles.gaugeContainer}>
        <TemperatureGauge 
          temperature={temperature}
          maxTemp={threshold}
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
          {isLocked && (
            <Text style={styles.lockWarning}>
              🔒 {lockTimeRemaining}분 남음
            </Text>
          )}
        </Animated.View>
      </View>

      {/* 폰 상태 표시 */}
      <View style={styles.phoneStatusContainer}>
        <View style={[
          styles.phoneStatusBadge,
          { backgroundColor: isPhoneActive ? '#F44336' : '#4CAF50' }
        ]}>
          <Ionicons 
            name={isPhoneActive ? "phone-portrait" : "phone-portrait-outline"} 
            size={24} 
            color="white" 
          />
          <Text style={styles.phoneStatusText}>
            {isPhoneActive ? '폰 사용 중' : '폰 꺼짐'}
          </Text>
        </View>
        <TouchableOpacity 
          style={styles.settingsButton}
          onPress={() => {
            setTempThreshold(threshold.toString());
            setShowThresholdModal(true);
          }}
        >
          <Ionicons name="settings" size={24} color="#666" />
          <Text style={styles.settingsText}>임계치: {threshold}°</Text>
        </TouchableOpacity>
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

      {/* 기기 정보 카드 */}
      <View style={styles.deviceInfoContainer}>
        <Text style={styles.deviceInfoTitle}>📱 기기 정보</Text>
        <View style={styles.deviceInfoGrid}>
          <View style={styles.deviceInfoItem}>
            <Ionicons name="hardware-chip" size={20} color="#FF6B35" />
            <Text style={styles.deviceInfoLabel}>제조사</Text>
            <Text style={styles.deviceInfoValue}>{deviceInfo.brand || '로딩 중...'}</Text>
          </View>
          <View style={styles.deviceInfoItem}>
            <Ionicons name="phone-portrait" size={20} color="#FF6B35" />
            <Text style={styles.deviceInfoLabel}>모델</Text>
            <Text style={styles.deviceInfoValue}>{deviceInfo.model || '로딩 중...'}</Text>
          </View>
          <View style={styles.deviceInfoItem}>
            <Ionicons name="logo-android" size={20} color="#FF6B35" />
            <Text style={styles.deviceInfoLabel}>OS 버전</Text>
            <Text style={styles.deviceInfoValue}>{deviceInfo.systemVersion || '-'}</Text>
          </View>
          <View style={styles.deviceInfoItem}>
            <Ionicons name="battery-charging" size={20} color="#FF6B35" />
            <Text style={styles.deviceInfoLabel}>배터리</Text>
            <Text style={styles.deviceInfoValue}>{deviceInfo.batteryLevel}%</Text>
          </View>
        </View>
      </View>

      {/* 안내 정보 */}
      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>📱 자동 감지 시스템</Text>
        <View style={styles.infoRow}>
          <Ionicons name="arrow-up" size={20} color="#F44336" />
          <Text style={styles.infoText}>
            앱 사용 중: 온도 상승 (+0.5°/초)
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="arrow-down" size={20} color="#4CAF50" />
          <Text style={styles.infoText}>
            앱 백그라운드: 온도 하강 (-0.3°/초)
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="warning" size={20} color="#FF9800" />
          <Text style={styles.infoText}>
            임계치 {threshold}° 도달 시: 30분 잠금
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="call" size={20} color="#2196F3" />
          <Text style={styles.infoText}>
            잠금 중에도 비상통화 가능
          </Text>
        </View>
      </View>

      {/* 임계치 설정 모달 */}
      <Modal
        visible={showThresholdModal}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>🎯 임계치 설정</Text>
            <Text style={styles.modalSubtitle}>
              온도가 이 값에 도달하면 폰이 잠깁니다
            </Text>
            
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={tempThreshold}
                onChangeText={setTempThreshold}
                keyboardType="numeric"
                placeholder="50 ~ 100"
              />
              <Text style={styles.inputUnit}>°C</Text>
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => {
                  setShowThresholdModal(false);
                  setTempThreshold(threshold.toString());
                }}
              >
                <Text style={styles.cancelButtonText}>취소</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalButton, styles.saveButton]}
                onPress={handleThresholdSave}
              >
                <Text style={styles.saveButtonText}>저장</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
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
  lockWarning: {
    fontSize: 16,
    color: '#F44336',
    fontWeight: 'bold',
    marginTop: 10,
  },
  phoneStatusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  phoneStatusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  phoneStatusText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  settingsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    elevation: 2,
  },
  settingsText: {
    marginLeft: 5,
    fontSize: 14,
    color: '#666',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  infoContainer: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    padding: 15,
    borderRadius: 10,
    elevation: 2,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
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
  deviceInfoContainer: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 15,
    borderRadius: 10,
    elevation: 2,
  },
  deviceInfoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  deviceInfoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  deviceInfoItem: {
    width: '48%',
    backgroundColor: '#F5F5F5',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  deviceInfoLabel: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
  },
  deviceInfoValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 3,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    width: '80%',
    elevation: 5,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF6B35',
    marginBottom: 10,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#FF6B35',
    borderRadius: 10,
    padding: 15,
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  inputUnit: {
    fontSize: 24,
    color: '#FF6B35',
    fontWeight: 'bold',
    marginLeft: 10,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    marginHorizontal: 5,
  },
  cancelButton: {
    backgroundColor: '#E0E0E0',
  },
  saveButton: {
    backgroundColor: '#FF6B35',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default MainScreen;
