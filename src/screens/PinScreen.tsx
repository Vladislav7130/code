import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { useAuthStore } from "../store/authStore";

type Props = NativeStackScreenProps<RootStackParamList, "Pin">;

export default function PinScreen({ navigation }: Props) {
  const [pin, setPin] = useState("");
  const setToken = useAuthStore((state) => state.setToken);

  const handleSubmit = () => {
    if (pin === "1234") {
      setToken("fake-jwt-token");
      navigation.replace("Docs");
    } else {
      Alert.alert("Ошибка", "Неверный PIN");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Введите PIN:</Text>
      <TextInput
        style={styles.input}
        secureTextEntry
        keyboardType="numeric"
        value={pin}
        onChangeText={setPin}
      />
      <Button title="Войти" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  label: { fontSize: 18, marginBottom: 10 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, width: "80%", marginBottom: 20 }
});
