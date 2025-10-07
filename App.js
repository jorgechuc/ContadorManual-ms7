import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import TextButton from './components/TextButton';

export default function App() {
  const [conteo, setConteo] = useState(0)

  const contar = () => setConteo(conteo + 1)

  const reiniciar = () => setConteo(0)

  return (
    <View
      style={styles.container}>

      <View style={styles.conteoStyle}>
        <Text style={{fontSize: 24}}>Conteo:</Text>
      </View>

      <View style={styles.conteoContainer}>
        <Text style={styles.conteoTextStyle}>
          {conteo}
        </Text>
      </View>

      <View style={styles.controlsContainer}>
        <TextButton title='Contar' onTab={contar}/>
        <TextButton title='Reiniciar' onTab={reiniciar}/>
      </View>
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffff',
    marginVertical: 40,
    marginHorizontal: 16,
  },
  conteoContainer: {
    flex: 0,
    marginVertical: 48,
    borderColor: 'gray',
    borderWidth: 2,
    alignItems: 'center',
    padding: 24,
  },
  conteoStyle: {
    flex: 0,
    fontSize: 24,
  },
  conteoTextStyle: {
    fontSize: 36,
    color: 'red',
  },
  controlsContainer: {
    flex: 0,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  buttonStyle: {
    color: 'red',
  }
});
