import { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

interface Comment {
  username: string;
  text: string;
}

interface PostProps {
  username: string;
  avatarEmoji: string;
  gradient: [string, string, ...string[]];
  caption: string;
  likes: number;
  comments: Comment[];
  timestamp: string;
  location?: string;
}

export default function Post({
  username,
  avatarEmoji,
  gradient,
  caption,
  likes,
  comments,
  timestamp,
  location,
}: PostProps) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);
  const [showHeart, setShowHeart] = useState(false);

  const handleDoubleTap = () => {
    if (!liked) {
      setLiked(true);
      setLikeCount((p) => p + 1);
    }
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 600);
  };

  const toggleLike = () => {
    if (liked) {
      setLiked(false);
      setLikeCount((p) => p - 1);
    } else {
      setLiked(true);
      setLikeCount((p) => p + 1);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <LinearGradient
            colors={["#FCAF45", "#E1306C", "#833AB4", "#405DE6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.headerRing}
          >
            <View style={styles.headerAvatar}>
              <Text style={styles.headerEmoji}>{avatarEmoji}</Text>
            </View>
          </LinearGradient>
          <View>
            <Text style={styles.username}>{username}</Text>
            {location && <Text style={styles.location}>{location}</Text>}
          </View>
        </View>
        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={20} color="#262626" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity activeOpacity={1} onPress={handleDoubleTap}>
        <LinearGradient colors={gradient} style={styles.image}>
          {showHeart && (
            <Text style={styles.bigHeart}>❤️</Text>
          )}
        </LinearGradient>
      </TouchableOpacity>

      <View style={styles.actions}>
        <View style={styles.leftActions}>
          <TouchableOpacity onPress={toggleLike}>
            <Ionicons
              name={liked ? "heart" : "heart-outline"}
              size={24}
              color={liked ? "#ED4956" : "#262626"}
            />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons
              name="chatbubble-outline"
              size={22}
              color="#262626"
            />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="paper-plane-outline" size={22} color="#262626" />
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={() => setSaved(!saved)}>
          <Ionicons
            name={saved ? "bookmark" : "bookmark-outline"}
            size={24}
            color="#262626"
          />
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.likes}>{likeCount.toLocaleString()} likes</Text>

        <View style={styles.captionRow}>
          <Text style={styles.captionUser}>{username}</Text>
          <Text style={styles.captionText}> {caption}</Text>
        </View>

        {comments.length > 0 && (
          <Text style={styles.viewComments}>
            View all {comments.length} comments
          </Text>
        )}

        {comments.slice(0, 2).map((comment, i) => (
          <View key={i} style={styles.commentRow}>
            <Text style={styles.commentUser}>{comment.username}</Text>
            <Text style={styles.commentText}> {comment.text}</Text>
          </View>
        ))}

        <Text style={styles.timestamp}>{timestamp}</Text>
      </View>
    </View>
  );
}

const AVATAR_RING = 34;
const AVATAR_INNER = 28;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerRing: {
    width: AVATAR_RING,
    height: AVATAR_RING,
    borderRadius: AVATAR_RING / 2,
    alignItems: "center",
    justifyContent: "center",
  },
  headerAvatar: {
    width: AVATAR_INNER,
    height: AVATAR_INNER,
    borderRadius: AVATAR_INNER / 2,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  headerEmoji: {
    fontSize: 14,
  },
  username: {
    fontSize: 13,
    fontWeight: "600",
    color: "#262626",
  },
  location: {
    fontSize: 11,
    color: "#8e8e8e",
  },
  image: {
    width: "100%",
    aspectRatio: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  bigHeart: {
    fontSize: 80,
    opacity: 0.85,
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
    alignItems: "center",
  },
  footer: {
    paddingHorizontal: 12,
    paddingTop: 6,
    paddingBottom: 14,
  },
  likes: {
    fontSize: 13,
    fontWeight: "700",
    color: "#262626",
    marginBottom: 4,
  },
  captionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  captionUser: {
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
  commentUser: {
    fontSize: 13,
    fontWeight: "600",
    color: "#262626",
  },
  commentText: {
    fontSize: 13,
    color: "#262626",
  },
  timestamp: {
    fontSize: 10,
    color: "#8e8e8e",
    marginTop: 6,
    letterSpacing: 0.2,
  },
});
