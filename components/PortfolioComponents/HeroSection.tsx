import React from 'react';
import { View, Text, TouchableOpacity, Linking, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Feather from '@expo/vector-icons/Feather';
import Entypo from '@expo/vector-icons/Entypo';

export const HeroSection = () => (
  <View className="min-h-screen flex flex-col justify-center items-center p-6 bg-gray-900 relative">
      <Image
        source={{ uri: 'https://scontent.fdvo2-1.fna.fbcdn.net/v/t39.30808-6/501538247_1760761658117578_1275235785456551779_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=109&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=mOlqfN_gkNMQ7kNvwG_7XBc&_nc_oc=AdlRkPDTTwP1GewzMTrr_bm95_sG1kEj6Gl0owWynfnV3tOx0tZxAT97Vk3oLA8GwOU&_nc_zt=23&_nc_ht=scontent.fdvo2-1.fna&_nc_gid=B64DCKc1F72bRq1FqS6R9A&oh=00_AfZP_k_S6ZdzBLiz2TzZVhpheRRpBwFXVOeQmFfJ7TYXMw&oe=68DD5AF9' }}
        className="w-32 h-32 bg-gray-800 rounded-full border-4 border-gray-700 mb-6"
      />
    <Text className="text-white text-4xl font-bold text-center">
      Lawrence M. Pleños
    </Text>
    <Text className="text-gray-400 text-lg text-center mt-3 mb-8 max-w-md">
      Crafting digital experiences that blend innovative design with cutting-edge technology
    </Text>

    <TouchableOpacity className="bg-blue-600 w-full max-w-sm py-3 rounded-lg mb-4 items-center">
      <Text className="text-white text-center font-bold text-lg">View My Work</Text>
    </TouchableOpacity>

    <TouchableOpacity className="border border-gray-600 w-full max-w-sm py-3 rounded-lg flex-row justify-center items-center">
      <MaterialCommunityIcons name="email-outline" size={20} color="#d1d5db" style={{ marginRight: 8 }} />
      <Text className="text-gray-300 text-center font-bold text-lg">Get In Touch</Text>
    </TouchableOpacity>
    
    {/* Bottom Social Icons */}
    <View className="items-center mt-20">
      <View className="flex flex-row">
        {/* GitHub */}
        <TouchableOpacity onPress={() => Linking.openURL('https://github.com/')}>
          <View className="w-16 h-16 rounded-full border border-gray-600 flex justify-center items-center mx-3">
            <Feather name="github" size={28} color="#9ca3af" />
          </View>
        </TouchableOpacity>

        {/* LinkedIn */}
        <TouchableOpacity onPress={() => Linking.openURL('https://linkedin.com/')}>
          <View className="w-16 h-16 rounded-full border border-gray-600 flex justify-center items-center mx-3">
            <Entypo name="linkedin" size={28} color="#9ca3af" />
          </View>
        </TouchableOpacity>

        {/* Mail */}
        <TouchableOpacity onPress={() => Linking.openURL('mailto:your@email.com')}>
          <View className="w-16 h-16 rounded-full border border-gray-600 flex justify-center items-center mx-3">
            <MaterialCommunityIcons name="email-outline" size={28} color="#9ca3af" />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  </View>
);
