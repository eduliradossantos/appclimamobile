import { View, Text, StyleSheet } from "react-native";

export default function DetailsScreen({ route }) {
  const { city } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Detalhes da Cidade</Text>
      <Text style={styles.cityText}>Cidade: {city}</Text>
      <Text style={styles.infoText}>Esta tela pode ser usada para exibir informações mais detalhadas sobre a cidade, como um mapa ou um histórico de clima.</Text>
      <Text style={styles.infoText}>No entanto, para simplificar e focar nos requisitos mínimos, a previsão de 5 dias foi movida para a tela principal.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F5F5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  cityText: {
    fontSize: 18,
    marginBottom: 10,
    color: '#4682B4',
  },
  infoText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
    lineHeight: 24,
  }
});
