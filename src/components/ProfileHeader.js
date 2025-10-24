import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const ProfileHeader = ({ name, statusMessage }) => {
  return (
    <LinearGradient 
      start={{x:1, y:0}}
      end={{x:1, y:1}}
      colors={["#4268AE", "#00B6FF"]}
      style={styles.container}
    >
      <View style={styles.profileImageView}>
        <Ionicons name="person" size={40} color="#FFF" />
      </View>
      <Text style={styles.name}>
        {name || "홍길동"}
      </Text>
      <Text style={styles.statusMessage}>
        {statusMessage || "상태 메시지가 여기서 생김"}
      </Text>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingBottom: 20,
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
  name: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 6,
  },
  statusMessage: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 18,
  },
});

export default ProfileHeader;
