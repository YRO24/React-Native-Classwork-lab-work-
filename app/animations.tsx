import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
} from 'react-native-reanimated';

export default function AnimationsScreen() {
  const navigation = useNavigation();
  const [active, setActive] = useState(false);

  // Shared values for three animations
  const opacity = useSharedValue(1);
  const scale = useSharedValue(1);
  const translateY = useSharedValue(0);

  const handleAnimate = () => {
    if (active) {
      // Reset to original
      opacity.value = withTiming(1, { duration: 600 });
      scale.value = withSpring(1);
      translateY.value = withSpring(0);
    } else {
      // Animate
      opacity.value = withTiming(0.2, { duration: 600 });
      scale.value = withSpring(1.5);
      translateY.value = withSpring(-120);
    }
    setActive(!active);
  };

  // Animated style: Fade
  const fadeStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  // Animated style: Scale
  const scaleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  // Animated style: Slide
  const slideStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Animations</Text>
        <View style={{ width: 60 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Reanimated Animations</Text>

        <View style={styles.shapesRow}>
          {/* Shape 1: Fade */}
          <View style={styles.shapeWrapper}>
            <Animated.View style={[styles.box, styles.fadeBox, fadeStyle]} />
            <Text style={styles.label}>Fade</Text>
          </View>

          {/* Shape 2: Scale */}
          <View style={styles.shapeWrapper}>
            <Animated.View style={[styles.box, styles.scaleBox, scaleStyle]} />
            <Text style={styles.label}>Scale</Text>
          </View>

          {/* Shape 3: Slide */}
          <View style={styles.shapeWrapper}>
            <Animated.View style={[styles.box, styles.slideBox, slideStyle]} />
            <Text style={styles.label}>Slide</Text>
          </View>
        </View>

        <Pressable style={styles.button} onPress={handleAnimate}>
          <Text style={styles.buttonText}>
            {active ? 'Reset' : 'Animate All'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#6C63FF',
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backBtn: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  backText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 60,
    color: '#333',
  },
  shapesRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 80,
  },
  shapeWrapper: {
    alignItems: 'center',
    gap: 12,
  },
  box: {
    width: 80,
    height: 80,
    borderRadius: 16,
  },
  fadeBox: {
    backgroundColor: '#FF6B6B',
  },
  scaleBox: {
    backgroundColor: '#4ECDC4',
  },
  slideBox: {
    backgroundColor: '#45B7D1',
  },
  label: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#6C63FF',
    paddingHorizontal: 40,
    paddingVertical: 14,
    borderRadius: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
