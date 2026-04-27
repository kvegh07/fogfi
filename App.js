import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0)

  function increment() {
    const newValue = count + 1;
    setCount(newValue)
    //console.log(count)
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Forgalom</Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.bodyText}>Számláló:</Text>
        <Text style={styles.countText}>{count}</Text>
        <Button title='Számol' onPress={increment} />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#00fdbe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    backgroundColor: 'gold',
    width: '100%',
  },
  headerText: {
    fontSize: 34,
    textAlign: 'center',
    padding: 5,
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bodyText: {
    fontSize: 24,
  },
  countText: {
    fontSize: 74,
    fontWeight: 'bold',
  },
});
