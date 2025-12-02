import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from '../screens/HomeScreen';
import DetailsScreen from '../screens/DetailsScreen';
import FavoritesScreen from '../screens/FavoritesScreen';

const Stack = createStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#4682B4', // Azul Aço
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Clima Atual' }} />
      <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'Detalhes da Previsão' }} />
      <Stack.Screen name="Favorites" component={FavoritesScreen} options={{ title: 'Cidades Favoritas' }} />
    </Stack.Navigator>
  );
}
