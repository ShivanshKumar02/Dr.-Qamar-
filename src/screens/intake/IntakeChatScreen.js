import React, { useState } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import ChatMessage from '../../components/intake/ChatMessage';
import ChatInput from '../../components/intake/ChatInput';

export default function IntakeChatScreen() {
  const [messages, setMessages] = useState([]);

  const handleSendMessage = (text) => {
    setMessages([...messages, { id: Date.now().toString(), text, user: true }]);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        renderItem={({ item }) => <ChatMessage message={item} />}
        keyExtractor={(item) => item.id}
      />
      <ChatInput onSendMessage={handleSendMessage} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
