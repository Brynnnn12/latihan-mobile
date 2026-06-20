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
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<"email" | "pw" | null>(null);

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Oops", "Email dan password harus diisi");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace("/(tabs)");
    }, 1200);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={[styles.inner, { paddingTop: insets.top + 40 }]}>
          {/* subtle gradient bar at top */}
          <LinearGradient
            colors={["#FCAF45", "#E1306C", "#833AB4", "#405DE6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.topBar}
          />

          {/* logo */}
          <View style={styles.logoArea}>
            <Text style={styles.logo}>Instagram</Text>
          </View>

          {/* form */}
          <View style={styles.form}>
            <View
              style={[
                styles.inputWrap,
                focusedField === "email" && styles.inputFocused,
              ]}
            >
              <TextInput
                style={styles.input}
                placeholder="Email atau nomor telepon"
                placeholderTextColor="#8e8e8e"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
              />
            </View>

            <View
              style={[
                styles.inputWrap,
                focusedField === "pw" && styles.inputFocused,
              ]}
            >
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#8e8e8e"
                secureTextEntry={!showPw}
                value={password}
                onChangeText={setPassword}
                onFocus={() => setFocusedField("pw")}
                onBlur={() => setFocusedField(null)}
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

            <TouchableOpacity
              style={[styles.loginBtn, loading && styles.loginBtnDisabled]}
              activeOpacity={0.85}
              onPress={handleLogin}
              disabled={loading}
            >
              <LinearGradient
                colors={["#0095F6", "#1877F2"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[StyleSheet.absoluteFill, { borderRadius: 12 }]}
              />
              <Text style={styles.loginBtnText}>
                {loading ? "Memproses..." : "Masuk"}
              </Text>
            </TouchableOpacity>

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>ATAU</Text>
              <View style={styles.dividerLine} />
            </View>

            <TouchableOpacity style={styles.fbBtn} activeOpacity={0.7}>
              <Ionicons name="logo-facebook" size={22} color="#1877F2" />
              <Text style={styles.fbText}>Masuk dengan Facebook</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.forgotBtn}>
              <Text style={styles.forgotText}>Lupa password?</Text>
            </TouchableOpacity>
          </View>

          {/* bottom link */}
          <View style={[styles.bottomWrap, { paddingBottom: insets.bottom + 16 }]}>
            <View style={styles.bottomBorder} />
            <View style={styles.bottomRow}>
              <Text style={styles.bottomQ}>Tidak punya akun? </Text>
              <TouchableOpacity onPress={() => router.push("/register")}>
                <Text style={styles.bottomLink}>Daftar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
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
    flex: 1,
    paddingHorizontal: 32,
  },
  topBar: {
    height: 3,
    borderRadius: 1.5,
    marginBottom: 32,
  },
  logoArea: {
    alignItems: "center",
    marginBottom: 36,
  },
  logo: {
    fontSize: 38,
    fontWeight: "700",
    fontStyle: "italic",
    color: "#262626",
    letterSpacing: -1.2,
  },
  form: {
    gap: 14,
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
  loginBtn: {
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 4,
    overflow: "hidden",
    backgroundColor: "#0095F6",
  },
  loginBtnDisabled: {
    opacity: 0.7,
  },
  loginBtnText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#fff",
    zIndex: 1,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginVertical: 6,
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
    paddingVertical: 12,
  },
  fbText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1877F2",
  },
  forgotBtn: {
    alignItems: "center",
    paddingVertical: 4,
  },
  forgotText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#00376b",
  },
  bottomWrap: {
    marginTop: "auto",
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
