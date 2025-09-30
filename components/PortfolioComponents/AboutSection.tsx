import React from 'react';
import { View, Text } from 'react-native';

export const AboutSection = () => (
    <View className="px-6">
        <Text className="text-blue-400 font-bold tracking-widest uppercase mb-2">About Me</Text>
        <Text className="text-white text-3xl font-bold mb-6">
            Passionate about creating digital experiences
        </Text>
        <Text className="text-gray-400 text-base leading-relaxed mb-4">
            I'm a creative developer with over 5 years of experience in crafting exceptional digital products. My journey started with a curiosity for both design and code, which led me to pursue a unique blend of technical skills and a creative vision.
        </Text>
        <Text className="text-gray-400 text-base leading-relaxed">
           I specialize in building modern web applications that not only look stunning but also provide outstanding user experiences. Whether it’s a complex dashboard, an e-commerce platform, or a creative portfolio, I approach each project with attention to detail and a focus on quality.
        </Text>
    </View>
);

