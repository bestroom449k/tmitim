import React from "react";
import { SafeAreaView, View, ScrollView, Image, Text, TouchableOpacity, StyleSheet, } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
export default (props) => {
   return (
      <SafeAreaView style={styles.container}>
         <ScrollView  style={styles.scrollView}>
            <LinearGradient 
               start={{x:1, y:-0}}
               end={{x:1, y:1}}
               colors={["#4268AE", "#00B6FF"]}
               style={styles.column}>
               <Image
                  source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/882f32d7-3092-4424-8075-831992604852"}} 
                  resizeMode = {"stretch"}
                  style={styles.image}
               />
               <Text style={styles.text}>
                  {"홍길동"}
               </Text>
               <Text style={styles.text2}>
                  {"상태 메시지가 여기서 생김"}
               </Text>
            </LinearGradient>
            <View style={styles.row}>
               <TouchableOpacity style={styles.buttonColumn} onPress={()=>alert('Pressed!')}>
                  <Text style={styles.text3}>
                     {"40°C"}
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
                  <TouchableOpacity style={styles.buttonRow} onPress={()=>alert('Pressed!')}>
                     <Image
                        source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/03660ae4-17af-4047-8c46-cbd79f2ab96f"}} 
                        resizeMode = {"stretch"}
                        style={styles.image2}
                     />
                     <Text style={styles.text6}>
                        {"목표 설정"}
                     </Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.buttonRow2} onPress={()=>alert('Pressed!')}>
                     <Image
                        source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/bf2b4a09-8a76-4449-8a3d-c23b769218c9"}} 
                        resizeMode = {"stretch"}
                        style={styles.image3}
                     />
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
                  <Text style={styles.text8}>
                     {"여기에 차트를 만들어"}
                  </Text>
                  <Text style={styles.text8}>
                     {"여기에 차트를 만들어"}
                  </Text>
               </View>
            </View>
            <Text style={styles.text9}>
               {"아이템"}
            </Text>
            <View style={styles.row3}>
               <View style={styles.column3}>
                  <Image
                     source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/3fc51e86-e3d5-49e8-aa5e-4416f283b435"}} 
                     resizeMode = {"stretch"}
                     style={styles.image4}
                  />
                  <Text style={styles.text10}>
                     {"선풍기"}
                  </Text>
                  <Text style={styles.text6}>
                     {"1개"}
                  </Text>
               </View>
               <View style={styles.column4}>
                  <Image
                     source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/b195afe2-c322-4661-8d34-8641a244534c"}} 
                     resizeMode = {"stretch"}
                     style={styles.image4}
                  />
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
            <View style={styles.row4}>
               <View style={styles.view3}>
                  <Image
                     source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/c81bf3c3-daf6-4484-a579-fcbdc3e10f93"}} 
                     resizeMode = {"stretch"}
                     style={styles.image5}
                  />
               </View>
               <Image
                  source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/339c216c-c476-49e9-aaeb-958f25cf40f6"}} 
                  resizeMode = {"stretch"}
                  style={styles.image6}
               />
               <Image
                  source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/8269b0b3-6ad5-46b2-b19c-2dcd916636ec"}} 
                  resizeMode = {"stretch"}
                  style={styles.image7}
               />
               <Image
                  source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/55f57022-413c-40f6-bbdc-e7615fa8971e"}} 
                  resizeMode = {"stretch"}
                  style={styles.image8}
               />
               <Image
                  source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/2419425f-face-4894-a27c-6c623440773e"}} 
                  resizeMode = {"stretch"}
                  style={styles.image9}
               />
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
      height: 34,
      backgroundColor: "#000000",
      borderBottomRightRadius: 20,
      borderBottomLeftRadius: 20,
   },
   buttonColumn: {
      flex: 1,
      alignItems: "center",
      backgroundColor: "#F7F7F7",
      borderRadius: 20,
      paddingVertical: 4,
      marginRight: 16,
   },
   buttonColumn2: {
      flex: 1,
      alignItems: "center",
      backgroundColor: "#F7F7F7",
      borderRadius: 20,
      paddingVertical: 5,
      marginRight: 16,
   },
   buttonColumn3: {
      flex: 1,
      alignItems: "center",
      backgroundColor: "#F7F7F7",
      borderRadius: 20,
      paddingVertical: 5,
   },
   buttonRow: {
      flexDirection: "row",
      backgroundColor: "#A9A9A9",
      borderRadius: 10,
      paddingVertical: 4,
      paddingHorizontal: 10,
      marginRight: 53,
   },
   buttonRow2: {
      flexDirection: "row",
      backgroundColor: "#A9A9A9",
      borderRadius: 10,
      paddingVertical: 4,
      paddingHorizontal: 7,
   },
   column: {
      alignItems: "center",
      marginBottom: 19,
   },
   column2: {
      alignItems: "center",
      marginTop: 75,
      marginBottom: 101,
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
   image: {
      borderRadius: 20,
      width: 60,
      height: 60,
      marginTop: 36,
      marginBottom: 16,
   },
   image2: {
      borderRadius: 10,
      width: 17,
      height: 20,
      marginRight: 8,
   },
   image3: {
      borderRadius: 10,
      width: 12,
      height: 20,
      marginRight: 4,
   },
   image4: {
      width: 43,
      height: 43,
      marginBottom: 4,
   },
   image5: {
      borderRadius: 20,
      width: 49,
      height: 42,
   },
   image6: {
      borderRadius: 20,
      width: 35,
      height: 42,
      marginRight: 32,
   },
   image7: {
      borderRadius: 20,
      width: 40,
      height: 42,
      marginRight: 32,
   },
   image8: {
      borderRadius: 20,
      width: 42,
      height: 42,
      marginRight: 32,
   },
   image9: {
      borderRadius: 20,
      width: 41,
      height: 42,
   },
   row: {
      flexDirection: "row",
      marginBottom: 26,
      marginHorizontal: 10,
   },
   row2: {
      flexDirection: "row",
   },
   row3: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#D9D9D9",
      borderRadius: 20,
      paddingVertical: 5,
      marginBottom: 45,
      marginHorizontal: 9,
   },
   row4: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#000000",
      paddingVertical: 2,
   },
   scrollView: {
      flex: 1,
      backgroundColor: "#FFFFFF",
      borderRadius: 20,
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
   },
   text7: {
      color: "#000000",
      fontSize: 20,
      fontWeight: "bold",
      marginBottom: 6,
      marginLeft: 15,
   },
   text8: {
      color: "#000000",
      fontSize: 16,
      fontWeight: "bold",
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
   view3: {
      backgroundColor: "#00AEFFDE",
      borderColor: "#0936FF",
      borderRadius: 10,
      borderWidth: 2,
      paddingTop: 6,
      paddingBottom: 7,
      paddingHorizontal: 3,
      marginRight: 29,
   },
});