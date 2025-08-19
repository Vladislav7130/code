import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import PinScreen from "./src/screens/PinScreen";
import DocsScreen from "./src/screens/DocsScreen";

export type RootStackParamList = {
  Pin: undefined;
  Docs: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Pin">
        <Stack.Screen name="Pin" component={PinScreen} options={{ title: "Enter PIN" }} />
        <Stack.Screen name="Docs" component={DocsScreen} options={{ title: "Documents" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
