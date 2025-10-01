import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";

const DigitalClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đồng hồ số</Text>
      <View style={styles.clockContainer}>
        <Text style={styles.clockText}>{formatTime(time)}</Text>
      </View>
    </View>
  );
};

export default DigitalClock;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 40,
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
  clockContainer: {
    backgroundColor: "#000",
    width: "90%",
    height: 250,
    justifyContent: "center",
    alignItems: "center",
  },
  clockText: {
    fontSize: 50,
    color: "#fff",
    fontWeight: "bold",
  },
});
