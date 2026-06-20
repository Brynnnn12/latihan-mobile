import { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface PostProps {
  username: string;
  avatarColor: string;
  imageColor: string;
  imageEmoji: string;
  caption: string;
  likes: number;
  comments: { username: string; text: string }[];
  timestamp: string;
}

export default function Post({
  username,
  avatarColor,
  imageColor,
  imageEmoji,
  caption,
  likes,
  comments,
  timestamp,
}: PostProps) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={[styles.avatar, { backgroundColor: avatarColor }]} />
        <Text style={styles.username}>{username}</Text>
        <Text style={styles.moreIcon}>•••</Text>
      </View>

      <View style={[styles.image, { backgroundColor: imageColor }]}>
        <Text style={styles.imageEmoji}>{imageEmoji}</Text>
      </View>

      <View style={styles.actions}>
        <View style={styles.leftActions}>
          <TouchableOpacity onPress={() => setLiked(!liked)}>
            <Text style={styles.actionIcon}>{liked ? "❤️" : "🤍"}</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.actionIcon}>💬</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.actionIcon}>↗️</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={() => setSaved(!saved)}>
          <Text style={styles.actionIcon}>{saved ? "🔖" : "🔖"}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.likes}>{liked ? likes + 1 : likes} likes</Text>

        <View style={styles.captionRow}>
          <Text style={styles.usernameInline}>{username}</Text>
          <Text style={styles.captionText}> {caption}</Text>
        </View>

        {comments.length > 0 && (
          <Text style={styles.viewComments}>
            View all {comments.length} comments
          </Text>
        )}

        {comments.slice(0, 2).map((comment, i) => (
          <View key={i} style={styles.commentRow}>
            <Text style={styles.usernameInline}>{comment.username}</Text>
            <Text style={styles.captionText}> {comment.text}</Text>
          </View>
        ))}

        <Text style={styles.timestamp}>{timestamp}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    marginBottom: 0,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  username: {
    flex: 1,
    fontSize: 13,
    fontWeight: "600",
    color: "#262626",
  },
  moreIcon: {
    fontSize: 14,
    color: "#262626",
    letterSpacing: 1,
  },
  image: {
    width: "100%",
    aspectRatio: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  imageEmoji: {
    fontSize: 64,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingTop: 10,
  },
  leftActions: {
    flexDirection: "row",
    gap: 14,
  },
  actionIcon: {
    fontSize: 22,
  },
  footer: {
    paddingHorizontal: 12,
    paddingTop: 6,
    paddingBottom: 14,
  },
  likes: {
    fontSize: 13,
    fontWeight: "600",
    color: "#262626",
    marginBottom: 4,
  },
  captionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  usernameInline: {
    fontSize: 13,
    fontWeight: "600",
    color: "#262626",
  },
  captionText: {
    fontSize: 13,
    color: "#262626",
    flexShrink: 1,
  },
  viewComments: {
    fontSize: 13,
    color: "#8e8e8e",
    marginTop: 4,
  },
  commentRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 2,
  },
  timestamp: {
    fontSize: 10,
    color: "#8e8e8e",
    marginTop: 6,
    letterSpacing: 0.2,
  },
});
