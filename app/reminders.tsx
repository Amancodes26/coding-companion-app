import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface Reminder {
  id: string;
  title: string;
  time: string;
  category: string;
  completed: boolean;
}

export default function RemindersScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const [reminders, setReminders] = useState<Reminder[]>([
    {
      id: '1',
      title: 'DSA Practice - Arrays',
      time: '10:00 AM',
      category: 'practice',
      completed: false,
    },
    {
      id: '2',
      title: 'React Native Project',
      time: '2:00 PM',
      category: 'assignment',
      completed: false,
    },
    {
      id: '3',
      title: 'Interview Prep',
      time: '5:00 PM',
      category: 'interview',
      completed: false,
    },
  ]);

  const toggleReminder = (id: string) => {
    setReminders(reminders.map(r => 
      r.id === id ? { ...r, completed: !r.completed } : r
    ));
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'practice': return 'code-slash-outline';
      case 'assignment': return 'document-text-outline';
      case 'interview': return 'briefcase-outline';
      default: return 'alarm-outline';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'practice': return '#3B82F6';
      case 'assignment': return '#EF4444';
      case 'interview': return '#8B5CF6';
      default: return '#6B7280';
    }
  };

  return (
    <ScrollView className="flex-1 bg-white dark:bg-gray-900 p-4">
      <View className="mb-4">
        <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Your Reminders
        </Text>
        <Text className="text-gray-600 dark:text-gray-400">
          {reminders.filter(r => !r.completed).length} upcoming reminders
        </Text>
      </View>

      {/* Reminder List */}
      <View className="space-y-3">
        {reminders.map((reminder) => (
          <TouchableOpacity
            key={reminder.id}
            onPress={() => toggleReminder(reminder.id)}
            className={`bg-gray-50 dark:bg-gray-800 rounded-xl p-4 ${
              reminder.completed ? 'opacity-50' : ''
            }`}>
            <View className="flex-row items-start">
              <View
                className={`w-10 h-10 rounded-full items-center justify-center mr-3`}
                style={{ backgroundColor: getCategoryColor(reminder.category) + '20' }}>
                <Ionicons
                  name={getCategoryIcon(reminder.category)}
                  size={20}
                  color={getCategoryColor(reminder.category)}
                />
              </View>
              
              <View className="flex-1">
                <Text
                  className={`text-lg font-semibold ${
                    reminder.completed
                      ? 'line-through text-gray-400'
                      : 'text-gray-900 dark:text-white'
                  }`}>
                  {reminder.title}
                </Text>
                <View className="flex-row items-center mt-1">
                  <Ionicons 
                    name="time-outline" 
                    size={16} 
                    color={isDark ? '#9CA3AF' : '#6B7280'} 
                  />
                  <Text className="text-sm text-gray-500 dark:text-gray-400 ml-1">
                    {reminder.time}
                  </Text>
                  <View className="w-1 h-1 bg-gray-400 rounded-full mx-2" />
                  <Text className="text-sm text-gray-500 dark:text-gray-400 capitalize">
                    {reminder.category}
                  </Text>
                </View>
              </View>

              <View
                className={`w-6 h-6 rounded-full border-2 ${
                  reminder.completed
                    ? 'bg-green-500 border-green-500'
                    : 'border-gray-300 dark:border-gray-600'
                } items-center justify-center`}>
                {reminder.completed && (
                  <Ionicons name="checkmark" size={16} color="white" />
                )}
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Add Reminder Button */}
      <TouchableOpacity className="flex-row items-center justify-center p-4 bg-blue-500 rounded-xl mt-6">
        <Ionicons name="add" size={24} color="white" />
        <Text className="ml-2 text-white font-semibold">Add New Reminder</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
