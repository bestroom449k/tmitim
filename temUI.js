import React from "react";
import { SafeAreaView, View, ScrollView, Image, Text, TouchableOpacity, StyleSheet, } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
export default (props) => {
   return (
      <SafeAreaView style={styles.container}>
         <ScrollView  style={styles.scrollView}>
            <View style={styles.column}>
               <View style={styles.view}>
                  <View style={styles.row}>
                     <Image
                        source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/1f9f91e8-0b8a-4ef9-9b0f-351198863046"}} 
                        resizeMode = {"stretch"}
                        style={styles.image}
                     />
                     <Text style={styles.text}>
                        {"X"}
                     </Text>
                  </View>
               </View>
               <View style={styles.view2}>
                  <Text style={styles.text2}>
                     {"홍길동"}
                  </Text>
               </View>
               <View style={styles.view3}>
                  <Text style={styles.text3}>
                     {"상태 메시지가 여기서 생김"}
                  </Text>
               </View>
               <View style={styles.row2}>
                  <View style={styles.column2}>
                     <View style={styles.box}>
                     </View>
                     <TouchableOpacity style={styles.buttonColumn} onPress={()=>alert('Pressed!')}>
                        <Text style={styles.text4}>
                           {"40°C"}
                        </Text>
                        <Text style={styles.text5}>
                           {"현재 온도"}
                        </Text>
                     </TouchableOpacity>
                  </View>
                  <TouchableOpacity style={styles.buttonColumn2} onPress={()=>alert('Pressed!')}>
                     <Text style={styles.text6}>
                        {"37°C"}
                     </Text>
                     <Text style={styles.text5}>
                        {"평균 온도"}
                     </Text>
                  </TouchableOpacity>
                  <View style={styles.column3}>
                     <View style={styles.box2}>
                     </View>
                     <View style={styles.column4}>
                        <Text style={styles.text7}>
                           {"현재 온도"}
                        </Text>
                        <Text style={styles.text8}>
                           {"40°C"}
                        </Text>
                     </View>
                  </View>
               </View>
               <View style={styles.view4}>
                  <View style={styles.row3}>
                     <TouchableOpacity style={styles.buttonRow} onPress={()=>alert('Pressed!')}>
                        <Image
                           source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/17f7fc49-b838-4059-88ca-7bfba690bb62"}} 
                           resizeMode = {"stretch"}
                           style={styles.image2}
                        />
                        <Text style={styles.text3}>
                           {"목표 설정"}
                        </Text>
                     </TouchableOpacity>
                     <TouchableOpacity style={styles.buttonRow2} onPress={()=>alert('Pressed!')}>
                        <Image
                           source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/18c3e561-d689-4883-989e-cc36b82673d3"}} 
                           resizeMode = {"stretch"}
                           style={styles.image3}
                        />
                        <Text style={styles.text3}>
                           {"임계치 설정"}
                        </Text>
                     </TouchableOpacity>
                  </View>
               </View>
               <View style={styles.column5}>
                  <View >
                     <View style={styles.column6}>
                        <View style={styles.box3}>
                        </View>
                        <LinearGradient 
                           start={{x:1, y:-0}}
                           end={{x:1, y:1}}
                           colors={["#FFFFFF", "#B2B2B2"]}
                           style={styles.absoluteView}>
                           <View style={styles.view5}>
                              <View style={styles.column7}>
                                 <Text style={styles.text9}>
                                    {"여기에 차트를 만들어"}
                                 </Text>
                                 <Text style={styles.text9}>
                                    {"여기에 차트를 만들어"}
                                 </Text>
                                 <Text style={styles.text9}>
                                    {"색이 다르잔아"}
                                 </Text>
                              </View>
                           </View>
                        </LinearGradient>
                     </View>
                     <View style={styles.absoluteView2}>
                        <Text style={styles.text10}>
                           {"목표 설정"}
                        </Text>
                     </View>
                  </View>
                  <Text style={styles.absoluteText}>
                     {"일주일간 온도 변화"}
                  </Text>
                  <Text style={styles.absoluteText2}>
                     {"일주일간 온도 변화"}
                  </Text>
               </View>
               <Text style={styles.text11}>
                  {"아이템"}
               </Text>
               <View style={styles.box4}>
               </View>
               <View style={styles.box5}>
               </View>
               <View style={styles.row4}>
                  <View style={styles.view6}>
                     <Image
                        source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/4e85d038-2f51-4048-8e53-ddc58ef59921"}} 
                        resizeMode = {"stretch"}
                        style={styles.image4}
                     />
                  </View>
                  <Image
                     source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/b476388c-23de-468e-96d5-2f31dddd200e"}} 
                     resizeMode = {"stretch"}
                     style={styles.image5}
                  />
                  <Image
                     source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/a3e23cbc-62cf-4eea-8b21-7c71369af622"}} 
                     resizeMode = {"stretch"}
                     style={styles.image6}
                  />
                  <Image
                     source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/332ac881-df7f-46f3-a27f-e42a4457f863"}} 
                     resizeMode = {"stretch"}
                     style={styles.image7}
                  />
                  <Image
                     source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/f782f3c2-caf1-4779-bec1-97a5ea94589f"}} 
                     resizeMode = {"stretch"}
                     style={styles.image8}
                  />
               </View>
               <View style={styles.box6}>
               </View>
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
   absoluteText: {
      position: "absolute",
      top: 13,
      left: 0,
      color: "#000000",
      fontSize: 20,
      fontWeight: "bold",
   },
   absoluteText2: {
      position: "absolute",
      top: 18,
      left: 6,
      color: "#000000",
      fontSize: 20,
      fontWeight: "bold",
   },
   absoluteView: {
      position: "absolute",
      bottom: -11,
      right: -11,
      left: -11,
      borderColor: "#606060",
      borderRadius: 20,
      borderWidth: 1,
      paddingTop: 9,
      paddingBottom: 3,
      paddingHorizontal: 8,
   },
   absoluteView2: {
      position: "absolute",
      top: 0,
      left: 0,
      backgroundColor: "#D9D9D9",
      borderRadius: 20,
      paddingHorizontal: 25,
   },
   box: {
      height: 56,
      backgroundColor: "#FFFFFF",
      borderRadius: 20,
   },
   box2: {
      height: 56,
      backgroundColor: "#F1F1F1",
      borderRadius: 20,
   },
   box3: {
      height: 224,
      backgroundColor: "#D9D9D9",
      borderRadius: 20,
   },
   box4: {
      height: 125,
      backgroundColor: "#F1F1F1",
      borderRadius: 20,
      marginBottom: 42,
      marginHorizontal: 9,
   },
   box5: {
      height: 3,
      backgroundColor: "#7C7C7C",
      borderRadius: 2,
      marginBottom: 2,
      marginHorizontal: 31,
   },
   box6: {
      height: 34,
      backgroundColor: "#000000",
      borderBottomRightRadius: 20,
      borderBottomLeftRadius: 20,
   },
   buttonColumn: {
      alignItems: "center",
      backgroundColor: "#F1F1F1",
      borderRadius: 20,
      paddingVertical: 4,
      marginHorizontal: 7,
   },
   buttonColumn2: {
      flex: 1,
      alignItems: "center",
      backgroundColor: "#F1F1F1",
      borderRadius: 20,
      paddingVertical: 5,
      marginRight: 9,
   },
   buttonRow: {
      flexDirection: "row",
      backgroundColor: "#526891BF",
      borderRadius: 10,
      paddingVertical: 4,
      paddingHorizontal: 10,
      marginRight: 53,
   },
   buttonRow2: {
      flexDirection: "row",
      backgroundColor: "#526891BF",
      borderRadius: 10,
      paddingVertical: 4,
      paddingHorizontal: 7,
   },
   column: {
      backgroundColor: "#AAAAAAE3",
   },
   column2: {
      flex: 1,
      marginRight: 9,
   },
   column3: {
      flex: 1,
   },
   column4: {
      alignItems: "center",
      backgroundColor: "#FFFFFF",
      borderRadius: 20,
      paddingBottom: 10,
      marginHorizontal: 7,
   },
   column5: {
      paddingHorizontal: 3,
      marginBottom: 43,
      marginHorizontal: 9,
   },
   column6: {
      marginTop: 25,
   },
   column7: {
      alignItems: "center",
      marginTop: 75,
      marginBottom: 101,
   },
   image: {
      borderRadius: 20,
      width: 60,
      height: 60,
      marginRight: 123,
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
      borderRadius: 20,
      width: 49,
      height: 42,
   },
   image5: {
      borderRadius: 20,
      width: 35,
      height: 42,
      marginRight: 32,
   },
   image6: {
      borderRadius: 20,
      width: 40,
      height: 42,
      marginRight: 32,
   },
   image7: {
      borderRadius: 20,
      width: 42,
      height: 42,
      marginRight: 32,
   },
   image8: {
      borderRadius: 20,
      width: 41,
      height: 42,
   },
   row: {
      flexDirection: "row",
      marginRight: 37,
   },
   row2: {
      flexDirection: "row",
      marginBottom: 26,
      marginHorizontal: 10,
   },
   row3: {
      flexDirection: "row",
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
      color: "#000000",
      fontSize: 24,
      fontWeight: "bold",
   },
   text2: {
      color: "#FFFFFF",
      fontSize: 24,
      fontWeight: "bold",
   },
   text3: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "bold",
   },
   text4: {
      color: "#FF3636",
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 8,
   },
   text5: {
      color: "#A9A9A9",
      fontSize: 16,
      fontWeight: "bold",
   },
   text6: {
      color: "#FF3636",
      fontSize: 16,
      fontWeight: "bold",
      marginBottom: 8,
   },
   text7: {
      color: "#FFFFFF",
      fontSize: 16,
      fontWeight: "bold",
      marginBottom: 8,
   },
   text8: {
      color: "#49FF58",
      fontSize: 16,
      fontWeight: "bold",
   },
   text9: {
      color: "#000000",
      fontSize: 16,
      fontWeight: "bold",
   },
   text10: {
      color: "#000000",
      fontSize: 20,
      fontWeight: "bold",
      marginTop: 8,
      marginBottom: 51,
   },
   text11: {
      color: "#000000",
      fontSize: 20,
      fontWeight: "bold",
      marginBottom: 9,
      marginLeft: 15,
   },
   view: {
      alignItems: "flex-end",
      marginTop: 39,
      marginBottom: 16,
   },
   view2: {
      alignItems: "center",
      marginBottom: 6,
   },
   view3: {
      alignItems: "center",
      marginBottom: 37,
   },
   view4: {
      alignItems: "center",
      marginBottom: 13,
   },
   view5: {
      alignItems: "center",
      backgroundColor: "#F1F1F1",
      borderRadius: 20,
   },
   view6: {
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