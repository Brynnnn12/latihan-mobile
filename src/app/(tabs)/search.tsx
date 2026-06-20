import { View, Text, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const GRID_COLORS = [
  ["#FF6B6B", "#EE5A24"],
  ["#4ECDC4", "#2C8F88"],
  ["#A66CFF", "#6C3CB0"],
  ["#FFD166", "#F08A5D"],
  ["#2EC4B6", "#1A936F"],
  ["#FF9FF3", "#E1306C"],
  ["#54A0FF", "#405DE6"],
  ["#5F27CD", "#341561"],
  ["#00D2D3", "#01A3A4"],
];

export default function SearchScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Search</Text>
      </View>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={16} color="#8e8e8e" />
        <TextInput
          style={styles.input}
          placeholder="Search"
          placeholderTextColor="#8e8e8e"
        />
      </View>
      <View style={styles.grid}>
        {GRID_COLORS.map((pair, i) => (
          <View key={i} style={[styles.gridItem, { backgroundColor: pair[0] }]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    paddingTop: 54,
    paddingBottom: 8,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: "#dbdbdb",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#262626",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#efefef",
    borderRadius: 10,
    marginHorizontal: 12,
    marginVertical: 10,
    paddingHorizontal: 12,
    gap: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 15,
    color: "#262626",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  gridItem: {
    width: "33.333%",
    aspectRatio: 1,
    borderWidth: 0.5,
    borderColor: "#fff",
  },
});
