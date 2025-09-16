import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { db, initDB } from "@/db/schema";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useEffect } from "react";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    const setup = async () => {
      await initDB();
      console.log("Database initialized ✅");

      if (db) {
        await db.execAsync(`
          -- FOLDERS
          INSERT INTO folders (name, description, parent_id) VALUES ('Programming', 'All programming stuff', NULL);
          INSERT INTO folders (name, description, parent_id) VALUES ('Python', 'Python tutorials', 1);
          INSERT INTO folders (name, description, parent_id) VALUES ('JavaScript', 'JS tutorials', 1);
          INSERT INTO folders (name, description, parent_id) VALUES ('React', 'React specific topics', 3);
      
          -- FLASHCARDS
          INSERT INTO flashcards (question, answer, priority, folder_id)
          VALUES 
            ('What is Python?', 'A high-level programming language', 3, 2),
            ('What is a list in Python?', 'A collection of items', 2, 2),
            ('What is JavaScript?', 'A language for the web', 3, 3),
            ('What is a closure in JS?', 'A function with preserved scope', 4, 3),
            ('What is React?', 'A JS library for building UIs', 5, 4),
            ('What is JSX?', 'JS syntax extension for React', 4, 4);
      
          -- LABELS
          INSERT INTO labels (name) VALUES ('Beginner');
          INSERT INTO labels (name) VALUES ('Intermediate');
          INSERT INTO labels (name) VALUES ('Advanced');
          INSERT INTO labels (name) VALUES ('Web');
          INSERT INTO labels (name) VALUES ('Programming');
      
          -- FLASHCARD_LABELS
          INSERT INTO flashcard_labels (flashcard_id, label_id) VALUES (1, 1); -- Python beginner
          INSERT INTO flashcard_labels (flashcard_id, label_id) VALUES (2, 2); -- Python intermediate
          INSERT INTO flashcard_labels (flashcard_id, label_id) VALUES (3, 1); -- JS beginner
          INSERT INTO flashcard_labels (flashcard_id, label_id) VALUES (3, 4); -- JS web
          INSERT INTO flashcard_labels (flashcard_id, label_id) VALUES (4, 2); -- JS intermediate
          INSERT INTO flashcard_labels (flashcard_id, label_id) VALUES (5, 3); -- React advanced
          INSERT INTO flashcard_labels (flashcard_id, label_id) VALUES (5, 4); -- React web
          INSERT INTO flashcard_labels (flashcard_id, label_id) VALUES (6, 2); -- JSX intermediate
        `);

        console.log("Dummy data inserted ✅");
      }
    };

    setup();
  }, []);

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="modal"
          options={{ presentation: "modal", title: "Modal" }}
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
