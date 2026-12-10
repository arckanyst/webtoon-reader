import Constants from "expo-constants";

// Le serveur WebtoonBox tourne sur le même PC qu'Expo : on reprend l'adresse IP
// qu'Expo Go utilise déjà (ex. "192.168.1.20:8081") et on change le port.
// EXPO_PUBLIC_API_URL (fichier .env) permet de forcer une autre adresse si besoin.
const host = Constants.expoConfig?.hostUri?.split(":")[0] ?? "localhost";
export const API = process.env.EXPO_PUBLIC_API_URL ?? `http://${host}:8000`;

// Les adresses d'images renvoyées par l'API commencent par "/media/..." :
// le téléphone a besoin de l'adresse complète.
export const fullUrl = (path) => API + path;

// fetch + vérification du code HTTP : un 404 doit devenir une erreur affichée.
export async function getJson(path) {
  const response = await fetch(API + path);
  if (!response.ok) {
    throw new Error(`Le serveur a répondu ${response.status}`);
  }
  return response.json();
}
