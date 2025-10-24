import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

const TemperatureGauge = ({ temperature, maxTemp, color }) => {
  const size = 200;
  const strokeWidth = 20;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  
  // 온도를 0-270도 각도로 변환 (3/4 원)
  const percentage = (temperature / maxTemp) * 100;
  const angle = (percentage / 100) * 270;
  const strokeDashoffset = circumference - (angle / 360) * circumference;

  return (
    <View style={styles.container}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* 배경 원 */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E0E0E0"
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          rotation="-225"
          origin={`${size / 2}, ${size / 2}`}
          strokeDasharray={`${(circumference * 3) / 4} ${circumference}`}
        />
        {/* 진행 원 */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${(circumference * 3) / 4} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          rotation="-225"
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      
      {/* 온도 표시선 */}
      <View style={styles.markers}>
        <View style={[styles.marker, styles.markerLeft]} />
        <View style={[styles.marker, styles.markerRight]} />
        <View style={[styles.marker, styles.markerBottom]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  markers: {
    position: 'absolute',
    width: 200,
    height: 200,
  },
  marker: {
    position: 'absolute',
    width: 3,
    height: 15,
    backgroundColor: '#999',
  },
  markerLeft: {
    left: 5,
    top: '50%',
    transform: [{ translateY: -7.5 }],
  },
  markerRight: {
    right: 5,
    top: '50%',
    transform: [{ translateY: -7.5 }],
  },
  markerBottom: {
    bottom: 5,
    left: '50%',
    transform: [{ translateX: -1.5 }],
  },
});

export default TemperatureGauge;
