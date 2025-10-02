import { View, FlatList, StyleSheet, Text } from "react-native";
import { useSelector } from "react-redux";
import MovieCard from "../components/MovieCard";
import Header from "../components/Header";

export default function FavoritesScreen() {
  const favorites = useSelector(state => state.favorites);

  if (favorites.length === 0) {
    return (
      <View style={{ flex: 1 }}>
      <Header navigation={navigation} />
      <View style={styles.center}>
        <Text>No favorite movies yet!</Text>
      </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <Header navigation={navigation} />
    <FlatList
      data={favorites}
      keyExtractor={item => item.id.toString()}
      renderItem={({ item }) => <MovieCard movie={item} />}
      contentContainerStyle={styles.list}
    />
    </View>
  );
}

const styles = StyleSheet.create({
  list: { padding: 10 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
