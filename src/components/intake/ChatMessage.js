import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ChatMessage({ message }) {
  return (
    <View
      style={[
        styles.messageContainer,
        message.user ? styles.userMessage : styles.botMessage,
      ]}
    >
      <Text style={styles.text}>{message.text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  messageContainer: {
    marginVertical: 5,
    marginHorizontal: 10,
    padding: 10,
    borderRadius: 8,
    maxWidth: '80%',
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#007AFF',
  },
  botMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#e5e5ea',
  },
  text: {
    fontSize: 14,
  },
});
