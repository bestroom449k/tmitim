import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ChartPlaceholder = ({ title }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {title || "일주일간 온도 변화"}
      </Text>
      <View style={styles.chartArea}>
        <View style={styles.content}>
          <Ionicons name="bar-chart" size={60} color="#999" />
          <Text style={styles.text}>
            온도 변화 그래프
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 35,
  },
  title: {
    color: "#000000",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 6,
    marginLeft: 15,
  },
  chartArea: {
    alignItems: "center",
    backgroundColor: "#E6E6E6",
    borderRadius: 20,
    marginHorizontal: 9,
  },
  content: {
    alignItems: "center",
    paddingVertical: 50,
  },
  text: {
    color: "#666",
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
  },
});

export default ChartPlaceholder;
