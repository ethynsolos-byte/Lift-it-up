import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { listWorkouts, lastStatsForExercise } from '../db';

export default function HistoryScreen() {
  const [workouts, setWorkouts] = React.useState([]);
  const [benchStats, setBenchStats] = React.useState([]);

  React.useEffect(() => {
    listWorkouts().then(setWorkouts);
    lastStatsForExercise('Bench Press').then(setBenchStats);
  }, []);

  const renderWorkout = ({ item }) => (
    <View style={{ padding: 8, borderBottomWidth: 1 }}>
      <Text>Workout on {new Date(item.date).toLocaleString()}</Text>
    </View>
  );

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>History</Text>
      <FlatList data={workouts} keyExtractor={i => String(i.id)} renderItem={renderWorkout} />
      <Text style={{ marginTop: 16, fontSize: 16, fontWeight: 'bold' }}>Last Bench Press Sets</Text>
      {benchStats.map((s, idx) => (
        <Text key={idx}>
          {new Date(s.date).toLocaleDateString()} — {s.weight}kg × {s.actual_reps} reps
        </Text>
      ))}
    </View>
  );
}