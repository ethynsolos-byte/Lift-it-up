import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PlanScreen from './screens/PlanScreen';
import WorkoutScreen from './screens/WorkoutScreen';
import HistoryScreen from './screens/HistoryScreen';
import SettingsScreen from './screens/SettingsScreen';
import { initDb } from './db';

const Stack = createNativeStackNavigator();

export default function App() {
  React.useEffect(() => { initDb(); }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Plan" component={PlanScreen} />
        <Stack.Screen name="Workout" component={WorkoutScreen} />
        <Stack.Screen name="History" component={HistoryScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}