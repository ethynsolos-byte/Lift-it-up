import React from 'react';
import { View, Text, Button } from 'react-native';
import { useKeepAwake } from 'expo-keep-awake';

export default function RestTimer({ seconds, onDone }) {
  useKeepAwake();
  const [remaining, setRemaining] = React.useState(seconds);
  React.useEffect(() => {
    const id = setInterval(() => setRemaining(r => {
      if (r <= 1) {
        clearInterval(id);
        onDone?.();
        return 0;
      }
      return r - 1;
    }), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <View style={{ padding: 16, alignItems: 'center' }}>
      <Text style={{ fontSize: 32, fontWeight: 'bold' }}>{remaining}s</Text>
      <Button title="Skip Rest" onPress={() => onDone?.()} />
    </View>
  );
}