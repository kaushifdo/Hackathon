import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Button, Image } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { db, storage, auth } from "./firebaseConfig"; // same folder
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

const pickImage = async () => {
  let result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.All,
    allowsEditing: true,
    aspect: [4, 3],
    quality: 1,
  });

  if (!result.canceled) {
    console.log(result.assets[0].uri);
    // setImage(result.assets[0].uri); // if you're using state
  }
};

export default function AddExpenseScreen() {
  const [type, setType] = useState("Expense");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [category, setCategory] = useState("Bill & Utility");
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [image, setImage] = useState(null);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({ allowsEditing: true });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const saveExpense = async () => {
    try {
      let imageUrl = null;
      if (image) {
        const storageRef = ref(storage, `receipts/${Date.now()}.jpg`);
        const img = await fetch(image);
        const bytes = await img.blob();
        await uploadBytes(storageRef, bytes);
        imageUrl = await getDownloadURL(storageRef);
      }

      await addDoc(collection(db, "expenses"), {
        type,
        date,
        category,
        desc,
        amount: parseFloat(amount),
        imageUrl,
        createdAt: serverTimestamp(),
      });

      alert("Saved successfully!");
      setAmount("");
      setDesc("");
      setImage(null);
    } catch (e) {
      console.error(e);
      alert("Error saving expense!");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.toggleRow}>
        <TouchableOpacity onPress={() => setType("Expense")} style={[styles.toggleBtn, type==="Expense" && styles.active]}>
          <Text>Expense</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setType("Income")} style={[styles.toggleBtn, type==="Income" && styles.active]}>
          <Text>Income</Text>
        </TouchableOpacity>
      </View>

      <TextInput placeholder="Date (YYYY-MM-DD)" value={date} onChangeText={setDate} style={styles.input} />
      <TextInput placeholder="Category" value={category} onChangeText={setCategory} style={styles.input} />
      <TextInput placeholder="Description" value={desc} onChangeText={setDesc} style={styles.input} />
      <TextInput placeholder="Total" keyboardType="numeric" value={amount} onChangeText={setAmount} style={styles.input} />

      <TouchableOpacity onPress={pickImage} style={styles.imageBox}>
        {image ? <Image source={{ uri: image }} style={{ width: 80, height: 80 }} /> : <Text>+ Add Receipt</Text>}
      </TouchableOpacity>

      <View style={styles.row}>
        <Button title="Cancel" onPress={() => { setAmount(""); setDesc(""); setImage(null); }} />
        <Button title="Save" onPress={saveExpense} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20 },
  toggleRow: { flexDirection:"row", marginBottom:10 },
  toggleBtn: { flex:1, padding:10, alignItems:"center", borderWidth:1, margin:2, borderRadius:8 },
  active: { backgroundColor:"#aaf" },
  input: { borderWidth:1, padding:10, marginVertical:5, borderRadius:8 },
  imageBox: { marginVertical:10, padding:20, borderWidth:1, borderRadius:8, alignItems:"center" },
  row: { flexDirection:"row", justifyContent:"space-around", marginTop:20 }
});
