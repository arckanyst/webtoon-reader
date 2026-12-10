import { useEffect, useState } from "react";
import { Image, StyleSheet, View } from "react-native";

// Une page du chapitre, en pleine largeur. Image a besoin d'une hauteur :
// on lit la taille réelle de l'image pour garder ses proportions.
const PageImage = ({ uri }) => {
  const [ratio, setRatio] = useState(null);

  // [uri] : on mesure à nouveau si la page affichée change.
  useEffect(() => {
    Image.getSize(uri, (width, height) => setRatio(width / height), () => setRatio(0.7));
  }, [uri]);

  if (!ratio) return <View style={styles.placeholder} />;
  // Android réduit par défaut les images à 2048 px de haut : une page de webtoon
  // de 15 000 px devenait floue. "none" = pleine résolution (pas d'effet sur iOS).
  // shortcut: une page plus haute que la taille max d'une texture du téléphone (souvent 16 384 px)
  // resterait vide ; si ça arrive, il faudra couper les pages en morceaux.
  return <Image source={{ uri }} resizeMethod="none" style={[styles.page, { aspectRatio: ratio }]} />;
};

const styles = StyleSheet.create({
  page: { width: "100%" },
  placeholder: { width: "100%", height: 600, backgroundColor: "#1e1e1e" },
});

export default PageImage;
