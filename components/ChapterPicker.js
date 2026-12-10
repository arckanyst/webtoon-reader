import { FlatList, Modal, Pressable, StyleSheet, Text, View } from "react-native";

// Modale pour sauter à un autre chapitre. On en sort par "Fermer" (iOS et Android)
// ou par le bouton retour d'Android (onRequestClose).
const ChapterPicker = ({ visible, chapters, currentId, onPick, onClose }) => {
  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <Text style={styles.title}>Chapitres</Text>
          <FlatList
            data={chapters}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => {
              const current = item.id === currentId;
              return (
                <Pressable
                  onPress={() => onPick(item.id)}
                  style={({ pressed }) => [styles.row, current && styles.rowCurrent, pressed && styles.rowPressed]}
                >
                  <Text style={[styles.rowText, current && styles.rowTextCurrent]}>{item.label}</Text>
                </Pressable>
              );
            }}
          />
          <Pressable onPress={onClose} style={({ pressed }) => [styles.close, pressed && styles.closePressed]}>
            <Text style={styles.closeText}>Fermer</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.6)", justifyContent: "flex-end" },
  sheet: { maxHeight: "75%", backgroundColor: "#1e1e1e", borderTopLeftRadius: 16, borderTopRightRadius: 16, padding: 16 },
  title: { color: "#fff", fontSize: 20, fontWeight: "bold", marginBottom: 8 },
  row: { paddingVertical: 14, paddingHorizontal: 12, borderRadius: 8 },
  rowCurrent: { backgroundColor: "#3a2418" },
  rowPressed: { backgroundColor: "#333" },
  rowText: { color: "#ddd", fontSize: 17 },
  rowTextCurrent: { color: "#ff7a45", fontWeight: "bold" },
  close: { marginTop: 12, padding: 16, borderRadius: 10, backgroundColor: "#ff7a45", alignItems: "center" },
  closePressed: { opacity: 0.6 },
  closeText: { color: "#fff", fontSize: 17, fontWeight: "bold" },
});

export default ChapterPicker;
