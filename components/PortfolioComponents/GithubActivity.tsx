import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// --- Type definition for RepoStat props ---
type RepoStatProps = {
  iconName: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
  value: string | number;
};

// --- Repo type for API data ---
type Repo = {
  id: number;
  name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  language: string | null;
};

// --- Helper component for repository stats ---
const RepoStat = ({ iconName, value }: RepoStatProps) => (
  <View className="flex-row items-center mr-4">
    <MaterialCommunityIcons
      name={iconName}
      size={16}
      color="#9ca3af"
      style={{ marginRight: 4 }}
    />
    <Text className="text-gray-400 text-sm">{value}</Text>
  </View>
);

// --- Main GithubActivity Component ---
export const GithubActivity = () => {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch(
          'https://api.github.com/users/rence22/starred?per_page=5&sort=updated'
        );

        if (!response.ok) {
          throw new Error(`GitHub API error: ${response.status}`);
        }

        const data = await response.json();

        if (Array.isArray(data)) {
          setRepos(data);
        } else {
          throw new Error('Unexpected API response format');
        }
      } catch (err: any) {
        console.error('Error fetching repos:', err);
        setError(err.message || 'Failed to fetch repositories');
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color="#60a5fa" />
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 justify-center items-center px-6">
        <Text className="text-red-400 text-center mb-4">
          Error: {error}
        </Text>
        <Text className="text-gray-400 text-center">
          GitHub API may be rate-limiting requests. Try again later.
        </Text>
      </View>
    );
  }

  if (repos.length === 0) {
    return (
      <View className="flex-1 justify-center items-center px-6">
        <Text className="text-gray-400 text-center">
          No recent GitHub activity found.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView className="py-20 px-6">
      <Text className="text-white text-3xl font-bold mb-4">
        Recent GitHub Activity
      </Text>
      <Text className="text-gray-400 text-base mb-12">
        Check out my latest open-source contributions and experiments
      </Text>

      <View className="space-y-6">
        {repos.map((repo) => (
          <View key={repo.id} className="bg-gray-800 p-6 rounded-lg mb-4">
            <View className="flex-row justify-between items-start mb-2">
              <Text className="text-blue-400 font-bold text-xl">
                {repo.name}
              </Text>
              <MaterialCommunityIcons
                name="source-fork"
                size={20}
                color="#9ca3af"
              />
            </View>
            <Text className="text-gray-400 mb-6">
              {repo.description || 'No description available'}
            </Text>

            <View className="flex-row flex-wrap items-center">
              {repo.language && (
                <View className="flex-row items-center mr-4">
                  <View className="w-3 h-3 rounded-full bg-blue-500 mr-2" />
                  <Text className="text-gray-400 text-sm">
                    {repo.language}
                  </Text>
                </View>
              )}
              <RepoStat
                iconName="star-outline"
                value={repo.stargazers_count}
              />
              <RepoStat
                iconName="source-fork"
                value={repo.forks_count}
              />
              <RepoStat
                iconName="calendar-month-outline"
                value={new Date(repo.updated_at).toLocaleDateString('en-US', {
                  month: 'short',
                  year: 'numeric',
                })}
              />
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};
