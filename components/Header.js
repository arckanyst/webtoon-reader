import { Pressable, StyleSheet, Text, View } from "react-native";

// Barre du haut : bouton retour (optionnel), titre, bouton à droite (optionnel, via children).
const Header = ({ title, onBack, children }) => {
  return (
    <View style={styles.bar}>
      {onBack && (
        <Pressable
          onPress={onBack}
          hitSlop={12}
          style={({ pressed }) => [styles.back, pressed && styles.pressed]}
        >
          <Text style={styles.backText}>‹</Text>
        </Pressable>
      )}
      <Text style={styles.title} numberOfLines={1}>{title}</Text>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  bar: { flexDirection: "row", alignItems: "center", padding: 12, gap: 8, backgroundColor: "#1a1a1a" },
  back: { width: 44, height: 44, alignItems: "center", justifyContent: "center", borderRadius: 22 },
  pressed: { backgroundColor: "#333" },
  backText: { color: "#fff", fontSize: 32, lineHeight: 34 },
  title: { flex: 1, color: "#fff", fontSize: 20, fontWeight: "bold" },
});

export default Header;
