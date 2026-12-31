import { Stack } from 'expo-router';
import { PlantsProvider } from '../context/PlantsContext';

export default function Layout() {
  return (
    <PlantsProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#2F6B3F' },
          headerTintColor: 'white',
          contentStyle: { backgroundColor: '#F1F6EE', padding: 20 },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'My plants' }} />
        <Stack.Screen name="add" options={{ title: 'Add a plant' }} />
        <Stack.Screen name="plant/[id]" options={{ title: 'Plant' }} />
      </Stack>
    </PlantsProvider>
  );
}