import React from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native"; // navigation hook

export default function ConnectWalletCards() {
  const navigation = useNavigation(); // get navigation

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons
          name="chevron-back"
          size={24}
          color="white"
          onPress={() => navigation.goBack()} // go back
        />
        <Text style={styles.headerText}>Connect Wallet</Text>
        <Ionicons name="card-outline" size={24} color="white" />
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <Text style={[styles.tab, styles.activeTab]}>Cards</Text>
        <TouchableOpacity onPress={() => navigation.navigate("ConnectWalletAccounts")}>
          <Text style={styles.tab}>Accounts</Text>
        </TouchableOpacity>
      </View>

      {/* Card UI */}
      <View style={styles.cardBox}>
        <Text style={styles.cardText}>Debit Card</Text>
        <Text style={styles.cardNumber}>6219   8640   2081   0923</Text>
        <Text style={styles.cardName}>JOANNE_FDO</Text>
        <Text style={styles.cardDate}>22/21</Text>
      </View>

      {/* Input Form */}
      <Text style={styles.label}>Add your debit card</Text>
      <TextInput placeholder="Name on Card" style={styles.input} />
      <TextInput placeholder="Debit Card Number" style={styles.input} />
      <TextInput placeholder="CVC" style={styles.input} />
      <TextInput placeholder="Expiration MM/YY" style={styles.input} />
      <TextInput placeholder="ZIP" style={styles.input} />

      <TouchableOpacity style={styles.nextBtn}>
        <Text style={styles.nextText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0A5D55",
    padding: 15,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerText: { color: "white", fontSize: 18, fontWeight: "600" },
  tabs: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 15,
    marginHorizontal: 40,
    backgroundColor: "#e6f0ef",
    borderRadius: 20,
  },
  tab: { padding: 10, fontSize: 14, color: "#555" },
  activeTab: { backgroundColor: "#cce7e5", borderRadius: 20, paddingHorizontal: 15 },
  cardBox: {
    backgroundColor: "#0A5D55",
    margin: 20,
    borderRadius: 15,
    padding: 20,
  },
  cardText: { color: "white", fontSize: 16 },
  cardNumber: { color: "white", fontSize: 18, marginVertical: 10 },
  cardName: { color: "white", fontSize: 14 },
  cardDate: { color: "white", fontSize: 14, textAlign: "right" },
  label: { marginLeft: 20, marginTop: 10, fontSize: 14, fontWeight: "500" },
  input: {
    marginHorizontal: 20,
    marginVertical: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    backgroundColor: "#fff",
  },
  nextBtn: {
    backgroundColor: "#0A5D55",
    margin: 20,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  nextText: { color: "white", fontSize: 16, fontWeight: "600" },
});
