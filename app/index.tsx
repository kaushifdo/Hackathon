// index.tsx
import React from "react";
import { SafeAreaView, StyleSheet, View } from "react-native";
import GStart from "./../Components/Start";

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        <GStart />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9", // Light background
  },
  innerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
});
