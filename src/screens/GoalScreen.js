import React from "react";
import { SafeAreaView, View, ScrollView, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from '@expo/vector-icons';

export default function GoalScreen({ navigation }) {
   const handleGoalSelect = (goalName) => {
      Alert.alert('목표 설정', `"${goalName}" 목표가 설정되었습니다.`);
      navigation.goBack();
   };

   return (
      <SafeAreaView style={styles.container}>
         <ScrollView style={styles.scrollView}>
            <View style={styles.column}>
               {/* 헤더 */}
               <View style={styles.header}>
                  <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeButton}>
                     <Ionicons name="close" size={32} color="#000" />
                  </TouchableOpacity>
               </View>

               {/* 프로필 섹션 */}
               <View style={styles.profileSection}>
                  <View style={styles.profileImageView}>
                     <Ionicons name="person" size={40} color="#000" />
                  </View>
                  <Text style={styles.profileName}>{"홍길동"}</Text>
                  <Text style={styles.statusMessage}>{"상태 메시지가 여기서 생김"}</Text>
               </View>

               {/* 온도 카드 섹션 */}
               <View style={styles.temperatureSection}>
                  <View style={styles.tempCardContainer}>
                     <View style={styles.tempCard}>
                        <Text style={styles.tempValue}>{"40°C"}</Text>
                        <Text style={styles.tempLabel}>{"현재 온도"}</Text>
                     </View>
                  </View>

                  <View style={styles.tempCardContainer}>
                     <View style={styles.tempCard}>
                        <Text style={styles.tempValue}>{"37°C"}</Text>
                        <Text style={styles.tempLabel}>{"평균 온도"}</Text>
                     </View>
                  </View>

                  <View style={styles.tempCardContainer}>
                     <View style={styles.tempCardGreen}>
                        <Text style={styles.tempLabelWhite}>{"현재 온도"}</Text>
                        <Text style={styles.tempValueGreen}>{"40°C"}</Text>
                     </View>
                  </View>
               </View>

               {/* 목표 설정 버튼 */}
               <View style={styles.actionButtons}>
                  <TouchableOpacity style={styles.actionButton} onPress={() => handleGoalSelect('목표 설정')}>
                     <Ionicons name="flag" size={20} color="#FFF" />
                     <Text style={styles.actionButtonText}>{"목표 설정"}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.actionButton} onPress={() => handleGoalSelect('임계치 설정')}>
                     <Ionicons name="settings" size={20} color="#FFF" />
                     <Text style={styles.actionButtonText}>{"임계치 설정"}</Text>
                  </TouchableOpacity>
               </View>

               {/* 차트 영역 */}
               <View style={styles.chartSection}>
                  <Text style={styles.chartTitle}>{"일주일간 온도 변화"}</Text>
                  
                  <View style={styles.chartContainer}>
                     <LinearGradient 
                        start={{x:1, y:0}}
                        end={{x:1, y:1}}
                        colors={["#FFFFFF", "#B2B2B2"]}
                        style={styles.chartBox}>
                        <View style={styles.chartContent}>
                           <Text style={styles.chartPlaceholder}>{"여기에 차트를 만들어"}</Text>
                           <Text style={styles.chartPlaceholder}>{"여기에 차트를 만들어"}</Text>
                           <Text style={styles.chartPlaceholder}>{"색이 다르잔아"}</Text>
                        </View>
                     </LinearGradient>
                  </View>

                  <View style={styles.goalBadge}>
                     <Text style={styles.goalBadgeText}>{"목표 설정"}</Text>
                  </View>
               </View>

               {/* 아이템 섹션 */}
               <Text style={styles.itemsTitle}>{"아이템"}</Text>
               
               <View style={styles.itemsBox}>
                  {/* 아이템 리스트 영역 */}
               </View>

               <View style={styles.divider}></View>

               {/* 아이템 아이콘들 */}
               <View style={styles.itemIcons}>
                  <TouchableOpacity style={styles.iconWrapper} onPress={() => handleGoalSelect('선풍기')}>
                     <View style={styles.iconBox}>
                        <Ionicons name="snow" size={30} color="#FFF" />
                     </View>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.iconWrapper} onPress={() => handleGoalSelect('쿨러')}>
                     <Ionicons name="thermometer" size={30} color="#FFF" />
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.iconWrapper} onPress={() => handleGoalSelect('에어컨')}>
                     <Ionicons name="snow-outline" size={30} color="#FFF" />
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.iconWrapper} onPress={() => handleGoalSelect('냉장고')}>
                     <Ionicons name="cube" size={30} color="#FFF" />
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.iconWrapper} onPress={() => handleGoalSelect('기타')}>
                     <Ionicons name="ellipsis-horizontal" size={30} color="#FFF" />
                  </TouchableOpacity>
               </View>

               <View style={styles.footer}></View>
            </View>
         </ScrollView>
      </SafeAreaView>
   );
}

