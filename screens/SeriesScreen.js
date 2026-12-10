import { useEffect, useState } from "react";
import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { fullUrl, getJson } from "../api";
import Header from "../components/Header";
import StateView from "../components/StateView";

// Écran 2 : une série, sa couverture, son résumé et ses chapitres téléchargés.
const SeriesScreen = ({ seriesId, onBack, onOpenChapter }) => {
  const [series, setSeries] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showFullText, setShowFullText] = useState(false);

  const load = () => {
    setLoading(true);
    setError(null);
    getJson(`/api/library/${encodeURIComponent(seriesId)}`)
      .then(setSeries)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  // [seriesId] : on recharge si on ouvre une autre série.
  useEffect(load, [seriesId]);

  if (loading || error) {
    return (
      <>
        <Header title="Série" onBack={onBack} />
        <StateView loading={loading} error={error} onRetry={load} />
      </>
    );
  }

  const top = (
    <View style={styles.top}>
      {series.cover && <Image source={{ uri: fullUrl(series.cover) }} style={styles.cover} />}
      {series.author ? <Text style={styles.meta}>{series.author}</Text> : null}
      {series.description ? (
        <Pressable
          onPress={() => setShowFullText(!showFullText)}
          style={({ pressed }) => pressed && styles.descriptionPressed}
        >
          <Text style={styles.description} numberOfLines={showFullText ? undefined : 4}>
            {series.description}
          </Text>
          <Text style={styles.more}>{showFullText ? "Réduire" : "Lire la suite"}</Text>
        </Pressable>
      ) : null}
      <Text style={styles.section}>{series.chapters.length} chapitres téléchargés</Text>
    </View>
  );

  return (
    <>
      <Header title={series.title} onBack={onBack} />
      <FlatList
        data={series.chapters}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={top}
        ListEmptyComponent={<Text style={styles.meta}>Aucun chapitre lisible.</Text>}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => onOpenChapter(item.id)}
            style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
          >
            <Text style={styles.rowTitle}>{item.label}</Text>
            <Text style={styles.rowInfo}>{item.pages} pages</Text>
          </Pressable>
        )}
      />
    </>
  );
};

const styles = StyleSheet.create({
  top: { padding: 16, gap: 10 },
  cover: { width: 180, aspectRatio: 0.7, alignSelf: "center", borderRadius: 10 },
  meta: { color: "#aaa", fontSize: 15, textAlign: "center", padding: 8 },
  description: { color: "#ddd", fontSize: 15, lineHeight: 22 },
  descriptionPressed: { opacity: 0.5 },
  more: { color: "#ff7a45", fontSize: 15, marginTop: 4 },
  section: { color: "#fff", fontSize: 18, fontWeight: "bold", marginTop: 8 },
  row: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    paddingVertical: 16, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: "#2a2a2a",
  },
  rowPressed: { backgroundColor: "#2a2a2a" },
  rowTitle: { color: "#fff", fontSize: 17 },
  rowInfo: { color: "#888", fontSize: 14 },
});

export default SeriesScreen;
