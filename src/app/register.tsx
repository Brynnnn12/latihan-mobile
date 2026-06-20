import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function RegisterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [form, setForm] = useState({
    email: "",
    name: "",
    username: "",
    password: "",
  });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const update = (key: string, val: string) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  const handleRegister = () => {
    const { email, name, username, password } = form;
    if (!email.trim() || !name.trim() || !username.trim() || !password.trim()) {
      Alert.alert("Oops", "Semua field harus diisi");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace("/(tabs)");
    }, 1200);
  };

  const fields: {
    key: keyof typeof form;
    placeholder: string;
    secure?: boolean;
    autoCapitalize?: "none" | "words";
    keyboardType?: "email-address" | "default";
  }[] = [
    {
      key: "email",
      placeholder: "Email",
      keyboardType: "email-address",
      autoCapitalize: "none",
    },
    {
      key: "name",
      placeholder: "Nama lengkap",
      autoCapitalize: "words",
    },
    {
      key: "username",
      placeholder: "Username",
      autoCapitalize: "none",
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={[styles.inner, { paddingTop: insets.top + 32 }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* subtle gradient bar */}
          <LinearGradient
            colors={["#FCAF45", "#E1306C", "#833AB4", "#405DE6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.topBar}
          />

          {/* logo + tagline */}
          <View style={styles.logoArea}>
            <Text style={styles.logo}>Instagram</Text>
            <Text style={styles.tagline}>
              Daftar untuk melihat foto dan video dari teman.
            </Text>
          </View>

          {/* form */}
          <View style={styles.form}>
            {fields.map((f) => (
              <View
                key={f.key}
                style={[
                  styles.inputWrap,
                  focused === f.key && styles.inputFocused,
                ]}
              >
                <TextInput
                  style={styles.input}
                  placeholder={f.placeholder}
                  placeholderTextColor="#8e8e8e"
                  autoCapitalize={f.autoCapitalize ?? "none"}
                  keyboardType={f.keyboardType ?? "default"}
                  value={form[f.key]}
                  onChangeText={(v) => update(f.key, v)}
                  onFocus={() => setFocused(f.key)}
                  onBlur={() => setFocused(null)}
                />
              </View>
            ))}

            {/* password */}
            <View
              style={[
                styles.inputWrap,
                focused === "password" && styles.inputFocused,
              ]}
            >
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#8e8e8e"
                secureTextEntry={!showPw}
                value={form.password}
                onChangeText={(v) => update("password", v)}
                onFocus={() => setFocused("password")}
                onBlur={() => setFocused(null)}
              />
              <TouchableOpacity
                style={styles.eye}
                onPress={() => setShowPw(!showPw)}
              >
                <Ionicons
                  name={showPw ? "eye-off-outline" : "eye-outline"}
                  size={20}
                  color="#8e8e8e"
                />
              </TouchableOpacity>
            </View>

            {/* terms */}
            <Text style={styles.terms}>
              Dengan mendaftar, kamu menyetujui{" "}
              <Text style={styles.termsLink}>Syarat & Ketentuan</Text> dan{" "}
              <Text style={styles.termsLink}>Kebijakan Privasi</Text> kami.
            </Text>

            {/* submit */}
            <TouchableOpacity
              style={[styles.registerBtn, loading && styles.registerBtnDisabled]}
              activeOpacity={0.85}
              onPress={handleRegister}
              disabled={loading}
            >
              <LinearGradient
                colors={["#0095F6", "#1877F2"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[StyleSheet.absoluteFill, { borderRadius: 12 }]}
              />
              <Text style={styles.registerBtnText}>
                {loading ? "Memproses..." : "Daftar"}
              </Text>
            </TouchableOpacity>

            {/* divider */}
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>ATAU</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* facebook */}
            <TouchableOpacity style={styles.fbBtn} activeOpacity={0.7}>
              <Ionicons name="logo-facebook" size={22} color="#1877F2" />
              <Text style={styles.fbText}>Daftar dengan Facebook</Text>
            </TouchableOpacity>
          </View>

          {/* bottom link */}
          <View
            style={[
              styles.bottomWrap,
              { paddingBottom: Math.max(insets.bottom, 16) + 16 },
            ]}
          >
            <View style={styles.bottomBorder} />
            <View style={styles.bottomRow}>
              <Text style={styles.bottomQ}>Punya akun? </Text>
              <TouchableOpacity onPress={() => router.back()}>
                <Text style={styles.bottomLink}>Masuk</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  flex: {
    flex: 1,
  },
  inner: {
    flexGrow: 1,
    paddingHorizontal: 32,
  },
  topBar: {
    height: 3,
    borderRadius: 1.5,
    marginBottom: 28,
  },
  logoArea: {
    alignItems: "center",
    marginBottom: 28,
  },
  logo: {
    fontSize: 38,
    fontWeight: "700",
    fontStyle: "italic",
    color: "#262626",
    letterSpacing: -1.2,
    marginBottom: 6,
  },
  tagline: {
    fontSize: 14,
    color: "#8e8e8e",
    textAlign: "center",
    lineHeight: 20,
    maxWidth: 280,
  },
  form: {
    gap: 12,
  },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#dbdbdb",
    borderRadius: 12,
    backgroundColor: "#fafafa",
  },
  inputFocused: {
    borderColor: "#8e8e8e",
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 14,
    color: "#262626",
  },
  eye: {
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  terms: {
    fontSize: 12,
    color: "#8e8e8e",
    lineHeight: 17,
    textAlign: "center",
    marginTop: 2,
    paddingHorizontal: 4,
  },
  termsLink: {
    fontWeight: "600",
    color: "#00376b",
  },
  registerBtn: {
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    overflow: "hidden",
    backgroundColor: "#0095F6",
  },
  registerBtnDisabled: {
    opacity: 0.7,
  },
  registerBtnText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#fff",
    zIndex: 1,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginVertical: 4,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#dbdbdb",
  },
  dividerText: {
    fontSize: 12,
    color: "#8e8e8e",
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  fbBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 10,
  },
  fbText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1877F2",
  },
  bottomWrap: {
    marginTop: 32,
  },
  bottomBorder: {
    height: 1,
    backgroundColor: "#dbdbdb",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "center",
    paddingTop: 18,
  },
  bottomQ: {
    fontSize: 13,
    color: "#8e8e8e",
  },
  bottomLink: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0095F6",
  },
});
