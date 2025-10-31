import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';
import * as Clipboard from 'expo-clipboard';

interface CodeSnippet {
  id: string;
  title: string;
  code: string;
  language: string;
}

export default function SnippetsScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const [snippets] = useState<CodeSnippet[]>([
    {
      id: '1',
      title: 'React useState Hook',
      code: 'const [state, setState] = useState(initialValue);',
      language: 'javascript',
    },
    {
      id: '2',
      title: 'Fetch API Template',
      code: `fetch('https://api.example.com/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));`,
      language: 'javascript',
    },
    {
      id: '3',
      title: 'Python List Comprehension',
      code: 'squares = [x**2 for x in range(10)]',
      language: 'python',
    },
  ]);

  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const languages = ['all', 'javascript', 'python', 'typescript', 'dart'];

  const copyToClipboard = async (code: string) => {
    await Clipboard.setStringAsync(code);
    // You can add a toast notification here
    console.log('Copied to clipboard!');
  };

  const getLanguageColor = (language: string) => {
    switch (language) {
      case 'javascript': return '#F7DF1E';
      case 'typescript': return '#3178C6';
      case 'python': return '#3776AB';
      case 'dart': return '#0175C2';
      default: return '#6B7280';
    }
  };

  const filteredSnippets = selectedLanguage === 'all' 
    ? snippets 
    : snippets.filter(s => s.language === selectedLanguage);

  return (
    <ScrollView className="flex-1 bg-white dark:bg-gray-900 p-4">
      <View className="mb-4">
        <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Code Snippets
        </Text>
        <Text className="text-gray-600 dark:text-gray-400">
          {snippets.length} snippets saved
        </Text>
      </View>

      {/* Language Filter */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        className="mb-4">
        <View className="flex-row gap-2">
          {languages.map((lang) => (
            <TouchableOpacity
              key={lang}
              onPress={() => setSelectedLanguage(lang)}
              className={`px-4 py-2 rounded-full ${
                selectedLanguage === lang
                  ? 'bg-blue-500'
                  : 'bg-gray-200 dark:bg-gray-700'
              }`}>
              <Text
                className={`capitalize ${
                  selectedLanguage === lang
                    ? 'text-white'
                    : 'text-gray-700 dark:text-gray-300'
                }`}>
                {lang}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Snippets List */}
      <View className="space-y-4">
        {filteredSnippets.map((snippet) => (
          <View
            key={snippet.id}
            className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden">
            <View className="p-4 border-b border-gray-200 dark:border-gray-700">
              <View className="flex-row items-center justify-between mb-2">
                <Text className="text-lg font-semibold text-gray-900 dark:text-white flex-1">
                  {snippet.title}
                </Text>
                <View
                  className="px-3 py-1 rounded-full"
                  style={{ backgroundColor: getLanguageColor(snippet.language) + '20' }}>
                  <Text
                    className="text-xs font-medium"
                    style={{ color: getLanguageColor(snippet.language) }}>
                    {snippet.language}
                  </Text>
                </View>
              </View>
            </View>

            <View className="p-4 bg-gray-900 dark:bg-black">
              <Text className="text-green-400 font-mono text-sm">
                {snippet.code}
              </Text>
            </View>

            <View className="flex-row p-2 border-t border-gray-700">
              <TouchableOpacity
                onPress={() => copyToClipboard(snippet.code)}
                className="flex-1 flex-row items-center justify-center p-2 bg-blue-500 rounded-lg mr-1">
                <Ionicons name="copy-outline" size={18} color="white" />
                <Text className="text-white ml-2 font-medium">Copy</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 flex-row items-center justify-center p-2 bg-gray-600 rounded-lg ml-1">
                <Ionicons name="create-outline" size={18} color="white" />
                <Text className="text-white ml-2 font-medium">Edit</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>

      {/* Add Snippet Button */}
      <TouchableOpacity className="flex-row items-center justify-center p-4 bg-blue-500 rounded-xl mt-6">
        <Ionicons name="add" size={24} color="white" />
        <Text className="ml-2 text-white font-semibold">Add New Snippet</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
