import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card from '../common/Card';

export default function MedicationCard({ medication }) {
  return (
    <Card>
      <Text style={styles.name}>{medication.name}</Text>
      <Text style={styles.dosage}>Dosage: {medication.dosage}</Text>
      <Text style={styles.frequency}>Frequency: {medication.frequency}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  dosage: {
    fontSize: 14,
    color: '#666',
  },
  frequency: {
    fontSize: 14,
    color: '#666',
  },
});
