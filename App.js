import { useEffect, useState } from "react";
import { BackHandler, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import LibraryScreen from "./screens/LibraryScreen";
import SeriesScreen from "./screens/SeriesScreen";
import ReaderScreen from "./screens/ReaderScreen";

export default function App() {
  // L'écran affiché : "library", "series" ou "reader", avec les ids nécessaires.
  const [screen, setScreen] = useState({ name: "library" });

  const goBack = () => {
    if (screen.name === "reader") {
      setScreen({ name: "series", seriesId: screen.seriesId });
    } else {
      setScreen({ name: "library" });
    }
  };

  // Bouton retour d'Android : revenir à l'écran précédent au lieu de quitter l'app.
  // Dépend de [screen] : l'écouteur doit connaître l'écran actuel pour savoir où revenir.
  useEffect(() => {
    if (screen.name === "library") return; // sur la bibliothèque, le retour quitte l'app
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      goBack();
      return true; // true = on a géré le retour nous-mêmes
    });
    return () => sub.remove(); // on retire l'écouteur quand l'écran change
  }, [screen]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.app}>
        <StatusBar style="light" />
        {screen.name === "library" && (
          <LibraryScreen onOpenSeries={(id) => setScreen({ name: "series", seriesId: id })} />
        )}
        {screen.name === "series" && (
          <SeriesScreen
            seriesId={screen.seriesId}
            onBack={goBack}
            onOpenChapter={(chapterId) =>
              setScreen({ name: "reader", seriesId: screen.seriesId, chapterId })
            }
          />
        )}
        {screen.name === "reader" && (
          <ReaderScreen
            seriesId={screen.seriesId}
            chapterId={screen.chapterId}
            onBack={goBack}
            onChangeChapter={(chapterId) => setScreen({ ...screen, chapterId })}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: "#121212" },
});
