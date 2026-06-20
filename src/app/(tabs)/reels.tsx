import { View, Text, StyleSheet } from "react-native";

export default function ReelsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>Reels</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.icon}>🎬</Text>
        <Text style={styles.title}>Reels</Text>
        <Text style={styles.subtitle}>Coming soon</Text>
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
  logo: {
    fontSize: 22,
    fontWeight: "700",
    color: "#262626",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  icon: {
    fontSize: 64,
    opacity: 0.3,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#262626",
  },
  subtitle: {
    fontSize: 14,
    color: "#8e8e8e",
  },
});
