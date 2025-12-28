// src/components/HabitItem.tsx

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Habit } from '../types';
import { COLORS } from '../constants';

interface HabitItemProps {
  habit: Habit;
  isCompleted: boolean;
  onToggle: () => void;
  onLongPress: () => void;
}

const HabitItem: React.FC<HabitItemProps> = ({
  habit,
  isCompleted,
  onToggle,
  onLongPress,
}) => {
  const isGood = habit.type === 'good';

  const getCategoryLabel = () => {
    switch (habit.category) {
      case 'prayer':
        return '⭐ فريضة';
      case 'dhikr':
        return '📿 ذكر';
      case 'bad':
        return '⚠️ تجنب';
      default:
        return '✨ عادة';
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        isCompleted && (isGood ? styles.completedGood : styles.completedBad),
      ]}
      onPress={onToggle}
      onLongPress={onLongPress}
      activeOpacity={0.7}
    >
      <View style={styles.leftSection}>
        <Text style={styles.icon}>{habit.icon}</Text>
        <View style={styles.textContainer}>
          <Text style={[styles.name, isCompleted && styles.nameCompleted]}>
            {habit.name}
          </Text>
          <Text style={styles.category}>{getCategoryLabel()}</Text>
        </View>
      </View>

      <View
        style={[
          styles.checkbox,
          isCompleted && (isGood ? styles.checkboxGood : styles.checkboxBad),
        ]}
      >
        {isCompleted && <Text style={styles.checkmark}>✓</Text>}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    padding: 16,
    borderRadius: 16,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    borderRightWidth: 4,
    borderRightColor: 'transparent',
  },
  completedGood: {
    backgroundColor: COLORS.goodLight,
    borderRightColor: COLORS.good,
  },
  completedBad: {
    backgroundColor: COLORS.badLight,
    borderRightColor: COLORS.bad,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    fontSize: 28,
    marginRight: 14,
  },
  textContainer: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  nameCompleted: {
    textDecorationLine: 'line-through',
    opacity: 0.7,
  },
  category: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 4,
  },
  checkbox: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 3,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.card,
  },
  checkboxGood: {
    backgroundColor: COLORS.good,
    borderColor: COLORS.good,
  },
  checkboxBad: {
    backgroundColor: COLORS.bad,
    borderColor: COLORS.bad,
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HabitItem;
