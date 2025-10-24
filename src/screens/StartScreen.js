import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const StartScreen = ({ navigation }) => {
  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={() => navigation.navigate('Main')}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={['#FF6B35', '#FF8E53', '#FFA07A']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <Ionicons name="flame" size={120} color="#FFF" />
          <Text style={styles.title}>열 관리</Text>
          <Text style={styles.subtitle}>탭하여 시작하기</Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFF',
    marginTop: 30,
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 20,
    color: '#FFF',
    opacity: 0.8,
  },
});

export default StartScreen;
