import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

export default function ProfileScreen() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    // Fetch user profile from API
  }, []);

  const handleLogout = () => {
    // Logout logic here
  };

  return (
    <View style={styles.container}>
      <Card>
        <Text style={styles.label}>Profile Information</Text>
      </Card>
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
