import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { increment } from '../store/slices/exampleSlice';

export default function HomeScreen() {
  const dispatch = useAppDispatch();
  const count = useAppSelector(state => state.example.value);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>hood-riotx-dist</Text>
      <Text>Counter: {count}</Text>
      <Button title="Increment" onPress={() => dispatch(increment())} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: '600', marginBottom: 12 }
});