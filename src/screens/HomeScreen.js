import { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, FlatList, StyleSheet, Alert } from "react-native";
import { useLocation } from "../hooks/useLocation";
import { getWeatherByCity, getWeatherByLocation } from "../services/api";
import { saveCity } from "../storage/cityStorage";
import { MaterialIcons } from '@expo/vector-icons'; // Adicionando ícones

// Componente para renderizar cada item da previsão
const ForecastItem = ({ item }) => (
  <View style={styles.forecastItem}>
    <Text style={styles.forecastDate}>{new Date(item.dt * 1000).toLocaleDateString('pt-BR')}</Text>
    <Text style={styles.forecastTemp}>{Math.round(item.main.temp)}°C</Text>
    <Text style={styles.forecastDesc}>{item.weather[0].description}</Text>
  </View>
);

export default function HomeScreen({ navigation }) {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { coords, errorMsg: locationError } = useLocation();

  // Função para buscar a previsão de 5 dias (simulando a FlatList otimizada)
  async function getFiveDayForecast(lat, lon) {
    const FORECAST_URL = "https://api.openweathermap.org/data/2.5/forecast";
    const API_KEY = "SUA_CHAVE_OPENWEATHERMAP"; // Usar a chave do config.js

    try {
      const response = await axios.get(FORECAST_URL, {
        params: {
          lat: lat,
          lon: lon,
          appid: API_KEY,
          units: "metric",
          lang: "pt_br",
        },
      });
      // Filtrar para obter uma previsão por dia (a cada 24h, 8 itens)
      const dailyForecast = response.data.list.filter((item, index) => index % 8 === 0).slice(0, 5);
      setForecast(dailyForecast);
    } catch (err) {
      console.error("Erro ao buscar previsão de 5 dias:", err);
      // Não é um erro crítico, apenas loga
    }
  }

  async function loadWeather(lat, lon, cityName) {
    setLoading(true);
    setError(null);
    try {
      const data = await getWeatherByLocation(lat, lon);
      setWeather(data);
      getFiveDayForecast(lat, lon); // Busca a previsão de 5 dias
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function searchCity() {
    if (!city) return;

    setLoading(true);
    setError(null);
    try {
      const data = await getWeatherByCity(city);
      setWeather(data);
      getFiveDayForecast(data.coord.lat, data.coord.lon);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleFavorite() {
    if (weather) {
      try {
        await saveCity(weather.name);
        Alert.alert("Sucesso", `${weather.name} adicionada aos favoritos!`);
      } catch (e) {
        Alert.alert("Erro", "Não foi possível salvar a cidade.");
      }
    }
  }

  useEffect(() => {
    if (coords) {
      loadWeather(coords.latitude, coords.longitude);
    } else if (locationError) {
      setError(`Erro de localização: ${locationError}. Tente buscar uma cidade.`);
    }
  }, [coords, locationError]);

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Buscar cidade..."
          value={city}
          onChangeText={setCity}
          style={styles.input}
          onSubmitEditing={searchCity}
        />
        <TouchableOpacity style={styles.searchButton} onPress={searchCity}>
          <MaterialIcons name="search" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator size="large" color="#4682B4" style={styles.loading} />}
      {error && <Text style={styles.errorText}>{error}</Text>}

      {weather && (
        <View style={styles.weatherContainer}>
          <View style={styles.header}>
            <Text style={styles.cityName}>{weather.name}</Text>
            <TouchableOpacity onPress={handleFavorite}>
              <MaterialIcons name="favorite-border" size={30} color="#FF6347" />
            </TouchableOpacity>
          </View>
          <Text style={styles.temp}>{Math.round(weather.main.temp)}°C</Text>
          <Text style={styles.description}>{weather.weather[0].description}</Text>

          <View style={styles.detailsRow}>
            <Text style={styles.detailText}>Máx: {Math.round(weather.main.temp_max)}°C</Text>
            <Text style={styles.detailText}>Mín: {Math.round(weather.main.temp_min)}°C</Text>
          </View>

          <Text style={styles.forecastTitle}>Previsão para 5 dias (FlatList)</Text>
          <FlatList
            data={forecast}
            keyExtractor={(item, index) => index.toString()}
            renderItem={ForecastItem}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.flatList}
          />

          <TouchableOpacity
            style={styles.favoritesButton}
            onPress={() => navigation.navigate("Favorites")}
          >
            <Text style={styles.favoritesButtonText}>Ver Cidades Favoritas</Text>
          </TouchableOpacity>
        </View>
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
  searchContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  searchButton: {
    backgroundColor: '#4682B4',
    padding: 12,
    borderRadius: 8,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loading: {
    marginTop: 30,
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
  },
  weatherContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  cityName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
  },
  temp: {
    fontSize: 64,
    fontWeight: '200',
    color: '#4682B4',
    marginBottom: 5,
  },
  description: {
    fontSize: 20,
    color: '#666',
    marginBottom: 20,
    textTransform: 'capitalize',
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  detailText: {
    fontSize: 18,
    color: '#333',
  },
  forecastTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  flatList: {
    marginBottom: 20,
  },
  forecastItem: {
    backgroundColor: '#E0FFFF', // Azul Claro
    padding: 15,
    borderRadius: 8,
    marginRight: 10,
    alignItems: 'center',
    width: 120,
  },
  forecastDate: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  forecastTemp: {
    fontSize: 24,
    fontWeight: '300',
    color: '#4682B4',
    marginVertical: 5,
  },
  forecastDesc: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  favoritesButton: {
    backgroundColor: '#FF6347', // Vermelho Tomate
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  favoritesButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
