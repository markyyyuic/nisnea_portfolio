import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Linking, ActivityIndicator } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// --- Type for Quote ---
type Quote = {
  quoteText: string;
  quoteAuthor: string;
};

// --- Data for the Portfolio ---
const PROJECTS = [
  {
    title: 'Task Management App',
    description:
      'A collaborative task management application with real-time updates, file sharing, and team collaboration features.',
    tags: ['Next.js', 'Socket.io', 'MongoDB', 'Tailwind'],
    liveUrl: 'https://your-taskapp-demo.vercel.app',
    codeUrl: 'https://github.com/yourusername/task-management-app',
  },
  {
    title: 'E-Commerce Platform',
    description:
      'A full-stack e-commerce solution built with React, Node.js, and PostgreSQL. Features include user authentication, payment processing, and an admin dashboard.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    liveUrl: 'https://your-ecommerce-demo.netlify.app',
    codeUrl: 'https://github.com/yourusername/ecommerce-platform',
  },
];

export const ProjectsSection = () => {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch random quote from ZenQuotes API
  useEffect(() => {
    const fetchQuote = async () => {
      try {
        const res = await fetch('https://zenquotes.io/api/random');
        const data = await res.json();
        if (data && data.length > 0) {
          setQuote({
            quoteText: data[0].q,
            quoteAuthor: data[0].a,
          });
        }
      } catch (error) {
        console.error('Error fetching quote:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchQuote();
  }, []);

  return (
    <View className="py-15 px-6">
      {/* Section Headers */}
      <Text className="text-blue-400 font-bold tracking-widest uppercase mb-2">
        My Work
      </Text>
      <Text className="text-white text-3xl font-bold mb-4">
        Featured Projects
      </Text>
      <Text className="text-gray-400 text-base mb-8">
        A showcase of my recent work, from web applications to API integrations.
      </Text>

      {/* Quote Section */}
      <View className="bg-blue-900/50 p-6 rounded-lg mb-12">
        {loading ? (
          <ActivityIndicator size="small" color="#fff" />
        ) : (
          <>
            <Text className="text-white text-lg italic text-center">
              "{quote?.quoteText || 'No quote available'}"
            </Text>
            <Text className="text-gray-400 text-sm text-center mt-2">
              — {quote?.quoteAuthor || 'Unknown'}
            </Text>
          </>
        )}
      </View>

      {/* Projects Section */}
      <View>
        {PROJECTS.map((project) => (
          <View
            key={project.title}
            className="bg-gray-800 rounded-lg overflow-hidden mb-10"
          >
            {/* Project Preview Placeholder */}
            <View className="bg-gray-700 h-48 w-full flex justify-center items-center">
              <Text className="text-gray-500">Project Preview</Text>
            </View>

            {/* Project Details */}
            <View className="p-6">
              <Text className="text-blue-400 font-bold text-xl mb-2">
                {project.title}
              </Text>
              <Text className="text-gray-400 mb-4">{project.description}</Text>

              {/* Tech Tags */}
              <View className="flex flex-row flex-wrap mb-6">
                {project.tags.map((tag) => (
                  <View
                    key={tag}
                    className="bg-gray-700 rounded-full px-3 py-1 mr-2 mb-2"
                  >
                    <Text className="text-gray-300 text-sm">{tag}</Text>
                  </View>
                ))}
              </View>

              {/* Action Buttons */}
              <View className="flex flex-row mb-4">
                {/* Live Demo */}
                <TouchableOpacity
                  onPress={() => Linking.openURL(project.liveUrl)}
                  className="flex-1 bg-gray-700 py-3 rounded-lg flex-row justify-center items-center mr-2"
                >
                  <MaterialCommunityIcons
                    name="open-in-new"
                    size={20}
                    color="#fff"
                    style={{ marginRight: 8 }}
                  />
                  <Text className="text-white font-bold">Live Demo</Text>
                </TouchableOpacity>

                {/* GitHub Code */}
                <TouchableOpacity
                  onPress={() => Linking.openURL(project.codeUrl)}
                  className="flex-1 bg-gray-700 py-3 rounded-lg flex-row justify-center items-center ml-2"
                >
                  <MaterialCommunityIcons
                    name="github"
                    size={20}
                    color="#fff"
                    style={{ marginRight: 8 }}
                  />
                  <Text className="text-white font-bold">Code</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};
