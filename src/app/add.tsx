import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { usePlants } from '../context/PlantsContext';

export default function Add() {
  const router = useRouter();
  const { addPlant } = usePlants();

  const [name, setName] = useState('');
  const [place, setPlace] = useState('');
  const [days, setDays] = useState('');
  const [error, setError] = useState('');

  function save() {
    if (name.trim() === '' || place.trim() === '') {
      setError('Please write a name and a place.');
      return;
    }
    if (!(Number(days) > 0)) {
      setError('Please write a number of days, like 3.');
      return;
    }

    addPlant({
      id: Date.now().toString(),
      name: name,
      place: place,
      everyDays: Number(days),
      lastWatered: Date.now(),
      photoUri: '',
    });
    router.back();
  }

  return (
    <View>
      <TextInput style={styles.input} placeholder="Name" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Place (Bedroom window)" value={place} onChangeText={setPlace} />
      <TextInput style={styles.input} placeholder="Water every ... days" value={days} onChangeText={setDays} keyboardType="number-pad" />
      <Text style={styles.error}>{error}</Text>
      <Button title="Save plant" color="#2F6B3F" onPress={save} />
    </View>
  );
}

const styles = StyleSheet.create({
  input: { backgroundColor: 'white', color: '#1F3D28', padding: 16, borderRadius: 12, marginBottom: 12, fontSize: 16 },
  error: { color: '#B3451F', marginBottom: 12 },
});