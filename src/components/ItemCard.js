import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ItemCard = ({ icon, name, count, style }) => {
  return (
    <View style={[styles.card, style]}>
      <View style={styles.iconView}>
        <Ionicons name={icon} size={40} color="#FFF" />
      </View>
      <Text style={styles.name}>
        {name}
      </Text>
      <Text style={styles.count}>
        {count}개
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    backgroundColor: "#91E0FF",
    borderRadius: 20,
    paddingTop: 12,
    paddingBottom: 14,
    paddingHorizontal: 35,
    marginHorizontal: 6,
  },
  iconView: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  name: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  count: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default ItemCard;