const styles = StyleSheet.create({
   container: {
      flex: 1,
      backgroundColor: "#FFFFFF",
   },
   scrollView: {
      flex: 1,
      backgroundColor: "#FFFFFF",
      borderRadius: 20,
   },
   column: {
      backgroundColor: "#AAAAAAE3",
   },
   header: {
      alignItems: "flex-end",
      marginTop: 20,
      marginRight: 20,
      marginBottom: 16,
   },
   closeButton: {
      padding: 10,
   },
   profileSection: {
      alignItems: "center",
      marginBottom: 37,
   },
   profileImageView: {
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: '#D9D9D9',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16,
   },
   profileName: {
      color: "#FFFFFF",
      fontSize: 24,
      fontWeight: "bold",
      marginBottom: 6,
   },
   statusMessage: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "bold",
   },
   temperatureSection: {
      flexDirection: "row",
      marginBottom: 26,
      marginHorizontal: 10,
   },
   tempCardContainer: {
      flex: 1,
      marginHorizontal: 7,
   },
   tempCard: {
      alignItems: "center",
      backgroundColor: "#F1F1F1",
      borderRadius: 20,
      paddingVertical: 20,
   },
   tempCardGreen: {
      alignItems: "center",
      backgroundColor: "#4CAF50",
      borderRadius: 20,
      paddingVertical: 20,
   },
   tempValue: {
      color: "#FF3636",
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 8,
   },
   tempValueGreen: {
      color: "#49FF58",
      fontSize: 18,
      fontWeight: "bold",
   },
   tempLabel: {
      color: "#A9A9A9",
      fontSize: 14,
      fontWeight: "bold",
   },
   tempLabelWhite: {
      color: "#FFFFFF",
      fontSize: 14,
      fontWeight: "bold",
      marginBottom: 8,
   },
   actionButtons: {
      flexDirection: "row",
      justifyContent: "center",
      marginBottom: 20,
   },
   actionButton: {
      flexDirection: "row",
      backgroundColor: "#526891BF",
      borderRadius: 10,
      paddingVertical: 8,
      paddingHorizontal: 15,
      marginHorizontal: 10,
      alignItems: "center",
   },
   actionButtonText: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "bold",
      marginLeft: 8,
   },
   chartSection: {
      paddingHorizontal: 12,
      marginBottom: 43,
   },
   chartTitle: {
      color: "#000000",
      fontSize: 20,
      fontWeight: "bold",
      marginBottom: 25,
   },
   chartContainer: {
      marginTop: 25,
   },
   chartBox: {
      borderColor: "#606060",
      borderRadius: 20,
      borderWidth: 1,
      padding: 10,
   },
   chartContent: {
      alignItems: "center",
      backgroundColor: "#F1F1F1",
      borderRadius: 20,
      paddingVertical: 80,
   },
   chartPlaceholder: {
      color: "#000000",
      fontSize: 16,
      fontWeight: "bold",
      marginVertical: 5,
   },
   goalBadge: {
      position: "absolute",
      top: 0,
      left: 12,
      backgroundColor: "#D9D9D9",
      borderRadius: 20,
      paddingVertical: 8,
      paddingHorizontal: 25,
   },
   goalBadgeText: {
      color: "#000000",
      fontSize: 18,
      fontWeight: "bold",
   },
   itemsTitle: {
      color: "#000000",
      fontSize: 20,
      fontWeight: "bold",
      marginBottom: 9,
      marginLeft: 20,
   },
   itemsBox: {
      height: 125,
      backgroundColor: "#F1F1F1",
      borderRadius: 20,
      marginBottom: 42,
      marginHorizontal: 9,
   },
   divider: {
      height: 3,
      backgroundColor: "#7C7C7C",
      borderRadius: 2,
      marginBottom: 2,
      marginHorizontal: 31,
   },
   itemIcons: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#000000",
      paddingVertical: 15,
   },
   iconWrapper: {
      marginHorizontal: 15,
   },
   iconBox: {
      backgroundColor: "#00AEFFDE",
      borderColor: "#0936FF",
      borderRadius: 10,
      borderWidth: 2,
      padding: 10,
   },
   footer: {
      height: 34,
      backgroundColor: "#000000",
      borderBottomRightRadius: 20,
      borderBottomLeftRadius: 20,
   },
});
