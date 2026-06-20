import { useRef, useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  Dimensions,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");

const SLIDES = [
  {
    id: "1",
    emoji: "📸",
    gradient: ["#FF512F", "#DD2475"] as [string, string],
    title: "Selamat Datang",
    subtitle: "Mulai petualangan visualmu bersama kami",
  },
  {
    id: "2",
    emoji: "🌍",
    gradient: ["#00B4DB", "#0083B0"] as [string, string],
    title: "Bagikan Momen",
    subtitle: "Abadikan dan bagikan cerita harianmu lewat foto & video",
  },
  {
    id: "3",
    emoji: "👥",
    gradient: ["#8E2DE2", "#4A00E0"] as [string, string],
    title: "Terhubung",
    subtitle: "Ikuti teman dan temukan inspirasi baru setiap hari",
  },
  {
    id: "4",
    emoji: "🚀",
    gradient: ["#F2994A", "#F2C94C"] as [string, string],
    title: "Jelajahi",
    subtitle: "Dunia menantimu — mulai jelajahi sekarang!",
  },
];

export default function IntroScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [page, setPage] = useState(0);
  const flatRef = useRef<FlatList>(null);

  const isLast = page === SLIDES.length - 1;

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: any) => {
      if (viewableItems[0]) setPage(viewableItems[0].index ?? 0);
    },
    []
  );

  const go = () => {
    if (isLast) {
      router.replace("/login");
    } else {
      flatRef.current?.scrollToIndex({ index: page + 1, animated: true });
    }
  };

  const skip = () => router.replace("/login");

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <FlatList
        ref={flatRef}
        data={SLIDES}
        keyExtractor={(s) => s.id}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
        renderItem={({ item }) => (
          <LinearGradient
            colors={item.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.slide}
          >
            <View style={styles.emojiWrap}>
              <Text style={styles.emoji}>{item.emoji}</Text>
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.subtitle}</Text>
          </LinearGradient>
        )}
      />

      {/* ---- bottom overlay ---- */}
      <View
        style={[
          styles.bottom,
          { paddingBottom: Math.max(insets.bottom, 16) + 20 },
        ]}
      >
        {/* dots */}
        <View style={styles.dotRow}>
          {SLIDES.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                i === page && {
                  width: 28,
                  backgroundColor: "#fff",
                },
              ]}
            />
          ))}
        </View>

        {/* main CTA */}
        <TouchableOpacity
          style={styles.btn}
          activeOpacity={0.85}
          onPress={go}
        >
          <Text style={styles.btnLabel}>
            {isLast ? "Mulai" : "Lanjut"}
          </Text>
          <Ionicons
            name={isLast ? "checkmark-circle" : "arrow-forward"}
            size={20}
            color={SLIDES[page].gradient[0]}
          />
        </TouchableOpacity>

        {/* skip */}
        {!isLast && (
          <TouchableOpacity onPress={skip} style={styles.skipTouch}>
            <Text style={styles.skipLabel}>Lewati</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  slide: {
    width,
    height,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    paddingBottom: 180,
  },
  emojiWrap: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
  },
  emoji: {
    fontSize: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 12,
    textAlign: "center",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: "rgba(255,255,255,0.8)",
    textAlign: "center",
    lineHeight: 24,
    maxWidth: 300,
  },

  /* bottom overlay */
  bottom: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    paddingHorizontal: 32,
    paddingTop: 24,
    gap: 18,
  },
  dotRow: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.4)",
  },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingVertical: 16,
    gap: 8,
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  btnLabel: {
    fontSize: 17,
    fontWeight: "700",
    color: "#262626",
  },
  skipTouch: {
    paddingVertical: 4,
  },
  skipLabel: {
    fontSize: 14,
    color: "rgba(255,255,255,0.7)",
    fontWeight: "500",
  },
});
