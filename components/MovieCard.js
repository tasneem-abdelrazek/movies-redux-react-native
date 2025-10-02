import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { addFavorite, removeFavorite } from "../redux/favoritesSlice";
import { Ionicons } from "@expo/vector-icons";

export default function MovieCard({ movie }) {
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.favorites);
  const isFavorite = favorites.some(fav => fav.id === movie.id);

  const toggleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(movie));
    } else {
      dispatch(addFavorite(movie));
    }
  };

  return (
    <View style={styles.card}>
      <Image 
        source={{ uri: `https://image.tmdb.org/t/p/w200${movie.poster_path}` }} 
        style={styles.image} 
      />
      <View style={styles.info}>
        <Text style={styles.title}>{movie.title}</Text>
      </View>
      <TouchableOpacity onPress={toggleFavorite}>
        <Ionicons name={isFavorite ? "heart" : "heart-outline"} size={24} color="red" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    marginVertical: 5,
    backgroundColor: "#fff",
    borderRadius: 10,
    elevation: 3,
  },
  image: { width: 60, height: 90, borderRadius: 5 },
  info: { flex: 1, marginLeft: 10 },
  title: { fontSize: 16, fontWeight: "bold" },
});
