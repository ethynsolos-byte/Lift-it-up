import React from 'react';
import { View, Text, FlatList, Modal, Alert } from 'react-native';
import { getWorkoutDetail, markSetCompleted } from '../db';
import SetRow from '../components/SetRow';
import RestTimer from '../components/RestTimer';
import { playRestMusic, playSetMusic } from '../spotify';

export default function WorkoutScreen({ route }) {
  const { workoutId } = route.params;
  const [detail, setDetail] = React.useState({ exercises: [], sets: [] });
  const [restCfg, setRestCfg] = React.useState({ visible: false, seconds: 0 });

  const refresh = React.useCallback(async () => {
    const d = await getWorkoutDetail(workoutId);
    setDetail(d);
  }, [workoutId]);

  React.useEffect(() => { refresh(); }, [refresh]);

  const onToggleComplete = async (setId, actualReps, restSeconds) => {
    await markSetCompleted(setId, actualReps);
    try { await playRestMusic(); } catch {}
    setRestCfg({ visible: true, seconds: restSeconds });
    refresh();
  };

  const onRestDone = async () => {
    setRestCfg({ visible: false, seconds: 0 });
    try { await playSetMusic(); } catch {}
  };

  const renderItem = ({ item }) => (
    <SetRow set={item} onToggleComplete={onToggleComplete} />
  );

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Workout #{workoutId}</Text>
      <FlatList
        data={detail.sets}
        keyExtractor={i => String(i.id)}
        renderItem={renderItem}
        ListEmptyComponent={<Text>No sets yet.</Text>}
      />
      <Modal animationType="slide" transparent={false} visible={restCfg.visible}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 18, marginBottom: 8 }}>Rest</Text>
          <RestTimer seconds={restCfg.seconds || 60} onDone={onRestDone} />
        </View>
      </Modal>
    </View>
  );
}