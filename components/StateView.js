import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { API } from "../api";

// Les états prévus d'un écran : chargement, erreur (avec "Réessayer") ou liste vide.
const StateView = ({ loading, error, empty, onRetry }) => {
  if (loading) {
    return (
      <View style={styles.box}>
        <ActivityIndicator size="large" color="#ff7a45" />
        <Text style={styles.text}>Chargement…</Text>
      </View>
    );
  }
  if (error) {
    return (
      <View style={styles.box}>
        <Text style={styles.title}>Impossible de joindre le serveur</Text>
        <Text style={styles.text}>{error}</Text>
        <Text style={styles.hint}>Vérifiez que WebtoonBox tourne sur {API} et que le téléphone est sur le même Wi-Fi.</Text>
        <Pressable
          onPress={onRetry}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Réessayer</Text>
        </Pressable>
      </View>
    );
  }
  return (
    <View style={styles.box}>
      <Text style={styles.text}>{empty}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  box: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 12 },
  title: { color: "#fff", fontSize: 20, fontWeight: "bold", textAlign: "center" },
  text: { color: "#ccc", fontSize: 16, textAlign: "center" },
  hint: { color: "#888", fontSize: 14, textAlign: "center" },
  button: { backgroundColor: "#ff7a45", paddingVertical: 14, paddingHorizontal: 28, borderRadius: 10 },
  buttonPressed: { opacity: 0.6 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});

export default StateView;
