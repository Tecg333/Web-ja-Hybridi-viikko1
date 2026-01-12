import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { TextInput } from 'react-native';
import React, {useState} from 'react';

export default function App() {
  const [text, setText] = useState('');

const safeAge = isNaN(Number(text)) ? 0 : Number(text);
const lowerLimit = safeAge === 0 ? 0 : (220 - safeAge) * 0.65;
const upperLimit = safeAge === 0 ? 0 : (220 - safeAge) * 0.85;


  return (
    
    <View style={{flex: 1, justifyContent: 'center', padding: 20}}>
      <Text>Heart Rate Limit Calculator</Text>
      <Text>Enter your age:</Text>
        <TextInput
        style={{
          borderColor: 'gray',
          borderWidth: 1,
        }}
        placeholder="Enter your age"
        onChangeText={newText => setText(newText)}
        defaultValue={text}
      /><Text>Lower Limit:{lowerLimit}</Text>
      <Text>Upper Limit:{upperLimit}</Text>
      <StatusBar style="auto" />
    </View>
  );
};

