import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Button, Image, Share, StyleSheet, Text, View } from 'react-native';
import { usePlants } from '../../context/PlantsContext';

export default function PlantScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { plants, removePlant, waterPlant } = usePlants();

  const plant = plants.find((p) => p.id === id);

  if (!plant) {
    return <Text>Plant not found</Text>;
  }

  const share = () => {
    Share.share({ message: `My plant ${plant.name} is in: ${plant.place}` });
  };

  const remove = () => {
    Alert.alert('Remove plant', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => {
          router.back();
          removePlant(plant.id);
        },
      },
    ]);
  };

  return (
    <View style={styles.screen}>
      {plant.photoUri !== '' && <Image source={{ uri: plant.photoUri }} style={styles.photo} />}
      <Text style={styles.name}>{plant.name}</Text>
      <Text>Place: {plant.place}</Text>
      <Text>Water every {plant.everyDays} days</Text>
      <Text>Last watered: {new Date(plant.lastWatered).toLocaleDateString()}</Text>

      <Button title="Watered today" color="#2F6B3F" onPress={() => waterPlant(plant.id)} />
      <Button title="Share" color="#2F6B3F" onPress={share} />
      <Button title="Remove" color="#B3451F" onPress={remove} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { gap: 12 },
  photo: { width: '100%', height: 220, borderRadius: 12 },
  name: { fontSize: 28, fontWeight: 'bold', color: '#1F3D28' },
});