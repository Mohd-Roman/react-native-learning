import { useTheme } from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";

export default function Tabslayout() {
  const { colors } = useTheme()
  return (
    <Tabs screenOptions={{ tabBarShowLabel:false, tabBarStyle:{
        backgroundColor: colors.surface,
        borderTopWidth:1,
        borderTopColor:colors.border,
        paddingBottom:10,
        paddingTop:5
    },
    headerShown:false
    
    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({focused}) => (                                                            
            <Ionicons name={focused ? "flash" : "flash-outline"}  color={focused ? colors.primary : colors.textMuted } size={26} />
          ),
        }}
      />
    <Tabs.Screen
        name="setting"
        options={{
          title: "",
          tabBarIcon: ({focused}) => (                                                            
            <Ionicons name={focused ? "settings" : "settings-outline"}  color={focused ? colors.primary :colors.textMuted } size={26} />
          ),
        }}
      />
    </Tabs>
  );
}
