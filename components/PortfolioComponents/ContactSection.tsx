import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { Linking, Text, TouchableOpacity, View } from 'react-native';

// --- Main ContactSection Component ---
export const ContactSection = () => {
  const contactInfo = [
    { iconName: 'email-outline' as const, label: 'Email', value: 'lawrenceplenos@gmail.com' },
    { iconName: 'phone-outline' as const, label: 'Phone', value: '09606062232' },
    { iconName: 'map-marker-outline' as const, label: 'Location', value: 'Riverside, Davao City, Davao del Sur, Philippines' },
  ];

  const socialLinks = [
    { iconName: 'github' as const, href: 'https://github.com/' },
    { iconName: 'linkedin' as const, href: 'https://linkedin.com/' },
    { iconName: 'twitter' as const, href: 'https://twitter.com/' },
  ];

  return (
    <View className="flex-1 bg-gray-900 px-6 py-5">
      {/* Contact Info */}
      <Text className="text-white text-3xl font-bold mb-8">Contact Information</Text>
      <View className="space-y-5 mb-14">
        {contactInfo.map(({ iconName, label, value }) => (
          <View
            key={label}
            className="bg-gray-800 px-5 py-4 rounded-xl flex-row items-center mb-4"
          >
            <MaterialCommunityIcons
              name={iconName}
              size={32}
              color="#60a5fa" // blue-400
              style={{ marginRight: 16 }}
            />
            <View>
              <Text className="text-gray-400 text-sm">{label}</Text>
              <Text className="text-white font-semibold text-base">{value}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Social Links */}
      <Text className="text-white text-3xl font-bold mb-6">Follow Me</Text>
      <View className="flex-row mb-10">
        {socialLinks.map(({ iconName, href }, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => Linking.openURL(href)}
            className="mx-3"
          >
            <View className="w-14 h-14 rounded-full border border-gray-600 flex justify-center items-center">
              <MaterialCommunityIcons
                name={iconName}
                size={26}
                color="#d1d5db" // gray-300
              />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Availability Section */}
      <View className="bg-blue-900/40 border border-blue-700 px-6 py-8 rounded-2xl">
        <Text className="text-white text-2xl font-bold mb-3">
          Available for Projects
        </Text>
        <Text className="text-gray-300 text-base leading-relaxed">
          I'm currently available for freelance work and exciting new opportunities. 
          Let’s create something extraordinary together!
        </Text>
      </View>
    </View>
  );
};
