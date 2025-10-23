import { StyleSheet, Text, View } from "react-native";

const teamMembers = [
  { name: "Alex Johnson", level: 1, status: "Active" },
  { name: "Taylor Smith", level: 1, status: "Active" },
  { name: "Jordan Lee", level: 2, status: "Dormant" }
];

export default function TeamScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Team network</Text>
      <Text style={styles.subtitle}>Track leadership levels and enrollment health.</Text>
      <View style={styles.list}>
        {teamMembers.map((member) => (
          <View key={member.name} style={styles.card}>
            <View>
              <Text style={styles.name}>{member.name}</Text>
              <Text style={styles.level}>Level {member.level}</Text>
            </View>
            <Text style={[styles.status, member.status === "Active" ? styles.active : styles.dormant]}>
              {member.status}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    paddingHorizontal: 24,
    paddingTop: 64
  },
  heading: {
    fontSize: 28,
    fontWeight: "700",
    color: "#f8fafc"
  },
  subtitle: {
    fontSize: 14,
    color: "#94a3b8",
    marginTop: 8
  },
  list: {
    marginTop: 24,
    gap: 16
  },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(15,23,42,0.85)",
    padding: 18,
    borderRadius: 18
  },
  name: {
    color: "#f8fafc",
    fontSize: 16,
    fontWeight: "600"
  },
  level: {
    color: "#94a3b8",
    fontSize: 12,
    marginTop: 4
  },
  status: {
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1.1
  },
  active: {
    color: "#34d399"
  },
  dormant: {
    color: "#f97316"
  }
});
