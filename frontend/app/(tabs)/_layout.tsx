import { Tabs } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: ({ color, size }) => (<MaterialIcons name="restaurant" size={size} color={color} />) }} />
      <Tabs.Screen name="orders" options={{ title: 'Orders', tabBarIcon: ({ color, size }) => (<MaterialIcons name="receipt" size={size} color={color} />) }} />
    </Tabs>
  );
}
