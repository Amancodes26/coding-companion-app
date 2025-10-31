import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function DashboardScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <ScrollView className="flex-1 bg-white dark:bg-gray-900">
      <View className="p-4">
        {/* Welcome Section */}
        <View className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl mb-4">
          <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome Back! 👋
          </Text>
          <Text className="text-gray-600 dark:text-gray-400">
            Ready to continue your coding journey?
          </Text>
        </View>

        {/* Stats Grid */}
        <View className="flex-row flex-wrap gap-3 mb-4">
          <StatCard
            icon="flame-outline"
            title="Streak"
            value="7 days"
            color="bg-orange-100 dark:bg-orange-900/20"
            iconColor="#F97316"
            isDark={isDark}
          />
          <StatCard
            icon="code-slash-outline"
            title="Today"
            value="2.5 hrs"
            color="bg-purple-100 dark:bg-purple-900/20"
            iconColor="#A855F7"
            isDark={isDark}
          />
          <StatCard
            icon="checkmark-done-outline"
            title="Tasks"
            value="8/12"
            color="bg-green-100 dark:bg-green-900/20"
            iconColor="#22C55E"
            isDark={isDark}
          />
          <StatCard
            icon="timer-outline"
            title="Pomodoro"
            value="6 done"
            color="bg-red-100 dark:bg-red-900/20"
            iconColor="#EF4444"
            isDark={isDark}
          />
        </View>

        {/* Quick Actions */}
        <Text className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
          Quick Actions
        </Text>
        <View className="flex-row gap-3 mb-4">
          <QuickActionButton icon="add-circle-outline" label="New Task" />
          <QuickActionButton icon="play-outline" label="Start Timer" />
          <QuickActionButton icon="code-outline" label="Add Snippet" />
        </View>

        {/* Today's Schedule */}
        <Text className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
          Today's Schedule
        </Text>
        <View className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
          <ReminderItem
            time="10:00 AM"
            title="DSA Practice"
            category="Learning"
            isDark={isDark}
          />
          <ReminderItem
            time="2:00 PM"
            title="React Native Project"
            category="Coding"
            isDark={isDark}
          />
          <ReminderItem
            time="5:00 PM"
            title="Interview Prep"
            category="Assignment"
            isDark={isDark}
          />
        </View>
      </View>
    </ScrollView>
  );
}

function StatCard({ icon, title, value, color, iconColor, isDark }: any) {
  return (
    <View className={`flex-1 min-w-[45%] ${color} p-4 rounded-xl`}>
      <Ionicons name={icon} size={24} color={iconColor} />
      <Text className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
        {value}
      </Text>
      <Text className="text-sm text-gray-600 dark:text-gray-400">{title}</Text>
    </View>
  );
}

function QuickActionButton({ icon, label }: any) {
  return (
    <TouchableOpacity className="flex-1 bg-blue-500 p-4 rounded-xl items-center">
      <Ionicons name={icon} size={24} color="white" />
      <Text className="text-white text-xs mt-1">{label}</Text>
    </TouchableOpacity>
  );
}

function ReminderItem({ time, title, category, isDark }: any) {
  return (
    <View className="flex-row items-center py-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
      <View className="bg-blue-500 w-1 h-12 rounded-full mr-3" />
      <View className="flex-1">
        <Text className="text-gray-900 dark:text-white font-semibold">{title}</Text>
        <Text className="text-sm text-gray-500 dark:text-gray-400">
          {time} • {category}
        </Text>
      </View>
    </View>
  );
}
