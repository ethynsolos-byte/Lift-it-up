import React from 'react';
import { View, Text, TextInput, Button, Switch } from 'react-native';

export default function SetRow({ set, onToggleComplete }) {
  const [actualReps, setActualReps] = React.useState(set.actual_reps ? String(set.actual_reps) : '');
  const [completed, setCompleted] = React.useState(!!set.completed);

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8, gap: 8 }}>
      <Text style={{ width: 30 }}>{set.id}</Text>
      <Text style={{ width: 60 }}>{set.weight}kg</Text>
      <Text style={{ width: 60 }}>{set.target_reps} reps</Text>
      <TextInput
        placeholder="reps"
        value={actualReps}
        onChangeText={setActualReps}
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 4, width: 60 }}
      />
      <Switch
        value={completed}
        onValueChange={(val) => {
          setCompleted(val);
          if (val) onToggleComplete(set.id, Number(actualReps || set.target_reps), set.rest_seconds);
        }}
      />
    </View>
  );
}