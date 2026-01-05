import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Image, StyleSheet } from "react-native";
import { ref, onValue } from "firebase/database";
import { database } from "../firebaseConfig";

export default function HistoryScreen() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const logsRef = ref(database, "logs");

    const unsubscribe = onValue(logsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        list.reverse();
        setLogs(list);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <FlatList
      data={logs}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text>
            Thoi gian:{" "}
            {new Date(item.timestamp * 1000).toLocaleString()}
          </Text>
          <Text>Thiet bi: {item.device_id}</Text>

          <Image source={{ uri: item.image_url }} style={styles.image} />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 10,
    padding: 10,
    backgroundColor: "#ffffff",
  },
  image: {
    width: "100%",
    height: 200,
    marginTop: 10,
  },
});
