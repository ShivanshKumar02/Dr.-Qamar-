import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import Card from '../../components/common/Card';

export default function IntakeHistoryScreen() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    // Fetch intake history from API
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={history}
        renderItem={({ item }) => <Card>{item.content}</Card>}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#f5f5f5',
  },
});
