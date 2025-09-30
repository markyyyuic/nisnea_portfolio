import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HeroSection } from '@/components/PortfolioComponents/HeroSection';
import { AboutSection } from '@/components/PortfolioComponents/AboutSection';
import { SkillsSection } from '@/components/PortfolioComponents/SkillSection';
import { ProjectsSection } from '@/components/PortfolioComponents/ProjectSection';
import { GithubActivity } from '@/components/PortfolioComponents/GithubActivity';
import { ContactSection } from '@/components/PortfolioComponents/ContactSection';

// --- Main App Component ---
export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-gray-900">
        <ScrollView>
            <HeroSection />
            <View className="divide-y divide-gray-800">
                <AboutSection />
                <SkillsSection />
                <ProjectsSection />
                <GithubActivity />
                <ContactSection/>
            </View>
        </ScrollView>
    </SafeAreaView>
  );
};

