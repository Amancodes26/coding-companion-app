import { View, Text, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';
import * as Haptics from 'expo-haptics';

export default function PomodoroScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isActive) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            // Timer finished
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            setIsActive(false);
            
            if (!isBreak) {
              setSessionsCompleted(prev => prev + 1);
              // Switch to break
              setIsBreak(true);
              setMinutes(5);
            } else {
              // Switch back to work
              setIsBreak(false);
              setMinutes(25);
            }
          } else {
            setMinutes(minutes - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(seconds - 1);
        }
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, minutes, seconds, isBreak]);

  const toggleTimer = () => {
    setIsActive(!isActive);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const resetTimer = () => {
    setIsActive(false);
    setIsBreak(false);
    setMinutes(25);
    setSeconds(0);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const setPreset = (mins: number, isBreakMode: boolean) => {
    setMinutes(mins);
    setSeconds(0);
    setIsBreak(isBreakMode);
    setIsActive(false);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  return (
    <View className="flex-1 bg-white dark:bg-gray-900 p-4 justify-center items-center">
      {/* Session Counter */}
      <View className="flex-row items-center mb-8">
        <Ionicons name="checkmark-circle" size={24} color="#22C55E" />
        <Text className="ml-2 text-lg text-gray-700 dark:text-gray-300">
          {sessionsCompleted} sessions completed today
        </Text>
      </View>

      {/* Timer Display */}
      <View className="relative items-center justify-center mb-8">
        <View
          className={`w-80 h-80 rounded-full items-center justify-center shadow-lg ${
            isBreak ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'
          }`}>
          <Text className="text-7xl font-bold text-gray-900 dark:text-white">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </Text>
          <Text className="text-xl text-gray-600 dark:text-gray-400 mt-4">
            {isBreak ? '☕ Break Time' : '🎯 Focus Time'}
          </Text>
        </View>
      </View>

      {/* Controls */}
      <View className="flex-row gap-4 mb-8">
        <TouchableOpacity
          onPress={toggleTimer}
          className={`w-20 h-20 rounded-full items-center justify-center shadow-lg ${
            isActive ? 'bg-red-500' : 'bg-green-500'
          }`}>
          <Ionicons
            name={isActive ? 'pause' : 'play'}
            size={32}
            color="white"
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={resetTimer}
          className="w-20 h-20 rounded-full items-center justify-center bg-gray-300 dark:bg-gray-700 shadow-lg">
          <Ionicons name="refresh" size={32} color={isDark ? '#FFFFFF' : '#000000'} />
        </TouchableOpacity>
      </View>

      {/* Preset Buttons */}
      <View className="flex-row gap-3">
        <TouchableOpacity
          onPress={() => setPreset(25, false)}
          className="px-6 py-3 bg-gray-200 dark:bg-gray-700 rounded-full">
          <Text className="text-gray-700 dark:text-gray-300 font-medium">25 min</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setPreset(5, true)}
          className="px-6 py-3 bg-gray-200 dark:bg-gray-700 rounded-full">
          <Text className="text-gray-700 dark:text-gray-300 font-medium">5 min</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setPreset(15, true)}
          className="px-6 py-3 bg-gray-200 dark:bg-gray-700 rounded-full">
          <Text className="text-gray-700 dark:text-gray-300 font-medium">15 min</Text>
        </TouchableOpacity>
      </View>

      {/* Today's Stats */}
      <View className="mt-8 w-full px-4">
        <View className="bg-gray-100 dark:bg-gray-800 p-4 rounded-xl">
          <Text className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            Today's Stats
          </Text>
          <View className="flex-row justify-between mb-2">
            <Text className="text-gray-600 dark:text-gray-400">Total Focus Time</Text>
            <Text className="text-gray-900 dark:text-white font-semibold">
              {sessionsCompleted * 25} min
            </Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-gray-600 dark:text-gray-400">Sessions Completed</Text>
            <Text className="text-gray-900 dark:text-white font-semibold">
              {sessionsCompleted}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
