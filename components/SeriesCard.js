import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { fullUrl } from "../api";

// Une carte de la bibliothèque : couverture, titre, nombre de chapitres.
const SeriesCard = ({ series, onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      {series.cover ? (
        <Image source={{ uri: fullUrl(series.cover) }} style={styles.cover} />
      ) : (
        <View style={[styles.cover, styles.noCover]} />
      )}
      <Text style={styles.title} numberOfLines={2}>{series.title}</Text>
      <Text style={styles.info}>{series.chapters} chapitre{series.chapters > 1 ? "s" : ""}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: { flex: 1, margin: 6, backgroundColor: "#1e1e1e", borderRadius: 10, overflow: "hidden" },
  cardPressed: { opacity: 0.6, transform: [{ scale: 0.97 }] },
  cover: { width: "100%", aspectRatio: 0.7 },
  noCover: { backgroundColor: "#333" },
  title: { color: "#fff", fontSize: 15, fontWeight: "bold", paddingHorizontal: 8, paddingTop: 8 },
  info: { color: "#aaa", fontSize: 13, padding: 8, paddingTop: 2 },
});

export default SeriesCard;
