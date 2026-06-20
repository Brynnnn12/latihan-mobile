import { FlatList, View, Text, StyleSheet } from "react-native";
import Stories from "@/components/stories";
import Post from "@/components/post";

const POSTS = [
  {
    id: "1",
    username: "alex",
    avatarColor: "#E1306C",
    imageColor: "#FF6B6B",
    imageEmoji: "🌅",
    caption: "Golden hour vibes! 🌇",
    likes: 142,
    comments: [
      { username: "jessica", text: "So beautiful!" },
      { username: "marcus", text: "Where is this?" },
    ],
    timestamp: "2 HOURS AGO",
  },
  {
    id: "2",
    username: "jessica",
    avatarColor: "#833AB4",
    imageColor: "#4ECDC4",
    imageEmoji: "🍜",
    caption: "Homemade ramen session 🥟",
    likes: 89,
    comments: [
      { username: "sarah", text: "Recipe please! 🙏" },
      { username: "david", text: "Looks amazing" },
      { username: "alex", text: "I'm coming over!" },
    ],
    timestamp: "4 HOURS AGO",
  },
  {
    id: "3",
    username: "marcus_",
    avatarColor: "#FCAF45",
    imageColor: "#A66CFF",
    imageEmoji: "🎸",
    caption: "New gear day!",
    likes: 234,
    comments: [
      { username: "chris", text: "Nice setup!" },
    ],
    timestamp: "6 HOURS AGO",
  },
  {
    id: "4",
    username: "sarah_design",
    avatarColor: "#00C6FF",
    imageColor: "#FFD166",
    imageEmoji: "🎨",
    caption: "Current project progress",
    likes: 67,
    comments: [
      { username: "emma", text: "Love the colors!" },
      { username: "jessica", text: "So talented 🔥" },
    ],
    timestamp: "8 HOURS AGO",
  },
  {
    id: "5",
    username: "chris_runs",
    avatarColor: "#405DE6",
    imageColor: "#2EC4B6",
    imageEmoji: "🏃",
    caption: "Morning run complete! 10k ✅",
    likes: 178,
    comments: [
      { username: "marcus_", text: "Let's go!" },
      { username: "david", text: "Pace?" },
    ],
    timestamp: "10 HOURS AGO",
  },
];

export default function FeedScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>Instagram</Text>
      </View>
      <FlatList
        data={POSTS}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<Stories />}
        renderItem={({ item }) => (
          <Post
            username={item.username}
            avatarColor={item.avatarColor}
            imageColor={item.imageColor}
            imageEmoji={item.imageEmoji}
            caption={item.caption}
            likes={item.likes}
            comments={item.comments}
            timestamp={item.timestamp}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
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
    backgroundColor: "#fff",
  },
  logo: {
    fontSize: 22,
    fontWeight: "700",
    fontStyle: "italic",
    color: "#262626",
    letterSpacing: -0.5,
  },
});
