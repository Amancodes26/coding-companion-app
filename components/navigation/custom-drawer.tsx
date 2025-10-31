import { DrawerContentScrollView, DrawerItemList, DrawerContentComponentProps } from '@react-navigation/drawer';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function CustomDrawerContent(props: DrawerContentComponentProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1" style={{ backgroundColor: isDark ? '#111827' : '#FFFFFF' }}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{
          paddingTop: Platform.OS === 'android' ? insets.top : 0,
        }}
        className={isDark ? 'bg-gray-900' : 'bg-white'}>
        
        {/* Header */}
        <View className="px-4 py-6 border-b border-gray-200 dark:border-gray-700">
          <View className="flex-row items-center mb-2">
            <View className="w-10 h-10 bg-blue-500 rounded-lg items-center justify-center mr-3">
              <Ionicons name="code-slash" size={24} color="white" />
            </View>
            <View>
              <Text className="text-2xl font-bold text-gray-900 dark:text-white">
                DevCompanion
              </Text>
              <Text className="text-sm text-gray-500 dark:text-gray-400">
                Your Coding Journey
              </Text>
            </View>
          </View>
        </View>

        {/* Navigation Items */}
        <View className="py-2">
          <DrawerItemList {...props} />
        </View>
      </DrawerContentScrollView>

      {/* Footer */}
      <View className="p-4 border-t border-gray-200 dark:border-gray-700">
        <TouchableOpacity 
          className="flex-row items-center p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
          onPress={() => {
            // Navigate to settings or show settings modal
            console.log('Settings pressed');
          }}>
          <Ionicons 
            name="settings-outline" 
            size={24} 
            color={isDark ? '#9CA3AF' : '#6B7280'} 
          />
          <Text className="ml-3 text-base text-gray-700 dark:text-gray-300">
            Settings
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
