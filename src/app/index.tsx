import { Link } from 'expo-router';
import { Text, View } from 'react-native';

export default function Home() {
  return (
    <View>
      <Text>My plants</Text>
      <Link href="/add">Add a plant</Link>
      <Link href="/plant/1">Open plant 1</Link>
    </View>
  );
}