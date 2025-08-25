// app/AddGoalScreen.jsx
import { useRouter } from "expo-router";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import { auth, db } from "./firebaseConfig"; // Correct import

export default function AddGoalScreen() {
  const router = useRouter();
  const [goalName, setGoalName] = useState("");
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");

  const handleSave = async () => {
    if (!goalName || !amount || !reason) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      await addDoc(collection(db, "goals"), {
        uid: auth.currentUser?.uid,
        goalName,
        amount: parseFloat(amount),
        reason,
        createdAt: serverTimestamp(),
      });

      Alert.alert("Success", "Your goal has been saved successfully!");
      
      // Reset fields
      setGoalName("");
      setAmount("");
      setReason("");

      // Optional: navigate back
      // router.back();
    } catch (error) {
      console.error("Error adding goal:", error);
      Alert.alert("Error", "Failed to save goal. Try again.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Goal Name</Text>
      <TextInput
        style={styles.input}
        value={goalName}
        onChangeText={setGoalName}
        placeholder="Enter goal name"
      />

      <Text style={styles.label}>Amount</Text>
      <TextInput
        style={styles.input}
        value={amount}
        onChangeText={setAmount}
        placeholder="Enter amount"
        keyboardType="numeric"
      />

      <Text style={styles.label}>Reason</Text>
      <TextInput
        style={styles.input}
        value={reason}
        onChangeText={setReason}
        placeholder="Enter reason"
      />

      <Button title="Save Goal" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
});
