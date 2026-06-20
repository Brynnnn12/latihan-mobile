import { View, Text, ScrollView, StyleSheet } from "react-native";

const STORIES = [
  { id: "1", username: "Your Story", isPlus: true, color: "#ccc" },
  { id: "2", username: "alex", color: "#E1306C" },
  { id: "3", username: "jessica", color: "#833AB4" },
  { id: "4", username: "marcus", color: "#FCAF45" },
  { id: "5", username: "sarah", color: "#00C6FF" },
  { id: "6", username: "david", color: "#405DE6" },
  { id: "7", username: "emma", color: "#E1306C" },
  { id: "8", username: "chris", color: "#5851DB" },
];

export default function Stories() {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {STORIES.map((story) => (
          <View key={story.id} style={styles.storyItem}>
            <View
              style={[
                styles.avatarRing,
                !story.isPlus && { borderColor: story.color },
              ]}
            >
              <View
                style={[
                  styles.avatar,
                  { backgroundColor: story.isPlus ? "#f0f0f0" : story.color },
                ]}
              >
                {story.isPlus && <Text style={styles.plusIcon}>+</Text>}
              </View>
            </View>
            {story.isPlus && <Text style={styles.plusLabel}>{story.username}</Text>}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderBottomWidth: 0.5,
    borderBottomColor: "#dbdbdb",
  },
  scrollContent: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 16,
  },
  storyItem: {
    alignItems: "center",
    gap: 4,
  },
  avatarRing: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 3,
    borderColor: "#dbdbdb",
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  plusIcon: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "700",
    marginTop: -2,
  },
  plusLabel: {
    fontSize: 11,
    color: "#262626",
    maxWidth: 68,
    textAlign: "center",
  },
});
