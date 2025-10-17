import { createHomeStyles } from "@/assets/images/styles/home.style";
import { useTheme } from "@/hooks/useTheme";
import { StatusBar, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Header from "@/components/Header";
import TodoInput from "@/components/TodoInput";

export default function HomeScreen() {
  const { toggleDarkMode, colors } = useTheme();

  const homeStyle = createHomeStyles(colors);

  return (
    <LinearGradient
      colors={colors.gradients.background}
      style={homeStyle.container}
    >
      <StatusBar barStyle={colors.statusBarStyle} />
      <SafeAreaView style={homeStyle.container}>
        <Header />
        <TodoInput/>
      </SafeAreaView>
    </LinearGradient>
  );
}
