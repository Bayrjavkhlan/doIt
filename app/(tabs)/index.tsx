import { ThemedView } from "@/components/themed-view";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Pressable, ScrollView, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [titleError, setTitleError] = useState(false);
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ThemedView style={{ flex: 1 }}>
        <ScrollView>
          <ThemedView style={{ padding: 16 }}>
            <Input
              title="Флашкарт багцийн гарчиг"
              value={title}
              onChangeText={setTitle}
              hasError={titleError}
              noBackgroundColor
            />
            <Input
              title="Флашкарт багцийн тайлбар"
              value={description}
              onChangeText={setDescription}
              noBackgroundColor
            />
          </ThemedView>

          <ThemedView>
            <Pressable
              onPress={() => {
                console.log("Add button pressed");
              }}
              style={{ width: "100%" }}
            >
              <Text>Нэмэх</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                console.log("Save button pressed");
              }}
              style={{ width: "100%" }}
            >
              <Text>Хадгалах</Text>
            </Pressable>
          </ThemedView>
        </ScrollView>
      </ThemedView>
    </SafeAreaView>
  );
}
