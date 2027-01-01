import { Link } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import PlantCard from '../components/PlantCard';
import { usePlants } from '../context/PlantsContext';

export default function Home() {
  const { plants, loading } = usePlants();

  if (loading) return <Text>Loading...</Text>;

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Hello! 🌱</Text>
      <Text style={styles.text}>Take care of your plants today.</Text>

      <FlatList
        data={plants}
        keyExtractor={(plant) => plant.id}
        renderItem={({ item }) => <PlantCard plant={item} />}
        ListEmptyComponent={<Text style={styles.text}>No plants yet</Text>}
      />

      <Link href="/add" style={styles.button}>Add a plant</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1F3D28' },
  text: { fontSize: 16, color: '#5B6B5F', marginBottom: 20 },
  button: {
    backgroundColor: '#2F6B3F',
    color: 'white',
    padding: 16,
    borderRadius: 12,
    overflow: 'hidden',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
});