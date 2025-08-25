// app/_layout.jsx
import * as React from "react";
import { useState, createContext, useContext } from "react";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { ActivityIndicator, View, Button } from "react-native";

// Create Theme Context
type ThemeContextType = {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
};

export const ThemeContext = createContext<ThemeContextType>({
  darkMode: false,
  setDarkMode: () => {},
});

export default function RootLayout() {
  const [darkMode, setDarkMode] = useState(false);

  // Load fonts
  const [fontsLoaded] = useFonts({
    "Sinhala-1": require("./../assets/fonts/NotoSerifSinhala-Light.ttf"),
    "Sinhala-2": require("./../assets/fonts/NotoSerifSinhala-Medium.ttf"),
    "Sinhala-regular": require("./../assets/fonts/NotoSerifSinhala-Regular.ttf"),
    "Sinhala-3": require("./../assets/fonts/NotoSerifSinhala-Bold.ttf"),
    "Sinhala-slim-1": require("./../assets/fonts/NotoSerifSinhala_Condensed-Light.ttf"),
    "Sinhala-slim-2": require("./../assets/fonts/NotoSerifSinhala_Condensed-Medium.ttf"),
    "Sinhala-slim-3": require("./../assets/fonts/NotoSerifSinhala_Condensed-Bold.ttf"),
    "Tamil-slim-1": require("./../assets/fonts/NotoSansTamil_Condensed-Light.ttf"),
    "Tamil-slim-2": require("./../assets/fonts/NotoSansTamil_Condensed-Regular.ttf"),
    "Tamil-slim-3": require("./../assets/fonts/NotoSansTamil_Condensed-Bold.ttf"),
    "Tamil-1": require("./../assets/fonts/NotoSansTamil-Light.ttf"),
    "Tamil-2": require("./../assets/fonts/NotoSansTamil-Medium.ttf"),
    "Tamil-3": require("./../assets/fonts/NotoSansTamil-SemiBold.ttf"),
    "Caveat-M": require("./../assets/fonts/Caveat-Medium.ttf"),
    "Caveat-SB": require("./../assets/fonts/Caveat-SemiBold.ttf"),
    "Caveat-B": require("./../assets/fonts/Caveat-Bold.ttf"),
    "DynaPuff-M": require("./../assets/fonts/DynaPuff-Medium.ttf"),
    "DynaPuff-SCR": require("./../assets/fonts/DynaPuff_SemiCondensed-Regular.ttf"),
    "DynaPuff-SCB": require("./../assets/fonts/DynaPuff_SemiCondensed-Bold.ttf"),
    "DynaPuff-R": require("./../assets/fonts/DynaPuff_Condensed-Regular.ttf"),
    "DynaPuff-RM": require("./../assets/fonts/DynaPuff_Condensed-Medium.ttf"),
    "Edu-R": require("./../assets/fonts/EduAUVICWANTHand-Regular.ttf"),
    "Edu-M": require("./../assets/fonts/EduAUVICWANTHand-Medium.ttf"),
    "Edu-SB": require("./../assets/fonts/EduAUVICWANTHand-SemiBold.ttf"),
    "Edu-B": require("./../assets/fonts/EduAUVICWANTHand-Bold.ttf"),
    "SpaceMono-R": require("./../assets/fonts/SpaceMono-Regular.ttf"),
    "Roboto-L": require("./../assets/fonts/Roboto-Light.ttf"),
    "Roboto-M": require("./../assets/fonts/Roboto_SemiCondensed-Medium.ttf"),
    "Roboto-B": require("./../assets/fonts/Roboto-Bold.ttf"),
    "Roboto-EB": require("./../assets/fonts/Roboto-ExtraBold.ttf"),
    "Lato-I": require("./../assets/fonts/Lato-Italic.ttf"),
    "Lato-L": require("./../assets/fonts/Lato-LightItalic.ttf"),
    "Lato-BI": require("./../assets/fonts/Lato-BlackItalic.ttf"),
  });

  // Show loader until fonts are ready
  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
      <Stack />
    </ThemeContext.Provider>
  );
}

// ✅ Toggle Button Component
export function ThemeToggleButton() {
  const { darkMode, setDarkMode } = useContext(ThemeContext);

  return (
    <Button
      title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      onPress={() => setDarkMode((prev) => !prev)}
    />
  );
}

