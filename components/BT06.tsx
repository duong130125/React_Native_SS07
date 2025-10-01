import React, { createContext, useContext, useState } from "react";
import { Text, View, StyleSheet, Switch } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ThemeContext = createContext<any>(null);

export default function BT06() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <Home />
    </ThemeContext.Provider>
  );
}

const Home = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <SafeAreaView
      style={[
        styles.container,
        theme === "light" ? styles.lightBg : styles.darkBg,
      ]}
    >
      <Text
        style={[
          styles.title,
          theme === "light" ? styles.lightText : styles.darkText,
        ]}
      >
        Trang chủ
      </Text>

      <View
        style={[
          styles.box,
          theme === "light" ? styles.lightBox : styles.darkBox,
        ]}
      >
        <View style={styles.row}>
          <Text
            style={[
              styles.heading,
              theme === "light" ? styles.lightText : styles.darkText,
            ]}
          >
            Theme Switcher
          </Text>
          <Switch value={theme === "dark"} onValueChange={toggleTheme} />
        </View>

        <Child />
      </View>
    </SafeAreaView>
  );
};

const Child = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <View
      style={[
        styles.childBox,
        theme === "light" ? styles.lightBox : styles.darkBox,
      ]}
    >
      <Text style={theme === "light" ? styles.lightText : styles.darkText}>
        Tôi là Component Con
      </Text>
      <GrandChild />
    </View>
  );
};

const GrandChild = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <View
      style={[
        styles.childBox,
        theme === "light" ? styles.lightBox : styles.darkBox,
      ]}
    >
      <Text style={theme === "light" ? styles.lightText : styles.darkText}>
        Tôi là Component Cháu
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  lightBg: { backgroundColor: "#fff" },
  darkBg: { backgroundColor: "#000" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  lightText: { color: "#000" },
  darkText: { color: "#fff" },
  box: { borderRadius: 8, padding: 16 },
  lightBox: { backgroundColor: "#f0f0f0" },
  darkBox: { backgroundColor: "#333" },
  heading: { fontSize: 18, fontWeight: "bold" },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  childBox: { padding: 10, borderRadius: 6, marginTop: 10 },
});
