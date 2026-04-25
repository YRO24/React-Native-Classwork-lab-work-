/**
 * ToolCard Component - Button for Tooly dashboard
 * Minimal component for UI testing
 */

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface ToolCardProps {
  title: string;
  onPress: () => void;
  testID?: string;
}

export const ToolCard: React.FC<ToolCardProps> = ({ title, onPress, testID }) => {
  return (
    <Pressable onPress={onPress} testID={testID || 'tool-card'}>
      <View style={styles.card}>
        <Text style={styles.title}>{title}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    marginVertical: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
});
