import { useState, useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { getCities, removeCity } from "../storage/cityStorage"; // Corrigido o import
import { MaterialIcons } from '@expo/vector-icons';

// Componente para renderizar cada item da cidade favorita
const CityItem = ({ city, onRemove, onPress }) => (
  <TouchableOpacity style={styles.cityItem} onPress={onPress}>
    <Text style={styles.cityText}>{city}</Text>
    <TouchableOpacity onPress={onRemove} style={styles.removeButton}>
      <MaterialIcons name="delete" size={24} color="#FF6347" />
    </TouchableOpacity>
  </TouchableOpacity>
);

export default function FavoritesScreen({ navigation }) {
  const [cities, setCities] = useState([]);

  async function load() {
    try {
      const loadedCities = await getCities();
      setCities(loadedCities);
    } catch (e) {
      Alert.alert("Erro", "Não foi possível carregar as cidades favoritas.");
    }
  }

  async function handleRemove(city) {
    try {
      await removeCity(city);
      load();
      Alert.alert("Sucesso", `${city} removida dos favoritos.`);
    } catch (e) {
      Alert.alert("Erro", "Não foi possível remover a cidade.");
    }
  }

  useEffect(() => {
    // Adiciona um listener para recarregar a lista sempre que a tela for focada
    const unsubscribe = navigation.addListener('focus', () => {
      load();
    });

    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>
      {cities.length === 0 ? (
        <Text style={styles.emptyText}>Nenhuma cidade favorita salva.</Text>
      ) : (
        <FlatList
          data={cities}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <CityItem
              city={item}
              onRemove={() => handleRemove(item)}
              onPress={() => {
                // Navega para a tela Home e passa a cidade para busca
                navigation.navigate("Home", { city: item });
              }}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F5F5',
  },
  cityItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  cityText: {
    fontSize: 18,
    color: '#333',
    fontWeight: '500',
  },
  removeButton: {
    padding: 5,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#666',
  }
});
