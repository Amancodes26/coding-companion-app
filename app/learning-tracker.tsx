import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface Topic {
  id: string;
  name: string;
  tasks: Task[];
  color: string;
}

interface Task {
  id: string;
  title: string;
  completed: boolean;
}

export default function LearningTrackerScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [topics, setTopics] = useState<Topic[]>([
    {
      id: '1',
      name: 'DSA',
      color: 'bg-blue-500',
      tasks: [
        { id: '1', title: 'Solve 3 Array Problems', completed: true },
        { id: '2', title: 'Study Binary Trees', completed: false },
      ],
    },
    {
      id: '2',
      name: 'React Native',
      color: 'bg-purple-500',
      tasks: [
        { id: '3', title: 'Learn Expo Router', completed: true },
        { id: '4', title: 'Build Navigation', completed: false },
      ],
    },
    {
      id: '3',
      name: 'DevOps',
      color: 'bg-green-500',
      tasks: [
        { id: '5', title: 'Docker Basics', completed: false },
        { id: '6', title: 'CI/CD Pipeline', completed: false },
      ],
    },
  ]);

  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);

  const toggleTask = (topicId: string, taskId: string) => {
    setTopics(topics.map(topic => {
      if (topic.id === topicId) {
        return {
          ...topic,
          tasks: topic.tasks.map(task =>
            task.id === taskId ? { ...task, completed: !task.completed } : task
          ),
        };
      }
      return topic;
    }));
  };

  return (
    <ScrollView className="flex-1 bg-white dark:bg-gray-900 p-4">
      <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
        Learning Goals
      </Text>

      {topics.map((topic) => (
        <View key={topic.id} className="mb-4 bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden">
          <TouchableOpacity
            onPress={() => setExpandedTopic(expandedTopic === topic.id ? null : topic.id)}
            className="flex-row items-center justify-between p-4">
            <View className="flex-row items-center flex-1">
              <View className={`w-4 h-4 ${topic.color} rounded-full mr-3`} />
              <Text className="text-lg font-semibold text-gray-900 dark:text-white">
                {topic.name}
              </Text>
              <Text className="ml-2 text-sm text-gray-500">
                {topic.tasks.filter(t => t.completed).length}/{topic.tasks.length}
              </Text>
            </View>
            <Ionicons
              name={expandedTopic === topic.id ? 'chevron-up' : 'chevron-down'}
              size={24}
              color="#9CA3AF"
            />
          </TouchableOpacity>

          {expandedTopic === topic.id && (
            <View className="px-4 pb-4">
              {topic.tasks.map((task) => (
                <TouchableOpacity
                  key={task.id}
                  onPress={() => toggleTask(topic.id, task.id)}
                  className="flex-row items-center py-3 border-t border-gray-200 dark:border-gray-700">
                  <View
                    className={`w-6 h-6 rounded-full border-2 ${
                      task.completed
                        ? 'bg-green-500 border-green-500'
                        : 'border-gray-300 dark:border-gray-600'
                    } mr-3 items-center justify-center`}>
                    {task.completed && (
                      <Ionicons name="checkmark" size={16} color="white" />
                    )}
                  </View>
                  <Text
                    className={`flex-1 ${
                      task.completed
                        ? 'line-through text-gray-400'
                        : 'text-gray-900 dark:text-white'
                    }`}>
                    {task.title}
                  </Text>
                </TouchableOpacity>
              ))}
              
              <TouchableOpacity className="flex-row items-center mt-2 p-2">
                <Ionicons name="add-circle-outline" size={24} color="#3B82F6" />
                <Text className="ml-2 text-blue-500">Add Task</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      ))}

      <TouchableOpacity className="flex-row items-center justify-center p-4 bg-blue-500 rounded-xl mt-4">
        <Ionicons name="add" size={24} color="white" />
        <Text className="ml-2 text-white font-semibold">Add New Topic</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
