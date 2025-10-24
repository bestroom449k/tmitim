import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const TemperatureCard = ({ temperature, label, onPress, style }) => {
  return (
    <TouchableOpacity 
      style={[styles.card, style]} 
      onPress={onPress || (() => alert('Pressed!'))}
    >
      <Text style={styles.temperature}>
        {temperature}
      </Text>
      <Text style={styles.label}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#F7F7F7",
    borderRadius: 20,
    paddingVertical: 15,
    marginHorizontal: 8,
  },
  temperature: {
    color: "#FF3636",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  label: {
    color: "#A9A9A9",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default TemperatureCard;
