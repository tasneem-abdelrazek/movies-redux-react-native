import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { Ionicons } from "@expo/vector-icons";

export default function Header({ navigation }) {
  const favorites = useSelector(state => state.favorites);

  return (
    <View style={styles.header}>
      <Text style={styles.title}>Movies</Text>
      <TouchableOpacity onPress={() => navigation.navigate("Favorites")}>
        <Ionicons name="heart" size={28} color="red" />
        {favorites.length > 0 && (
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{favorites.length}</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 15,
    backgroundColor: "#f9f9f9",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: { fontSize: 20, fontWeight: "bold" },
  countBadge: {
    position: "absolute",
    right: -6,
    top: -6,
    backgroundColor: "red",
    borderRadius: 10,
    paddingHorizontal: 5,
  },
  countText: { color: "#fff", fontSize: 12 },
});
