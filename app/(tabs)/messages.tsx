import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function Messages() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Messages</Text>

      <View style={styles.item}>
        <Text>Staff Conversations</Text>
        <Text>1</Text>
      </View>

      <View style={styles.item}>
        <Text>Sent Messages</Text>
      </View>

      {/* Floating Button */}
      <TouchableOpacity style={styles.fab}>
        <Text style={{ color: "#fff", fontSize: 24 }}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { textAlign: "center", fontSize: 20 },
  item: {
    padding: 15,
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 20,
    backgroundColor: "red",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
});