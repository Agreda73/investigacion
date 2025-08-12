import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  View,
  Text,
  Button,
  Image,
  StyleSheet,
  SafeAreaView
} from 'react-native';

const Stack = createNativeStackNavigator();

// Componente reutilizable Card del estudiante
const StudentCard = ({ name, age, image }) => (
  <View style={styles.card}>
    <Image source={image} style={styles.image} />
    <Text style={styles.name}>{name}</Text>
    <Text style={styles.age}>Edad: {age} años</Text>

  </View>
);

// Pantalla Principal
const HomeScreen = ({ navigation }) => (
  
  <SafeAreaView style={styles.container}>
    <Image
      source={require('./assets/icon.png')}
      style={styles.image}
      resizeMode="contain"
    />
    <Text style={styles.title}>Módulo Desarrollo de Componentes para Dispositivos Móviles</Text>

    <View style={styles.buttonContainer}>
      <Button
        title="Ver información del estudiante"
        color="#001a63ff"
        onPress={() => navigation.navigate('Estudiante')}
      />
    </View>
  </SafeAreaView>
);

// Pantalla del Estudiante
const StudentScreen = ({ navigation }) => (
  <SafeAreaView style={styles.container}>
    <StudentCard
      name="Roberto Agreda"
      age={18}
      image={require('./assets/tung tung.webp')} 
      codigo={20200718}
      nie={3545463}
    />
    <View style={styles.buttonContainer}>
      <Button title="Volver al Inicio" color="#57C5E0" onPress={() => navigation.goBack()} />
    </View>
  </SafeAreaView>
);

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Inicio">
        <Stack.Screen name="Inicio" component={HomeScreen} />
        <Stack.Screen name="Estudiante" component={StudentScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#003244ff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#ffffffff'
  },
  buttonContainer: {
    marginTop: 20
  },
  card: {
    backgroundColor: '#006e8aff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 5,
    width: '100%',
    maxWidth: 320,
    marginBottom: 20
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffffff'
  },
  age: {
    fontSize: 16,
    color: '#928e8eff'
  }
});
