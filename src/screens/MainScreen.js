import React, { useState, useEffect, useRef } from "react";
import { SafeAreaView, View, ScrollView, Image, Text, TouchableOpacity, StyleSheet, Alert, BackHandler, Platform } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from '@expo/vector-icons';

export default function MainScreen({ navigation }) {
   const [isOn, setIsOn] = useState(false);
   const [temperature, setTemperature] = useState(40);
   const [avgTemperature, setAvgTemperature] = useState(37);
   const warningShown = useRef(false);

   // 온도 모니터링 및 경고
   useEffect(() => {
      if (temperature >= 100) {
         // 100도 달성: 앱 강제 종료
         Alert.alert(
            '위험!',
            '온도가 100°C에 도달했습니다!\n앱을 종료합니다.',
            [
               {
                  text: '확인',
                  onPress: () => {
                     if (Platform.OS === 'android') {
                        BackHandler.exitApp(); // Android: 앱 종료
                     } else if (Platform.OS === 'web') {
                        window.close(); // 웹: 창 닫기 시도
                     }
                  }
               }
            ],
            { cancelable: false }
         );
      } else if (temperature >= 90 && !warningShown.current) {
         // 90도 이상: 경고 알림 (한 번만)
         warningShown.current = true;
         Alert.alert(
            '경고!',
            '온도가 90°C를 초과했습니다!\n위험 수준입니다.',
            [{ text: '확인' }]
         );
      } else if (temperature < 90) {
         // 90도 미만으로 떨어지면 경고 플래그 리셋
         warningShown.current = false;
      }
   }, [temperature]);

   useEffect(() => {
      const interval = setInterval(() => {
         setTemperature(prevTemp => {
            if (isOn) {
               // ON 상태: 온도 상승 (+0.5°C/초)
               return Math.min(prevTemp + 0.5, 100); // 최대 100°C
            } else {
               // OFF 상태: 온도 하강 (-0.3°C/초)
               return Math.max(prevTemp - 0.3, 20); // 최소 20°C
            }
         });
      }, 1000); // 1초마다 업데이트

      return () => clearInterval(interval);
   }, [isOn]);

   const togglePower = () => {
      setIsOn(!isOn);
   };

   return (
      <SafeAreaView style={styles.container}>
         <ScrollView style={styles.scrollView}>
            <LinearGradient 
               start={{x:1, y:0}}
               end={{x:1, y:1}}
               colors={["#4268AE", "#00B6FF"]}
               style={styles.column}>
               <View style={styles.profileImageView}>
                  <Ionicons name="person" size={40} color="#FFF" />
               </View>
               <Text style={styles.text}>
                  {"홍길동"}
               </Text>
               <Text style={styles.text2}>
                  {isOn ? "전원 ON - 온도 상승 중" : "전원 OFF - 온도 하강 중"}
               </Text>
            </LinearGradient>

            {/* ON/OFF 버튼 */}
            <View style={styles.powerButtonContainer}>
               <TouchableOpacity 
                  style={[styles.powerButton, isOn ? styles.powerButtonOn : styles.powerButtonOff]} 
                  onPress={togglePower}
               >
                  <Ionicons 
                     name={isOn ? "power" : "power-outline"} 
                     size={40} 
                     color="#FFF" 
                  />
                  <Text style={styles.powerButtonText}>
                     {isOn ? "ON" : "OFF"}
                  </Text>
               </TouchableOpacity>
            </View>

            <View style={styles.row}>
               <TouchableOpacity style={styles.buttonColumn} onPress={()=>alert('Pressed!')}>
                  <Text style={styles.text3}>
                     {temperature.toFixed(1)}°C
                  </Text>
                  <Text style={styles.text4}>
                     {"현재 온도"}
                  </Text>
               </TouchableOpacity>
               <TouchableOpacity style={styles.buttonColumn2} onPress={()=>alert('Pressed!')}>
                  <Text style={styles.text5}>
                     {"37°C"}
                  </Text>
                  <Text style={styles.text4}>
                     {"평균 온도"}
                  </Text>
               </TouchableOpacity>
               <TouchableOpacity style={styles.buttonColumn3} onPress={()=>alert('Pressed!')}>
                  <Text style={styles.text5}>
                     {"45°C"}
                  </Text>
                  <Text style={styles.text4}>
                     {"임계 온도"}
                  </Text>
               </TouchableOpacity>
            </View>
            <View style={styles.view}>
               <View style={styles.row2}>
                  <TouchableOpacity style={styles.buttonRow} onPress={() => navigation.navigate('Goal')}>
                     <Ionicons name="flag" size={17} color="#FFF" />
                     <Text style={styles.text6}>
                        {"목표 설정"}
                     </Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.buttonRow2} onPress={()=>alert('Pressed!')}>
                     <Ionicons name="settings" size={17} color="#FFF" />
                     <Text style={styles.text6}>
                        {"임계치 설정"}
                     </Text>
                  </TouchableOpacity>
               </View>
            </View>
            <Text style={styles.text7}>
               {"일주일간 온도 변화"}
            </Text>
            <View style={styles.view2}>
               <View style={styles.column2}>
                  <Ionicons name="bar-chart" size={60} color="#999" />
                  <Text style={styles.text8}>
                     {"온도 변화 그래프"}
                  </Text>
               </View>
            </View>
            <Text style={styles.text9}>
               {"아이템"}
            </Text>
            <View style={styles.row3}>
               <View style={styles.column3}>
                  <View style={styles.itemIconView}>
                     <Ionicons name="snow" size={40} color="#FFF" />
                  </View>
                  <Text style={styles.text10}>
                     {"선풍기"}
                  </Text>
                  <Text style={styles.text6}>
                     {"1개"}
                  </Text>
               </View>
               <View style={styles.column4}>
                  <View style={styles.itemIconView}>
                     <Ionicons name="thermometer" size={40} color="#FFF" />
                  </View>
                  <Text style={styles.text10}>
                     {"쿨러"}
                  </Text>
                  <Text style={styles.text6}>
                     {"1개"}
                  </Text>
               </View>
            </View>
            <View style={styles.box}>
            </View>
            <View style={styles.box2}>
            </View>
         </ScrollView>
      </SafeAreaView>
   )
}

