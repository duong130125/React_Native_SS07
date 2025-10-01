import React from "react";
import {
  Text,
  FlatList,
  View,
  StyleSheet,
  useWindowDimensions,
} from "react-native";

const DATA = [
  { id: "1", title: "Item 1" },
  { id: "2", title: "Item 2" },
  { id: "3", title: "Item 3" },
  { id: "4", title: "Item 4" },
  { id: "5", title: "Item 5" },
  { id: "6", title: "Item 6" },
  { id: "7", title: "Item 7" },
];

const BT07 = () => {
  const { width, height } = useWindowDimensions();
  const isPortrait = height >= width;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Chế độ hiển thị: {isPortrait ? "Dọc (Portrait)" : "Ngang (Landscape)"}
      </Text>

      <FlatList
        data={DATA}
        key={isPortrait ? "v" : "h"}
        numColumns={isPortrait ? 1 : 2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemText}>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default BT07;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  item: {
    flex: 1,
    margin: 8,
    padding: 20,
    borderRadius: 8,
    backgroundColor: "#f5f5f5",
    elevation: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  itemText: { fontSize: 16 },
});
