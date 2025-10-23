import { StyleSheet, Text, View } from "react-native";

const products = [
  { name: "AI Copywriting Masterclass", price: "$299", type: "Digital" },
  { name: "Wellness Starter Kit", price: "$189", type: "Physical" },
  { name: "Crypto Signals", price: "$59", type: "Subscription" }
];

export default function ProductsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Product catalog</Text>
      <Text style={styles.subtitle}>Boost conversions with curated offers.</Text>
      <View style={styles.list}>
        {products.map((product) => (
          <View key={product.name} style={styles.card}>
            <Text style={styles.name}>{product.name}</Text>
            <View style={styles.row}>
              <Text style={styles.price}>{product.price}</Text>
              <Text style={styles.type}>{product.type}</Text>
            </View>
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
    backgroundColor: "rgba(15,23,42,0.9)",
    padding: 20,
    borderRadius: 18
  },
  name: {
    color: "#f8fafc",
    fontSize: 16,
    fontWeight: "600"
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12
  },
  price: {
    color: "#c4b5fd",
    fontWeight: "700"
  },
  type: {
    color: "#94a3b8",
    fontWeight: "600",
    textTransform: "uppercase"
  }
});
