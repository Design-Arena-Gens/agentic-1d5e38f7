import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import type { RootStackParamList } from "../../App";

export default function OnboardingScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <LinearGradient colors={["#020617", "#1e1b4b"]} style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.badge}>NetWeave Pro</Text>
        <Text style={styles.heading}>Expand your affiliate universe</Text>
        <Text style={styles.subtitle}>
          Manage downlines, launch product drops, and collect commissions in real time with iOS,
          Android, and web parity.
        </Text>
      </View>
      <TouchableOpacity
        accessibilityRole="button"
        onPress={() => navigation.navigate("Dashboard")}
        style={styles.cta}
      >
        <Text style={styles.ctaText}>Enter dashboard</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 48,
    justifyContent: "space-between"
  },
  content: {
    marginTop: 96
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(99,102,241,0.2)",
    color: "#c7d2fe",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 1
  },
  heading: {
    marginTop: 24,
    fontSize: 36,
    lineHeight: 44,
    fontWeight: "700",
    color: "#f8fafc"
  },
  subtitle: {
    marginTop: 16,
    fontSize: 16,
    lineHeight: 24,
    color: "#cbd5f5"
  },
  cta: {
    backgroundColor: "#6366f1",
    borderRadius: 18,
    paddingVertical: 18
  },
  ctaText: {
    textAlign: "center",
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1.3
  }
});
