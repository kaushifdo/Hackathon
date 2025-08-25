import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function Wallet() {
  const navigation = useNavigation();

  // Dummy transactions data
  const transactions = [
    {
      id: "1",
      title: "Salary",
      subtitle: "Company XYZ",
      amount: "+Rs. 50,000.00",
      positive: true,
      icon: <Ionicons name="cash-outline" size={24} color="#0A5D55" />,
    },
    {
      id: "2",
      title: "Grocery",
      subtitle: "Supermarket",
      amount: "-Rs. 5,000.00",
      positive: false,
      icon: <Ionicons name="cart-outline" size={24} color="red" />,
    },
  ];

  const renderTransaction = ({ item }) => (
    <View style={styles.transactionRow}>
      <View style={styles.iconContainer}>{item.icon}</View>
      <View style={{ flex: 1 }}>
        <Text style={styles.transactionTitle}>{item.title}</Text>
        <Text style={styles.transactionSubtitle}>{item.subtitle}</Text>
      </View>
      <Text style={[styles.amount, { color: item.positive ? "#00B761" : "red" }]}>
        {item.amount}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="chevron-back" size={24} color="white" />
        <Text style={styles.headerText}>Wallet</Text>
        <TouchableOpacity onPress={() => navigation.navigate("ConnectWalletCards")}>
          <Ionicons name="card-outline" size={24} color="white" /> 
        </TouchableOpacity>
      </View>

      {/* Balance */}
      <View style={styles.balanceContainer}>
        <Text style={styles.balanceLabel}>Total Balance</Text>
        <Text style={styles.balance}>Rs. 130,000.00</Text>
      </View>

      {/* Action Buttons */}
<View style={styles.actions}>
  <TouchableOpacity
    style={styles.actionButton}
    onPress={() => navigation.navigate("AddExpenseScreen")}
  >
    <Ionicons name="add-circle-outline" size={28} color="#0A5D55" />
    <Text>Add</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.actionButton}>
    <Ionicons name="qr-code-outline" size={28} color="#0A5D55" />
    <Text>Pay</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.actionButton}>
    <Ionicons name="send-outline" size={28} color="#0A5D55" />
    <Text>Send</Text>
  </TouchableOpacity>
</View>


      {/* Tabs */}
      <View style={styles.tabs}>
        <Text style={[styles.tab, styles.activeTab]}>Transactions</Text>
        <Text style={styles.tab}>Statistics</Text>
      </View>

      {/* Transaction List */}
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        renderItem={renderTransaction}
        style={{ marginTop: 10 }}
      />

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <Ionicons name="home-outline" size={24} color="#555" />
        <Ionicons name="pie-chart-outline" size={24} color="#555" />
        <Ionicons name="qr-code-outline" size={24} color="#555" />
        <Ionicons name="wallet-outline" size={24} color="#0A5D55" />
        <Ionicons name="person-outline" size={24} color="#555" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0A5D55",
    padding: 12,
    borderRadius: 8,
  },
  headerText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  balanceContainer: { marginTop: 20, alignItems: "center" },
  balanceLabel: { fontSize: 16, color: "#555" },
  balance: { fontSize: 28, fontWeight: "bold", color: "#0A5D55" },
  actions: { flexDirection: "row", justifyContent: "space-around", marginVertical: 20 },
  actionButton: { alignItems: "center" },
  tabs: { flexDirection: "row", justifyContent: "space-around", marginBottom: 10 },
  tab: { fontSize: 16, color: "#555" },
  activeTab: { fontWeight: "bold", color: "#0A5D55", borderBottomWidth: 2, borderColor: "#0A5D55" },
  transactionRow: { flexDirection: "row", alignItems: "center", paddingVertical: 10, borderBottomWidth: 1, borderColor: "#eee" },
  iconContainer: { marginRight: 10 },
  transactionTitle: { fontSize: 16, fontWeight: "bold" },
  transactionSubtitle: { fontSize: 14, color: "#888" },
  amount: { fontWeight: "bold" },
  bottomNav: { flexDirection: "row", justifyContent: "space-around", paddingVertical: 10, borderTopWidth: 1, borderColor: "#eee" },
});
