import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Plant } from '../types';

type Props = { plant: Plant };

export default function PlantCard({ plant }: Props) {
  const oneDay = 24 * 60 * 60 * 1000;
  const needsWater = Date.now() - plant.lastWatered > plant.everyDays * oneDay;

  return (
    <View style={styles.card}>
      <Link href={`/plant/${plant.id}`} style={styles.name}>{plant.name}</Link>
      <Text style={styles.place}>{plant.place}</Text>
      {needsWater && <Text style={styles.water}>Needs water</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', padding: 20, borderRadius: 12, marginBottom: 12 },
  name: { fontSize: 18, fontWeight: 'bold', color: '#1F3D28' },
  place: { fontSize: 16, color: '#5B6B5F' },
  water: { fontSize: 16, color: '#B3451F', marginTop: 6 },
});