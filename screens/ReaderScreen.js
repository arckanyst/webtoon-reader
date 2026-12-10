import { useEffect, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { fullUrl, getJson } from "../api";
import ChapterPicker from "../components/ChapterPicker";
import Header from "../components/Header";
import PageImage from "../components/PageImage";
import StateView from "../components/StateView";

// Écran 3 : le lecteur, les pages du chapitre les unes sous les autres.
const ReaderScreen = ({ seriesId, chapterId, onBack, onChangeChapter }) => {
  const [chapter, setChapter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  const load = () => {
    setLoading(true);
    setError(null);
    getJson(`/api/library/${encodeURIComponent(seriesId)}/${encodeURIComponent(chapterId)}`)
      .then(setChapter)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  // [chapterId] : on recharge quand on passe au chapitre suivant / précédent.
  useEffect(load, [chapterId]);

  const pick = (id) => {
    setPickerOpen(false);
    onChangeChapter(id);
  };

  if (loading || error) {
    return (
      <>
        <Header title="Lecture" onBack={onBack} />
        <StateView loading={loading} error={error} onRetry={load} />
      </>
    );
  }

  // Boutons précédent / suivant, désactivés au premier et au dernier chapitre.
  const nav = (
    <View style={styles.nav}>
      {[["‹ Précédent", chapter.prev], ["Suivant ›", chapter.next]].map(([text, id]) => (
        <Pressable
          key={text}
          disabled={!id}
          onPress={() => onChangeChapter(id)}
          style={({ pressed }) => [styles.navButton, !id && styles.navDisabled, pressed && styles.navPressed]}
        >
          <Text style={styles.navText}>{text}</Text>
        </Pressable>
      ))}
    </View>
  );

  return (
    <>
      <Header title={`${chapter.series_title} · ${chapter.label}`} onBack={onBack}>
        <Pressable
          onPress={() => setPickerOpen(true)}
          style={({ pressed }) => [styles.listButton, pressed && styles.navPressed]}
        >
          <Text style={styles.navText}>☰</Text>
        </Pressable>
      </Header>
      <FlatList
        data={chapter.pages}
        keyExtractor={(item) => item}
        renderItem={({ item }) => <PageImage uri={fullUrl(item)} />}
        ListFooterComponent={nav}
        initialNumToRender={2}
        windowSize={5} // pages en pleine résolution (~50 Mo chacune) : on en garde peu en mémoire
      />
      <ChapterPicker
        visible={pickerOpen}
        chapters={chapter.all}
        currentId={chapter.id}
        onPick={pick}
        onClose={() => setPickerOpen(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  nav: { flexDirection: "row", gap: 12, padding: 16, paddingBottom: 32 },
  navButton: { flex: 1, padding: 16, borderRadius: 10, backgroundColor: "#ff7a45", alignItems: "center" },
  navDisabled: { backgroundColor: "#444" },
  navPressed: { opacity: 0.6 },
  navText: { color: "#fff", fontSize: 17, fontWeight: "bold" },
  listButton: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center", backgroundColor: "#333" },
});

export default ReaderScreen;
