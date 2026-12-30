import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function Home() {
  return (
    <View>
      <Text style={styles.title}>Hello! 🌱</Text>
      <Text style={styles.text}>Take care of your plants today.</Text>

      <Link href="/plant/1" style={styles.card}>Open plant 1</Link>
      <Link href="/add" style={styles.button}>Add a plant</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 28, fontWeight: 'bold', color: '#1F3D28' },
  text: { fontSize: 16, color: '#5B6B5F', marginBottom: 20 },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    overflow: 'hidden',
    fontSize: 18,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#2F6B3F',
    color: 'white',
    padding: 16,
    borderRadius: 12,
    overflow: 'hidden',
    fontSize: 18,
    textAlign: 'center',
  },
});