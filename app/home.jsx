// app/home.jsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useContext } from "react";
import { StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import colors from "../constants/colors";
import { ThemeContext } from "./_layout"; // ✅ Import from _layout (since you created context there)

export default function Home() {
  const router = useRouter();
  const { darkMode, setDarkMode } = useContext(ThemeContext);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: darkMode ? "#121212" : colors.background },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text
          style={[
            styles.appName,
            { color: darkMode ? "#fff" : colors.primary },
          ]}
        >
          Trackify
        </Text>

        <View style={styles.iconContainer}>
          {/* Dark mode toggle */}
          <Switch
            value={darkMode}
            onValueChange={() => setDarkMode((prev) => !prev)}
          />

          {/* Notification icon */}
          <Ionicons
            name="notifications-outline"
            size={24}
            color={darkMode ? "#fff" : "#000"}
            style={styles.icon}
          />
        </View>
      </View>

      {/* Divider */}
      <View
        style={[
          styles.divider,
          { backgroundColor: darkMode ? "#fff" : "#000" },
        ]}
      />

      {/* Menu Buttons */}
      <View style={styles.menu}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/wallet")}
        >
          <Text style={styles.buttonText}>Wallet</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/BudgetGoalsScreen")}
        >
          <Text style={styles.buttonText}>Budget Goals</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/receipts")}
        >
          <Text style={styles.buttonText}>Receipts</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/expenses")}
        >
          <Text style={styles.buttonText}>Expenses</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/transactions")}
        >
          <Text style={styles.buttonText}>Online Transactions</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/challenges")}
        >
          <Text style={styles.buttonText}>Budget Challenges</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/shopping")}
        >
          <Text style={styles.buttonText}>Shopping</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  appName: {
    fontSize: 32,
    fontFamily: "DynaPuff-SCB", // ✅ your custom font
  },
  iconContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    marginLeft: 10,
  },
  divider: {
    height: 2,
    marginVertical: 10,
  },
  menu: {
    marginTop: 20,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  buttonText: {
    color: colors.textLight,
    fontSize: 16,
    fontWeight: "bold",
  },
});
