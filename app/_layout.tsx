import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';
import '../global.css';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { CustomDrawerContent } from '@/components/navigation/custom-drawer';
import { Ionicons } from '@expo/vector-icons';
import { initializeNotifications } from '@/lib/notifications';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  useEffect(() => {
    // Initialize notifications on app start
    initializeNotifications().then((success) => {
      console.log('Notifications initialized:', success);
    });
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Drawer
          drawerContent={(props) => <CustomDrawerContent {...props} />}
          screenOptions={{
            drawerStyle: {
              width: 280,
              backgroundColor: isDark ? '#111827' : '#FFFFFF',
            },
            headerStyle: {
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
            },
            headerTintColor: isDark ? '#FFFFFF' : '#000000',
            drawerActiveTintColor: '#3B82F6',
            drawerInactiveTintColor: isDark ? '#9CA3AF' : '#6B7280',
            drawerLabelStyle: {
              marginLeft: -16,
              fontSize: 16,
            },
            headerShown: true,
          }}>
          
          <Drawer.Screen
            name="index"
            options={{
              title: 'Dashboard',
              drawerLabel: 'Dashboard',
              drawerIcon: ({ color, size }) => (
                <Ionicons name="grid-outline" size={size} color={color} />
              ),
            }}
          />
          
          <Drawer.Screen
            name="coding-tracker"
            options={{
              title: 'Coding Tracker',
              drawerLabel: 'Coding Tracker',
              drawerIcon: ({ color, size }) => (
                <Ionicons name="code-slash-outline" size={size} color={color} />
              ),
            }}
          />
          
          <Drawer.Screen
            name="learning-tracker"
            options={{
              title: 'Learning Tracker',
              drawerLabel: 'Learning Tracker',
              drawerIcon: ({ color, size }) => (
                <Ionicons name="book-outline" size={size} color={color} />
              ),
            }}
          />
          
          <Drawer.Screen
            name="reminders"
            options={{
              title: 'Reminders',
              drawerLabel: 'Reminders',
              drawerIcon: ({ color, size }) => (
                <Ionicons name="notifications-outline" size={size} color={color} />
              ),
            }}
          />
          
          <Drawer.Screen
            name="snippets"
            options={{
              title: 'Code Snippets',
              drawerLabel: 'Code Snippets',
              drawerIcon: ({ color, size }) => (
                <Ionicons name="document-text-outline" size={size} color={color} />
              ),
            }}
          />
          
          <Drawer.Screen
            name="pomodoro"
            options={{
              title: 'Pomodoro Timer',
              drawerLabel: 'Pomodoro Timer',
              drawerIcon: ({ color, size }) => (
                <Ionicons name="timer-outline" size={size} color={color} />
              ),
            }}
          />
          
          {/* Hide tabs and modal from drawer */}
          <Drawer.Screen
            name="(tabs)"
            options={{
              drawerItemStyle: { display: 'none' },
              headerShown: false,
            }}
          />
          <Drawer.Screen
            name="modal"
            options={{
              drawerItemStyle: { display: 'none' },
              headerShown: false,
            }}
          />
        </Drawer>
        <StatusBar style="auto" />
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
