import { useEffect, useState } from "react";
import { FlatList, StyleSheet, TextInput } from "react-native";
import { getJson } from "../api";
import Header from "../components/Header";
import SeriesCard from "../components/SeriesCard";
import StateView from "../components/StateView";

// Écran 1 : la bibliothèque, toutes les séries téléchargées sur le PC.
const LibraryScreen = ({ onOpenSeries }) => {
  const [series, setSeries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const load = () => {
    setLoading(true);
    setError(null);
    getJson("/api/library")
      .then((data) => setSeries(data.filter((s) => !s.adult))) // pas de séries +18 dans l'app
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  // [] : on charge la bibliothèque une seule fois, à l'ouverture de l'écran.
  useEffect(load, []);

  const shown = series.filter((s) => s.title.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <>
      <Header title="Ma bibliothèque" />
      <TextInput
        style={styles.search}
        placeholder="Rechercher une série"
        placeholderTextColor="#888"
        value={search}
        onChangeText={setSearch}
      />
      {loading || error || shown.length === 0 ? (
        <StateView
          loading={loading}
          error={error}
          empty={search ? "Aucune série ne correspond." : "Aucune série téléchargée."}
          onRetry={load}
        />
      ) : (
        <FlatList
          data={shown}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <SeriesCard series={item} onPress={() => onOpenSeries(item.id)} />
          )}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  search: {
    margin: 12, padding: 12, fontSize: 16, color: "#fff",
    backgroundColor: "#262626", borderRadius: 10,
  },
  list: { paddingHorizontal: 6, paddingBottom: 24 },
});

export default LibraryScreen;
