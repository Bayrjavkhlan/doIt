import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { db } from "@/db/schema";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Flashcard {
  id: number;
  question: string;
  answer: string;
  priority: number;
  folder_id: number;
}

export default function TabTwoScreen() {
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      if (!db) return;

      try {
        const result = await db.execAsync("SELECT * FROM flashcards;");
        // Check if result is defined and has the expected structure
        if (
          Array.isArray(result) &&
          result.length > 0 &&
          result[0]?.rows?._array
        ) {
          setFlashcards(result[1].rows._array);
        } else {
          setFlashcards([]);
        }
      } catch (error) {
        console.log("Error fetching flashcards:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ThemedText type="title">Flashcards</ThemedText>
      <FlatList
        data={flashcards}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ThemedView style={styles.card}>
            <ThemedText type="defaultSemiBold">{item.question}</ThemedText>
            <ThemedText>{item.answer}</ThemedText>
            <ThemedText>Priority: {item.priority}</ThemedText>
            <ThemedText>Folder ID: {item.folder_id}</ThemedText>
          </ThemedView>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
    backgroundColor: "#f0f0f0",
  },
});
