import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"

import { firestore } from "./firebase/Config";
import { collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore";

type Item = {
  id: string;
  name: string;
};

export default function App() {

  const [text, setText] = useState("");
  const [items, setItems] = useState<Item[]>([]);

  const getItems = async () => {
    const querySnapshot = await getDocs(collection(firestore, "shoppinglist"));

    const list: Item[] = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      name: doc.data().name
    }));
    setItems(list);
  };

  const addItem = async () => {
    if (!text) return;
    await addDoc(collection(firestore, "shoppinglist"), {
      name: text
    });
    setText("");
    getItems();
  };

  const deleteItem = async (id: string) => {
    await deleteDoc(doc(firestore, "shoppinglist", id));
    getItems();
  };

  useEffect(() => {
    getItems();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Shopping List</Text>
      <TextInput
        placeholder="Add item"
        value={text}
        onChangeText={setText}
        style={styles.input}
      />
      <Button title="Add item" onPress={addItem} />
      <FlatList
        style={styles.list}
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <Text style={styles.itemText}>{item.name}</Text>
            <Button
              title="Delete"
              onPress={() => deleteItem(item.id)}
            />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    width: "80%",
    padding: 10,
    marginBottom: 10,
  },
  list: {
    width: "80%",
    marginTop: 20,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  itemText: {
    fontSize: 16,
  },
});
