// src/components/StatsView.tsx

import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Habit, DailyStats } from '../types';
import { COLORS } from '../constants';

interface StatsViewProps {
  habits: Habit[];
  stats: DailyStats[];
}

const StatsView: React.FC<StatsViewProps> = ({ habits, stats }) => {
  const weeklyData = useMemo(() => {
    const last7Days: { date: string; dayName: string; good: number; bad: number }[] = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const dayName = date.toLocaleDateString('ar-SA', { weekday: 'short' });
      
      const dayStat = stats.find(s => s.date === dateStr);
      last7Days.push({
        date: dateStr,
        dayName,
        good: dayStat?.goodScore || 0,
        bad: dayStat?.badScore || 0,
      });
    }
    
    return last7Days;
  }, [stats]);

  const totalGood = weeklyData.reduce((sum, day) => sum + day.good, 0);
  const totalBad = weeklyData.reduce((sum, day) => sum + day.bad, 0);
  const completionRate = totalGood + totalBad > 0 
    ? Math.round((totalGood / (totalGood + totalBad)) * 100) 
    : 0;

  const bestHabit = useMemo(() => {
    const goodHabits = habits.filter(h => h.type === 'good');
    if (goodHabits.length === 0) return null;
    
    return goodHabits.reduce((best, habit) => 
      habit.completedDates.length > (best?.completedDates.length || 0) ? habit : best
    , goodHabits[0]);
  }, [habits]);

  const maxScore = useMemo(() => {
    return Math.max(...weeklyData.map(d => Math.max(d.good, d.bad)), 1);
  }, [weeklyData]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 إحصائيات الأسبوع</Text>

      {/* Summary Cards */}
      <View style={styles.summaryGrid}>
        <View style={[styles.summaryCard, styles.goodCard]}>
          <Text style={styles.summaryNumber}>{totalGood}</Text>
          <Text style={styles.summaryLabel}>حسنات</Text>
        </View>
        <View style={[styles.summaryCard, styles.badCard]}>
          <Text style={styles.summaryNumber}>{totalBad}</Text>
          <Text style={styles.summaryLabel}>سيئات</Text>
        </View>
      </View>

      {/* Stats Rows */}
      <View style={styles.statsRow}>
        <Text style={styles.statsLabel}>🏆 أفضل عادة</Text>
        <Text style={styles.statsValue}>
          {bestHabit ? `${bestHabit.icon} ${bestHabit.name}` : 'لا توجد بيانات'}
        </Text>
      </View>

      <View style={styles.statsRow}>
        <Text style={styles.statsLabel}>📈 معدل الإنجاز</Text>
        <Text style={[
          styles.statsValue,
          completionRate >= 70 ? styles.goodText : 
          completionRate >= 40 ? styles.warningText : styles.badText
        ]}>
          {completionRate}%
        </Text>
      </View>

      <View style={styles.statsRow}>
        <Text style={styles.statsLabel}>📅 أيام متتالية</Text>
        <Text style={styles.statsValue}>
          {calculateStreak(stats)} يوم
        </Text>
      </View>

      {/* Weekly Chart */}
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>آخر 7 أيام</Text>
        
        <View style={styles.chartBars}>
          {weeklyData.map((day, index) => (
            <View key={index} style={styles.dayColumn}>
              <View style={styles.barContainer}>
                <View 
                  style={[
                    styles.bar, 
                    styles.goodBar, 
                    { height: (day.good / maxScore) * 70 }
                  ]} 
                />
                <View 
                  style={[
                    styles.bar, 
                    styles.badBar, 
                    { height: (day.bad / maxScore) * 70 }
                  ]} 
                />
              </View>
              <Text style={styles.dayLabel}>{day.dayName}</Text>
            </View>
          ))}
        </View>

        {/* Legend */}
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: COLORS.good }]} />
            <Text style={styles.legendText}>حسنات</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: COLORS.bad }]} />
            <Text style={styles.legendText}>سيئات</Text>
          </View>
        </View>
      </View>

      {/* Motivational Message */}
      <View style={styles.motivationBox}>
        <Text style={styles.motivationText}>
          {getMotivationalMessage(completionRate)}
        </Text>
      </View>
    </View>
  );
};

// Helper functions
const calculateStreak = (stats: DailyStats[]): number => {
  let streak = 0;
  const today = new Date();
  
  for (let i = 0; i < 30; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    const dayStat = stats.find(s => s.date === dateStr);
    if (dayStat && dayStat.goodScore > 0) {
      streak++;
    } else if (i > 0) {
      break;
    }
  }
  
  return streak;
};

const getMotivationalMessage = (rate: number): string => {
  if (rate >= 80) return '🌟 ما شاء الله! أداء ممتاز، استمر!';
  if (rate >= 60) return '💪 أحسنت! أنت في الطريق الصحيح';
  if (rate >= 40) return '🌱 جيد، لكن يمكنك أن تكون أفضل';
  if (rate >= 20) return '⚡ لا تستسلم، كل يوم فرصة جديدة';
  return '🤲 ابدأ من جديد، الله غفور رحيم';
};

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 20,
  },
  summaryGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  summaryCard: {
    flex: 1,
    padding: 25,
    borderRadius: 18,
    alignItems: 'center',
  },
  goodCard: {
    backgroundColor: COLORS.goodLight,
  },
  badCard: {
    backgroundColor: COLORS.badLight,
  },
  summaryNumber: {
    fontSize: 42,
    fontWeight: '800',
    color: COLORS.text,
  },
  summaryLabel: {
    fontSize: 15,
    color: COLORS.textLight,
    marginTop: 5,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    padding: 16,
    borderRadius: 14,
    marginBottom: 10,
  },
  statsLabel: {
    fontSize: 15,
    color: COLORS.textLight,
  },
  statsValue: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  goodText: {
    color: COLORS.good,
  },
  warningText: {
    color: '#FF9800',
  },
  badText: {
    color: COLORS.bad,
  },
  chartContainer: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 20,
    marginTop: 10,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 20,
  },
  chartBars: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 100,
  },
  dayColumn: {
    alignItems: 'center',
  },
  barContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
    height: 80,
  },
  bar: {
    width: 14,
    borderRadius: 7,
    minHeight: 4,
  },
  goodBar: {
    backgroundColor: COLORS.good,
  },
  badBar: {
    backgroundColor: COLORS.bad,
  },
  dayLabel: {
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: 8,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 25,
    marginTop: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  motivationBox: {
    backgroundColor: COLORS.goodLight,
    padding: 18,
    borderRadius: 16,
    marginTop: 20,
    alignItems: 'center',
  },
  motivationText: {
    fontSize: 16,
    color: COLORS.primaryDark,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default StatsView;
