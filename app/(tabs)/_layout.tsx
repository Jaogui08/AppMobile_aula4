import { AntDesign, Fontisto, MaterialIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ 
        tabBarStyle: {
            backgroundColor: "#252525",
            height: 100
        },
        tabBarLabelStyle: {
            fontSize: 15,
            fontWeight: "bold" 
        },
        headerShown: true,
        tabBarActiveTintColor: '#700aaf',
        tabBarInactiveTintColor: '#9ca3af', 
        }}>
      <Tabs.Screen
        name="index"
        options={{ 
            title: "Home",
            tabBarIcon: ({ color }) => <AntDesign name="car" size={24} color={color} />,
            tabBarBadge: 8,
         }}
      />
      <Tabs.Screen
        name="perfil"
        options={{ 
            title: "Perfil", 
            tabBarIcon: ({ color }) => <Fontisto name="person" size={24} color={color} />
        }}
      />
      <Tabs.Screen
        name="contato"
        options={{ 
            title: "Contatos", 
            tabBarIcon: ({ color }) => <MaterialIcons name="contact-page" size={24} color={color} />
        }}
      />
    </Tabs>
  );
}