import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { auth, db } from "./firebaseConfig"; // note the relative path and .js extension is optional
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { LineChart } from "react-native-chart-kit";
import { Dimensions } from "react-native";

export default function StatisticsScreen() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "expenses"), orderBy("date", "asc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      let arr = [];
      snapshot.forEach((doc) => arr.push({ id: doc.id, ...doc.data() }));
      setExpenses(arr);
    });
    return () => unsubscribe();
  }, []);

  const chartData = {
    labels: expenses.map(e => e.date.slice(5,10)),
    datasets: [{ data: expenses.map(e => e.amount) }]
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Statistics</Text>
      <LineChart
        data={chartData}
        width={Dimensions.get("window").width - 20}
        height={200}
        chartConfig={{ backgroundGradientFrom:"#fff", backgroundGradientTo:"#fff", decimalPlaces:0, color: () => "#0af" }}
        bezier
        style={{ borderRadius:16, marginVertical:10 }}
      />
      <Text style={styles.subtitle}>Top Spending</Text>
      <FlatList
        data={expenses.sort((a,b) => b.amount - a.amount).slice(0,3)}
        renderItem={({item}) => (
          <View style={styles.card}>
            <Text>{item.category} - Rs.{item.amount}</Text>
            <Text>{item.date}</Text>
          </View>
        )}
        keyExtractor={item => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:20 },
  title:{ fontSize:20, fontWeight:"bold" },
  subtitle:{ fontSize:16, marginTop:10 },
  card:{ padding:10, borderWidth:1, borderRadius:8, marginVertical:5 }
});
