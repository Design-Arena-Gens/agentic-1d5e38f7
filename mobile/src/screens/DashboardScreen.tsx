import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { StyleSheet, Text, TouchableOpacity, View, ScrollView } from "react-native";
import type { RootStackParamList } from "../../App";

const metrics = [
  { title: "Total earnings", value: "$48,234", delta: "+15%" },
  { title: "Monthly volume", value: "$137,890", delta: "+23%" },
  { title: "Active downline", value: "248", delta: "+8%" }
];

export default function DashboardScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Performance overview</Text>
        <View style={styles.metricsGrid}>
          {metrics.map((metric) => (
            <View key={metric.title} style={styles.metricCard}>
              <Text style={styles.metricTitle}>{metric.title}</Text>
              <Text style={styles.metricValue}>{metric.value}</Text>
              <Text style={styles.metricDelta}>{metric.delta} vs last month</Text>
            </View>
          ))}
        </View>
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate("Team")}
          >
            <Text style={styles.actionText}>View network tree</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate("Products")}
          >
            <Text style={styles.actionText}>Manage catalog</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617"
  },
  scroll: {
    paddingHorizontal: 24,
    paddingTop: 72,
    paddingBottom: 48
  },
  heading: {
    fontSize: 28,
    fontWeight: "700",
    color: "#f8fafc"
  },
  metricsGrid: {
    marginTop: 24,
    gap: 16
  },
  metricCard: {
    backgroundColor: "rgba(15,23,42,0.85)",
    borderRadius: 20,
    padding: 20
  },
  metricTitle: {
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 1.2,
    color: "#94a3b8",
    marginBottom: 12
  },
  metricValue: {
    fontSize: 26,
    fontWeight: "700",
    color: "#f8fafc"
  },
  metricDelta: {
    fontSize: 12,
    color: "#34d399",
    marginTop: 12
  },
  actions: {
    marginTop: 32,
    gap: 12
  },
  actionButton: {
    backgroundColor: "#3730a3",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center"
  },
  actionText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15
  }
});
