import axios from "axios";
import { API_KEY, BASE_URL } from "./config";

// Função para obter o clima por coordenadas (lat, lon)
export async function getWeatherByLocation(lat, lon) {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        lat: lat,
        lon: lon,
        appid: API_KEY,
        units: "metric", // Para obter a temperatura em Celsius
        lang: "pt_br", // Para obter a descrição em português
      },
    });
    return response.data;
  } catch (error) {
    console.log("Erro na API OpenWeatherMap:", error.response?.data || error.message);
    throw new Error("Não foi possível carregar o clima.");
  }
}

// Função para obter o clima por nome da cidade
export async function getWeatherByCity(city) {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: city,
        appid: API_KEY,
        units: "metric",
        lang: "pt_br",
      },
    });
    return response.data;
  } catch (error) {
    console.log("Erro ao buscar por cidade:", error.response?.data || error.message);
    throw new Error("Cidade não encontrada.");
  }
}
