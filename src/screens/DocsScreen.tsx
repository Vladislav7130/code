import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet } from "react-native";
import axios from "axios";
import { useAuthStore } from "../store/authStore";

type Doc = {
  id: number;
  title: string;
  liked: boolean;
};

export default function DocsScreen() {
  const [docs, setDocs] = useState<Doc[]>([]);
  const [loading, setLoading] = useState(true);
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    const fetchDocs = async () => {
      try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/posts?_limit=10", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const mapped = res.data.map((d: any) => ({ id: d.id, title: d.title, liked: false }));
        setDocs(mapped);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDocs();
  }, []);

  const toggleLike = (id: number) => {
    setDocs((prev) =>
      prev.map((doc) => (doc.id === id ? { ...doc, liked: !doc.liked } : doc))
    );
  };

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" />;

  return (
    <FlatList
      data={docs}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.item} onPress={() => toggleLike(item.id)}>
          <Text style={{ flex: 1 }}>{item.title}</Text>
          <Text>{item.liked ? "❤️" : "🤍"}</Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd"
  }
});
