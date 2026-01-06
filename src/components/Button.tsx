import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';

interface ButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  style?: ViewStyle;
  variant?: 'primary' | 'secondary' | 'glass';
}

export const Button: React.FC<ButtonProps> = ({ title, onPress, loading, style, variant = 'primary' }) => {
  const getColors = () => {
    if (variant === 'secondary') return [colors.secondary, '#FF69B4'];
    if (variant === 'glass') return [colors.glass.background, colors.glass.background];
    return [colors.primary, '#9370DB'];
  };

  return (
    <TouchableOpacity onPress={onPress} disabled={loading} style={[styles.wrapper, style]}>
      <LinearGradient
        colors={getColors() as any}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.container}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.text}>{title}</Text>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 12,
    overflow: 'hidden',
    width: '100%',
  },
  container: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
