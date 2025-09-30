import React from 'react';
import { View, Text } from 'react-native';

// --- Data for the Portfolio ---
const SKILLS = [
  'React', 'TypeScript', 'Node.js', 'Python', 'Next.js', 'Tailwind CSS',
  'PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'Figma', 'Adobe Creative Suite'
];

const SERVICES = [
    { title: 'Full-Stack Development', description: 'Building scalable applications from frontend to backend with modern technologies.' },
    { title: 'UI/UX Design', description: 'Creating intuitive and beautiful user experiences that delight users.' },
    { title: 'Performance Optimization', description: 'Ensuring your application is fast, responsive, and efficient.' }
];

export const SkillsSection = () => (
    <View className="py-20 px-6">
        <Text className="text-blue-400 font-bold tracking-widest uppercase mb-2">What I Do</Text>
        <Text className="text-white text-3xl font-bold mb-6">
           Technical Skills
        </Text>
        <View className="flex flex-row flex-wrap mb-10">
            {SKILLS.map(skill => (
                <View key={skill} className="bg-gray-800 rounded-full px-4 py-2 mr-2 mb-2">
                    <Text className="text-gray-300">{skill}</Text>
                </View>
            ))}
        </View>

        <View className="space-y-6 mt-10">
            {SERVICES.map(service => (
                <View key={service.title} className="bg-gray-800 p-6 rounded-lg mb-5">
                    <Text className="text-white font-bold text-xl mb-2">{service.title}</Text>
                    <Text className="text-gray-400 text-base">{service.description}</Text>
                </View>
            ))}
        </View>
    </View>
);

