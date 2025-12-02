import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "@fav_cities";

export async function saveCity(city) {
  const stored = await AsyncStorage.getItem(KEY);
  const list = stored ? JSON.parse(stored) : [];

  if (!list.includes(city)) {
    list.push(city);
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
  }

  return list;
}

export async function getCities() {
  const stored = await AsyncStorage.getItem(KEY);
  return stored ? JSON.parse(stored) : [];
}

export async function removeCity(city) {
  const stored = await AsyncStorage.getItem(KEY);
  let list = stored ? JSON.parse(stored) : [];

  list = list.filter(c => c !== city);

  await AsyncStorage.setItem(KEY, JSON.stringify(list));
  return list;
}
