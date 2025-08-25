import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native"; // <-- hook

// Sample data for accounts
const accounts = [
  { id: "1", name: "Savings Account", number: "****1234", balance: "Rs. 50,000", icon: <FontAwesome name="bank" size={24} color="#0A5D55" /> },
  { id: "2", name: "Checking Account", number: "****5678", balance: "Rs. 80,000", icon: <FontAwesome name="bank" size={24} color="#0A5D55" /> },
];

export default function ConnectWalletAccounts() {
  const navigation = useNavigation(); // <-- get navigation

  const renderAccount = ({ item }) => (
    <View style={styles.accountRow}>
      <View style={styles.iconContainer}>{item.icon}</View>
      <View style={{ flex: 1 }}>
        <Text style={styles.accountName}>{item.name}</Text>
        <Text style={styles.accountNumber}>{item.number}</Text>
      </View>
      <Text style={styles.accountBalance}>{item.balance}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Connect Wallet</Text>
        <TouchableOpacity onPress={() => navigation.navigate("ConnectWalletCards")}>
          <Ionicons name="card-outline" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity onPress={() => navigation.navigate("ConnectWalletCards")}>
          <Text style={styles.tab}>Cards</Text>
        </TouchableOpacity>
        <Text style={[styles.tab, styles.activeTab]}>Accounts</Text>
      </View>

      {/* Accounts List */}
      <FlatList
        data={accounts}
        keyExtractor={(item) => item.id}
        renderItem={renderAccount}
        style={{ marginTop: 10 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "#0A5D55", padding: 15 },
  headerText: { color: "white", fontSize: 18, fontWeight: "bold" },
  tabs: { flexDirection: "row", marginTop: 20, justifyContent: "space-around" },
  tab: { fontSize: 16, color: "#555" },
  activeTab: { color: "#0A5D55", fontWeight: "bold" },
  accountRow: { flexDirection: "row", alignItems: "center", padding: 15, borderBottomWidth: 1, borderColor: "#eee" },
  iconContainer: { marginRight: 10 },
  accountName: { fontSize: 16, fontWeight: "bold" },
  accountNumber: { fontSize: 14, color: "#888" },
  accountBalance: { fontSize: 16, fontWeight: "bold", color: "#0A5D55" },
});
