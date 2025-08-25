import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function BudgetGoalsScreen() {
  const router = useRouter(); // ✅ useRouter hook

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Budget Goals</Text>

      <View style={styles.card}>
        <Text>No Goals Set Yet</Text>
      </View>

      {/* Plus Button → Navigate to AddGoalScreen */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push("/AddGoalScreen")} // ✅ use router.push
      >
        <Ionicons name="add-circle" size={36} color="#3cb371" />
      </TouchableOpacity>

      <Text style={styles.achievedTitle}>Achieved</Text>
      <View style={styles.card}>
        <Text>This section is empty.</Text>
      </View>

      {/* Optional: Navigate to ConnectWallet */}
      <TouchableOpacity
        onPress={() => router.push("/wallet")}
        style={{ marginTop: 20 }}
      >
        <Text style={{ color: "#064d42", fontWeight: "600" }}>
          Go to Wallet
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eaf7f3",
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 20,
    color: "#064d42",
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    elevation: 2,
    marginBottom: 15,
  },
  addButton: {
    position: "absolute",
    right: 20,
    top: 120,
  },
  achievedTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 20,
    marginBottom: 10,
    color: "#064d42",
  },
});
