import React from 'react';
import { Text, TouchableOpacity, StyleSheet, View } from 'react-native';

const UserItem = ({ user, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.item}>
      <Text style={styles.name}>{user.name}</Text>
      <Text>{user.email}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  item: {
    padding: 16,
    backgroundColor: '#f2f2f2',
    borderBottomWidth: 1,
    borderColor: '#ddd',
    marginBottom: 8,
    borderRadius: 8
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16
  }
});

export default UserItem;
