import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import MedicationCard from '../../components/rpm/MedicationCard';
import SymptomLogModal from '../../components/rpm/SymptomLogModal';
import Button from '../../components/common/Button';

export default function DashboardScreen() {
  const [medications, setMedications] = useState([]);
  const [showSymptomModal, setShowSymptomModal] = useState(false);

  useEffect(() => {
    // Fetch medications and vitals from API
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={medications}
        renderItem={({ item }) => <MedicationCard medication={item} />}
        keyExtractor={(item) => item.id}
      />
      <Button
        title="Log Symptoms"
        onPress={() => setShowSymptomModal(true)}
      />
      <SymptomLogModal
        visible={showSymptomModal}
        onClose={() => setShowSymptomModal(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#fff',
  },
});
