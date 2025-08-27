import React from 'react';
import { View, Text, TextInput, Button, FlatList, Alert } from 'react-native';
import { createWorkout, addExercise, addSet } from '../db';

export default function PlanScreen({ navigation }) {
  const [name, setName] = React.useState('Bench Press');
  const [setsCount, setSetsCount] = React.useState('3');
  const [reps, setReps] = React.useState('10');
  const [weight, setWeight] = React.useState('60');
  const [rest, setRest] = React.useState('90');

  const createPlan = async () => {
    try {
      const wid = await createWorkout();
      const eid = await addExercise(wid, name);
      for (let i=0; i<Number(setsCount); i++) {
        await addSet(eid, Number(reps), Number(weight), Number(rest));
      }
      Alert.alert('Created!', 'Starting workout...', [
        { text: 'OK', onPress: () => navigation.navigate('Workout', { workoutId: wid }) }
      ]);
    } catch (e) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <View style={{ padding: 16, gap: 8 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Quick Plan</Text>
      <TextInput placeholder="Exercise name" value={name} onChangeText={setName} style={{ borderWidth: 1, padding: 8 }} />
      <TextInput placeholder="Sets" value={setsCount} onChangeText={setSetsCount} keyboardType="numeric" style={{ borderWidth: 1, padding: 8 }} />
      <TextInput placeholder="Reps per set" value={reps} onChangeText={setReps} keyboardType="numeric" style={{ borderWidth: 1, padding: 8 }} />
      <TextInput placeholder="Weight (kg)" value={weight} onChangeText={setWeight} keyboardType="numeric" style={{ borderWidth: 1, padding: 8 }} />
      <TextInput placeholder="Rest (s)" value={rest} onChangeText={setRest} keyboardType="numeric" style={{ borderWidth: 1, padding: 8 }} />
      <Button title="Create & Start Workout" onPress={createPlan} />
      <Button title="History" onPress={() => navigation.navigate('History')} />
      <Button title="Settings (Spotify)" onPress={() => navigation.navigate('Settings')} />
    </View>
  );
}