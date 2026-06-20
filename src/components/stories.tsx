import { View, Text, ScrollView, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const INSTA_GRADIENT: readonly [string, string, string, string] = [
  "#FCAF45",
  "#E1306C",
  "#833AB4",
  "#405DE6",
] as const;

const STORIES = [
  { id: "1", username: "Your story", isPlus: true },
  { id: "2", username: "alex", emoji: "😎" },
  { id: "3", username: "jessica", emoji: "✨" },
  { id: "4", username: "marcus", emoji: "🎸" },
  { id: "5", username: "sarah", emoji: "🎨" },
  { id: "6", username: "david", emoji: "🏃" },
  { id: "7", username: "emma", emoji: "🌸" },
  { id: "8", username: "chris", emoji: "📸" },
  { id: "9", username: "luna", emoji: "🌙" },
  { id: "10", username: "max", emoji: "🎮" },
];

function StoryAvatar({
  emoji,
  isPlus,
}: {
  emoji?: string;
  isPlus?: boolean;
}) {
  const inner = (
    <View style={styles.avatarInner}>
      {isPlus ? (
        <View style={styles.plusCircle}>
          <Text style={styles.plusText}>+</Text>
        </View>
      ) : (
        <Text style={styles.avatarEmoji}>{emoji}</Text>
      )}
    </View>
  );

  if (isPlus) {
    return (
      <View style={[styles.ring, styles.ringGray]}>{inner}</View>
    );
  }

  return (
    <LinearGradient
      colors={INSTA_GRADIENT}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.ring}
    >
      {inner}
    </LinearGradient>
  );
}

export default function Stories() {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {STORIES.map((story) => (
          <View key={story.id} style={styles.item}>
            <StoryAvatar emoji={story.emoji} isPlus={story.isPlus} />
            <Text style={styles.username} numberOfLines={1}>
              {story.username}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const RING_SIZE = 68;
const AVATAR_SIZE = 58;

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
  item: {
    alignItems: "center",
    gap: 4,
    width: 74,
  },
  ring: {
    width: RING_SIZE,
    height: RING_SIZE,
    borderRadius: RING_SIZE / 2,
    alignItems: "center",
    justifyContent: "center",
  },
  ringGray: {
    backgroundColor: "#dbdbdb",
  },
  avatarInner: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarEmoji: {
    fontSize: 26,
  },
  plusCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#0095F6",
    alignItems: "center",
    justifyContent: "center",
  },
  plusText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginTop: -1,
  },
  username: {
    fontSize: 11,
    color: "#262626",
    maxWidth: 74,
    textAlign: "center",
  },
});