const styles = StyleSheet.create({
   container: {
      flex: 1,
      backgroundColor: "#FFFFFF",
   },
   box: {
      height: 3,
      backgroundColor: "#7C7C7C",
      borderRadius: 2,
      marginBottom: 2,
      marginHorizontal: 31,
   },
   box2: {
      height: 80,
   },
   buttonColumn: {
      flex: 1,
      alignItems: "center",
      backgroundColor: "#F7F7F7",
      borderRadius: 20,
      paddingVertical: 15,
      marginRight: 16,
   },
   buttonColumn2: {
      flex: 1,
      alignItems: "center",
      backgroundColor: "#F7F7F7",
      borderRadius: 20,
      paddingVertical: 15,
      marginRight: 16,
   },
   buttonColumn3: {
      flex: 1,
      alignItems: "center",
      backgroundColor: "#F7F7F7",
      borderRadius: 20,
      paddingVertical: 15,
   },
   buttonRow: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#A9A9A9",
      borderRadius: 10,
      paddingVertical: 10,
      paddingHorizontal: 15,
      marginRight: 20,
   },
   buttonRow2: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#A9A9A9",
      borderRadius: 10,
      paddingVertical: 10,
      paddingHorizontal: 15,
   },
   column: {
      alignItems: "center",
      paddingBottom: 20,
   },
   column2: {
      alignItems: "center",
      paddingVertical: 50,
   },
   column3: {
      alignItems: "center",
      backgroundColor: "#91E0FF",
      borderRadius: 20,
      paddingTop: 12,
      paddingBottom: 14,
      paddingHorizontal: 35,
      marginHorizontal: 6,
   },
   column4: {
      alignItems: "center",
      backgroundColor: "#91E0FF",
      borderRadius: 20,
      paddingTop: 12,
      paddingBottom: 14,
      paddingHorizontal: 33,
   },
   profileImageView: {
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: 'rgba(255,255,255,0.3)',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 30,
      marginBottom: 16,
   },
   itemIconView: {
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: 'rgba(255,255,255,0.5)',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 8,
   },
   powerButtonContainer: {
      alignItems: 'center',
      marginTop: 30,
      marginBottom: 20,
   },
   powerButton: {
      width: 140,
      height: 140,
      borderRadius: 70,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 5,
      elevation: 8,
   },
   powerButtonOn: {
      backgroundColor: '#4CAF50',
   },
   powerButtonOff: {
      backgroundColor: '#9E9E9E',
   },
   powerButtonText: {
      color: '#FFFFFF',
      fontSize: 24,
      fontWeight: 'bold',
      marginTop: 8,
   },
   row: {
      flexDirection: "row",
      marginTop: 20,
      marginBottom: 26,
      marginHorizontal: 10,
   },
   row2: {
      flexDirection: "row",
      justifyContent: "center",
   },
   row3: {
      flexDirection: "row",
      justifyContent: "center",
      backgroundColor: "#D9D9D9",
      borderRadius: 20,
      paddingVertical: 5,
      marginBottom: 45,
      marginHorizontal: 9,
   },
   scrollView: {
      flex: 1,
      backgroundColor: "#FFFFFF",
   },
   text: {
      color: "#FFFFFF",
      fontSize: 24,
      fontWeight: "bold",
      marginBottom: 6,
   },
   text2: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "bold",
      marginBottom: 18,
   },
   text3: {
      color: "#FF3636",
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 8,
   },
   text4: {
      color: "#A9A9A9",
      fontSize: 16,
      fontWeight: "bold",
   },
   text5: {
      color: "#FF3636",
      fontSize: 16,
      fontWeight: "bold",
      marginBottom: 8,
   },
   text6: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "bold",
      marginLeft: 8,
   },
   text7: {
      color: "#000000",
      fontSize: 20,
      fontWeight: "bold",
      marginBottom: 6,
      marginLeft: 15,
   },
   text8: {
      color: "#666",
      fontSize: 16,
      fontWeight: "bold",
      marginTop: 10,
   },
   text9: {
      color: "#000000",
      fontSize: 20,
      fontWeight: "bold",
      marginBottom: 9,
      marginLeft: 15,
   },
   text10: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "bold",
      marginBottom: 4,
   },
   view: {
      alignItems: "center",
      marginBottom: 31,
   },
   view2: {
      alignItems: "center",
      backgroundColor: "#E6E6E6",
      borderRadius: 20,
      marginBottom: 35,
      marginHorizontal: 9,
   },
});
