import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useNetInfo } from "@react-native-community/netinfo";
import { SafeAreaView } from "react-native-safe-area-context";

const NetworkStatus = () => {
  const netInfo = useNetInfo();

  return (
    <SafeAreaView style={styles.container}>
      {!netInfo.isConnected && (
        <View style={styles.offlineBar}>
          <Text style={styles.offlineText}>Không có kết nối mạng</Text>
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.title}>Trạng thái kết nối mạng</Text>
        <Text style={styles.text}>
          Có kết nối không?{" "}
          <Text style={styles.bold}>
            {netInfo.isConnected ? "Có" : "Không"}
          </Text>
        </Text>
        <Text style={styles.text}>
          Loại kết nối: <Text style={styles.bold}>{netInfo.type}</Text>
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default NetworkStatus;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  offlineBar: {
    backgroundColor: "red",
    padding: 10,
    alignItems: "center",
  },
  offlineText: {
    color: "#fff",
    fontWeight: "bold",
  },
  card: {
    margin: 20,
    padding: 20,
    borderRadius: 8,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    marginTop: 5,
  },
  bold: {
    fontWeight: "bold",
  },
});
