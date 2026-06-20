import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>username</Text>
        <TouchableOpacity>
          <Ionicons name="menu-outline" size={24} color="#262626" />
        </TouchableOpacity>
      </View>

      <View style={styles.profile}>
        <LinearGradient
          colors={["#FCAF45", "#E1306C", "#833AB4", "#405DE6"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.avatarRing}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarEmoji}>👤</Text>
          </View>
        </LinearGradient>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statNum}>0</Text>
            <Text style={styles.statLabel}>posts</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNum}>1.2K</Text>
            <Text style={styles.statLabel}>followers</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNum}>456</Text>
            <Text style={styles.statLabel}>following</Text>
          </View>
        </View>
      </View>

      <View style={styles.bio}>
        <Text style={styles.bioName}>Username</Text>
        <Text style={styles.bioText}>✨ living life</Text>
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.editBtn}>
          <Text style={styles.editText}>Edit profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.shareBtn}>
          <Ionicons name="person-add-outline" size={16} color="#262626" />
        </TouchableOpacity>
      </View>

      <View style={styles.gridPlaceholder}>
        {(
          [
            ["#FF6B6B", "#EE5A24"],
            ["#4ECDC4", "#2C8F88"],
            ["#A66CFF", "#6C3CB0"],
            ["#FFD166", "#F08A5D"],
            ["#2EC4B6", "#1A936F"],
            ["#FF9FF3", "#E1306C"],
            ["#54A0FF", "#405DE6"],
            ["#5F27CD", "#341561"],
            ["#00D2D3", "#01A3A4"],
          ] as [string, string][]
        ).map((colors, i) => (
          <View key={i} style={styles.gridItem}>
            <LinearGradient
              colors={colors}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
          </View>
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 54,
    paddingBottom: 10,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: "#dbdbdb",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#262626",
  },
  profile: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 32,
  },
  avatarRing: {
    width: 86,
    height: 86,
    borderRadius: 43,
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarEmoji: {
    fontSize: 34,
  },
  stats: {
    flexDirection: "row",
    gap: 28,
  },
  stat: {
    alignItems: "center",
    gap: 2,
  },
  statNum: {
    fontSize: 17,
    fontWeight: "700",
    color: "#262626",
  },
  statLabel: {
    fontSize: 13,
    color: "#8e8e8e",
  },
  bio: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  bioName: {
    fontSize: 13,
    fontWeight: "600",
    color: "#262626",
  },
  bioText: {
    fontSize: 13,
    color: "#262626",
    marginTop: 2,
  },
  actionRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingTop: 14,
    gap: 8,
  },
  editBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#dbdbdb",
    borderRadius: 8,
    paddingVertical: 7,
    alignItems: "center",
  },
  editText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#262626",
  },
  shareBtn: {
    borderWidth: 1,
    borderColor: "#dbdbdb",
    borderRadius: 8,
    paddingVertical: 7,
    paddingHorizontal: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  gridPlaceholder: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 16,
  },
  gridItem: {
    width: "33.333%",
    aspectRatio: 1,
    borderWidth: 0.5,
    borderColor: "#fff",
  },
});
