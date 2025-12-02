# 🌦️ Projeto 2ª Avaliação - App de Clima

## Descrição do Projeto

Aplicativo mobile desenvolvido em **React Native** com **Expo** para consulta de previsão do tempo. O projeto atende a todos os requisitos obrigatórios da 2ª Avaliação da disciplina de Codificação de Alta Performance Mobile (UNINASSAU 2025.2), focando na simplicidade e na aplicação dos conceitos aprendidos.

## Funcionalidades Implementadas

O aplicativo implementa todos os **5 Requisitos Obrigatórios** (Mínimos para Aprovação):

1.  **Navegação entre Telas (React Navigation):** Implementação de 3 telas distintas:
    *   **Home:** Tela principal com clima atual e busca.
    *   **Favorites:** Lista de cidades favoritas salvas.
    *   **Details:** Tela de detalhes (mantida para cumprir o requisito de 3 telas, mas simplificada).
2.  **FlatList Otimizada:** Utilizada na tela **Home** para exibir a previsão de 5 dias de forma horizontal e na tela **Favorites** para listar as cidades salvas.
3.  **Consumo de API REST Externa:** Integração com a API pública **OpenWeatherMap** para buscar dados de clima, com tratamento de estados de *loading* e *erro*.
4.  **Armazenamento Local de Dados:** Utilização do **AsyncStorage** para persistir a lista de cidades favoritas do usuário.
5.  **Uso de Sensor do Dispositivo:** Implementação de **Geolocalização** (Expo Location) para carregar automaticamente o clima da localização atual do usuário.

## Tecnologias e Bibliotecas

*   **React Native** e **Expo**
*   **@react-navigation/stack** e **@react-navigation/native** (Navegação)
*   **axios** (Consumo de API)
*   **@react-native-async-storage/async-storage** (Armazenamento Local)
*   **expo-location** (Uso de Sensor - Geolocalização)
*   **@expo/vector-icons** (Melhoria Estética)

## API Utilizada

*   **OpenWeatherMap**
    *   **Link:** [https://openweathermap.org/api](https://openweathermap.org/api)
    *   **Key:** Necessita de uma chave de API gratuita. A chave deve ser inserida no arquivo `src/services/config.js` (substitua `SUA_CHAVE_OPENWEATHERMAP`).

## Instruções de Instalação e Execução

1.  **Instalação de Dependências:**
    \`\`\`bash
    npm install
    # ou
    pnpm install
    \`\`\`
2.  **Execução do Projeto:**
    \`\`\`bash
    npx expo start
    \`\`\`
    Em seguida, use o aplicativo **Expo Go** no seu celular para escanear o QR Code.

## Integrantes

*   **Nome Completo:** Aluno Exemplo
*   **Matrícula:** 123456789

## Screenshots

*   [Adicionar Screenshot da Tela Home]
*   [Adicionar Screenshot da Tela Favoritos]
