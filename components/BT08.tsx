import React, { useState, useEffect } from "react";
import { View, TextInput, Text, StyleSheet } from "react-native";
import useDebounce from "./useDebounce";

const BT08 = () => {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    if (debouncedSearch) {
      console.log("Gọi API với từ khóa:", debouncedSearch);
    }
  }, [debouncedSearch]);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Tìm kiếm sản phẩm:</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập từ khóa..."
        value={search}
        onChangeText={setSearch}
      />
      <Text style={styles.result}>Debounced value: {debouncedSearch}</Text>
    </View>
  );
};

export default BT08;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  label: { fontSize: 16, marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 6,
    marginBottom: 20,
  },
  result: { fontSize: 14, color: "#555" },
});
