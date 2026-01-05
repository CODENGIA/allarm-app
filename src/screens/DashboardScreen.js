import React, { useEffect, useState } from "react";
import { View, Text, Switch, StyleSheet } from "react-native";
import { ref, onValue, update } from "firebase/database";
import { database } from "../firebaseConfig";

export default function DashboardScreen() {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const statusRef = ref(database, "system_status/armed");

    const unsubscribe = onValue(statusRef, (snapshot) => {
      const value = snapshot.val();
      setArmed(value);
    });

    return () => unsubscribe();
  }, []);

  const toggleSystem = (value) => {
    update(ref(database, "system_status"), {
      armed: value,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {armed ? "Bao dong dang bat" : "Bao dong dang tat"}
      </Text>

      <Switch value={armed} onValueChange={toggleSystem} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
  },
});
