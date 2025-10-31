import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useCodingStore } from '@/store/coding-store';

// Mock user ID - replace with actual auth
const MOCK_USER_ID = 'user123';

export default function CodingTrackerScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [selectedProject, setSelectedProject] = useState('');
  
  const {
    isTracking,
    currentProject,
    currentStreak,
    todayMinutes,
    sessions,
    startTracking: startTrackingStore,
    stopTracking: stopTrackingStore,
    fetchSessions,
    getCurrentStreak,
    getTodayMinutes,
  } = useCodingStore();
  
  const projects = ['Personal Portfolio', 'E-commerce App', 'DSA Practice', 'Open Source'];

  useEffect(() => {
    fetchSessions(MOCK_USER_ID);
  }, []);

  const todaySessions = sessions.filter(s => {
    const today = new Date();
    const sessionDate = new Date(s.date);
    return sessionDate.toDateString() === today.toDateString();
  }).length;

  const handleTrackingToggle = async () => {
    if (isTracking) {
      await stopTrackingStore(MOCK_USER_ID);
    } else if (selectedProject) {
      startTrackingStore(selectedProject);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white dark:bg-gray-900 p-4">
      {/* Streak Display */}
      <View className="bg-gradient-to-r from-orange-400 to-red-500 bg-orange-500 p-6 rounded-2xl mb-4">
        <View className="flex-row items-center justify-center">
          <Ionicons name="flame" size={48} color="white" />
          <View className="ml-4">
            <Text className="text-4xl font-bold text-white">{currentStreak}</Text>
            <Text className="text-white opacity-90">Day Streak 🔥</Text>
          </View>
        </View>
      </View>

      {/* Project Selection */}
      <Text className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
        Select Project
      </Text>
      <View className="flex-row flex-wrap gap-2 mb-6">
        {projects.map((project) => (
          <TouchableOpacity
            key={project}
            onPress={() => setSelectedProject(project)}
            className={`px-4 py-2 rounded-full ${
              selectedProject === project
                ? 'bg-blue-500'
                : 'bg-gray-200 dark:bg-gray-700'
            }`}>
            <Text
              className={`${
                selectedProject === project
                  ? 'text-white'
                  : 'text-gray-700 dark:text-gray-300'
              }`}>
              {project}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Start/Stop Button */}
      <TouchableOpacity
        onPress={handleTrackingToggle}
        disabled={!selectedProject && !isTracking}
        className={`p-6 rounded-2xl items-center ${
          isTracking ? 'bg-red-500' : 'bg-green-500'
        } ${!selectedProject && !isTracking ? 'opacity-50' : ''}`}>
        <Ionicons
          name={isTracking ? 'stop-circle' : 'play-circle'}
          size={48}
          color="white"
        />
        <Text className="text-white text-xl font-bold mt-2">
          {isTracking ? 'Stop Tracking' : 'Start Tracking'}
        </Text>
        {isTracking && (
          <Text className="text-white mt-2">{currentProject}</Text>
        )}
      </TouchableOpacity>

      {/* Today's Stats */}
      <View className="mt-6">
        <Text className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
          Today's Stats
        </Text>
        <View className="bg-gray-100 dark:bg-gray-800 p-4 rounded-xl">
          <View className="flex-row justify-between mb-2">
            <Text className="text-gray-600 dark:text-gray-400">Total Time</Text>
            <Text className="text-gray-900 dark:text-white font-semibold">
              {Math.floor(todayMinutes / 60)}h {todayMinutes % 60}m
            </Text>
          </View>
          <View className="flex-row justify-between mb-2">
            <Text className="text-gray-600 dark:text-gray-400">Sessions</Text>
            <Text className="text-gray-900 dark:text-white font-semibold">{todaySessions}</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-gray-600 dark:text-gray-400">Current Streak</Text>
            <Text className="text-gray-900 dark:text-white font-semibold">{currentStreak} days</Text>
          </View>
        </View>
      </View>

      {/* Contribution Graph Placeholder */}
      <View className="mt-6">
        <Text className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
          Activity
        </Text>
        <View className="bg-gray-100 dark:bg-gray-800 p-4 rounded-xl h-32 items-center justify-center">
          <Ionicons name="bar-chart-outline" size={48} color={isDark ? '#9CA3AF' : '#6B7280'} />
          <Text className="text-gray-500 dark:text-gray-400 text-center mt-2">
            Contribution graph will appear here
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
