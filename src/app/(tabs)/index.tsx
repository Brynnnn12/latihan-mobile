import { FlatList, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import Stories from "@/components/stories";
import Post from "@/components/post";

const POSTS = [
  {
    id: "1",
    username: "alex",
    avatarEmoji: "😎",
    gradient: ["#FF6B6B", "#EE5A24"] as [string, string],
    caption: "Golden hour hits different tonight 🌇",
    likes: 1421,
    comments: [
      { username: "jessica", text: "This is stunning! 🔥" },
      { username: "marcus", text: "Where is this?" },
      { username: "sarah", text: "Dreamy ✨" },
    ],
    timestamp: "2 HOURS AGO",
    location: "Malibu Beach",
  },
  {
    id: "2",
    username: "jessica.cooks",
    avatarEmoji: "👩‍🍳",
    gradient: ["#4ECDC4", "#2C8F88"] as [string, string],
    caption: "Homemade ramen from scratch 🍜🥟",
    likes: 3829,
    comments: [
      { username: "sarah.art", text: "Recipe please! 🙏" },
      { username: "david", text: "Looks incredible 🤤" },
    ],
    timestamp: "4 HOURS AGO",
  },
  {
    id: "3",
    username: "marcus.music",
    avatarEmoji: "🎸",
    gradient: ["#A66CFF", "#6C3CB0"] as [string, string],
    caption: "New pedal day! The tone is unreal 🎶",
    likes: 2104,
    comments: [
      { username: "chris", text: "Let me try it!" },
      { username: "emma", text: "Sound demo please ⚡" },
    ],
    timestamp: "6 HOURS AGO",
  },
  {
    id: "4",
    username: "sarah.art",
    avatarEmoji: "🎨",
    gradient: ["#FFD166", "#F08A5D"] as [string, string],
    caption: "Current WIP — oil on canvas, 48x36\"",
    likes: 5671,
    comments: [
      { username: "emma", text: "The colors are everything 🎭" },
      { username: "jessica.cooks", text: "So talented 🔥" },
      { username: "alex", text: "Museum quality!" },
    ],
    timestamp: "8 HOURS AGO",
  },
  {
    id: "5",
    username: "chris.runs",
    avatarEmoji: "🏃",
    gradient: ["#2EC4B6", "#1A936F"] as [string, string],
    caption: "Half marathon PR — 1:38! Who's next? 🏆",
    likes: 4320,
    comments: [
      { username: "david", text: "Let's gooo! 💪" },
      { username: "luna", text: "Pace goals 🔥" },
    ],
    timestamp: "10 HOURS AGO",
  },
  {
    id: "6",
    username: "luna.captures",
    avatarEmoji: "🌙",
    gradient: ["#2C3E50", "#000000"] as [string, string],
    caption: "Night city vibes 🌃📸",
    likes: 8912,
    comments: [
      { username: "max", text: "What camera?" },
      { username: "emma", text: "Moody. Love it." },
    ],
    timestamp: "12 HOURS AGO",
  },
];

export default function FeedScreen() {
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.logo}>Instagram</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity>
            <Ionicons name="heart-outline" size={24} color="#262626" />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="chatbubble-ellipses-outline" size={22} color="#262626" />
          </TouchableOpacity>
        </View>
      </View>
      <FlatList
        data={POSTS}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<Stories />}
        renderItem={({ item }) => (
          <Post
            username={item.username}
            avatarEmoji={item.avatarEmoji}
            gradient={item.gradient}
            caption={item.caption}
            likes={item.likes}
            comments={item.comments}
            timestamp={item.timestamp}
            location={item.location}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: "#dbdbdb",
    backgroundColor: "#fff",
  },
  logo: {
    fontSize: 26,
    fontWeight: "700",
    fontStyle: "italic",
    color: "#262626",
    letterSpacing: -0.8,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },
});
