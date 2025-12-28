import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Dimensions,
  StatusBar,
  Animated,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Svg, { Path, Circle, Defs, LinearGradient, Stop, G, Ellipse } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

// Types
interface Habit {
  id: string;
  name: string;
  type: 'good' | 'bad';
  category: 'prayer' | 'dhikr' | 'general' | 'bad';
  weight: number;
  completedDates: string[];
  icon: string;
}

interface DailyStats {
  date: string;
  goodScore: number;
  badScore: number;
  completedHabits: string[];
}

// Default habits
const defaultHabits: Habit[] = [
  { id: '1', name: 'صلاة الفجر', type: 'good', category: 'prayer', weight: 3, completedDates: [], icon: '🌅' },
  { id: '2', name: 'صلاة الظهر', type: 'good', category: 'prayer', weight: 3, completedDates: [], icon: '☀️' },
  { id: '3', name: 'صلاة العصر', type: 'good', category: 'prayer', weight: 3, completedDates: [], icon: '🌤' },
  { id: '4', name: 'صلاة المغرب', type: 'good', category: 'prayer', weight: 3, completedDates: [], icon: '🌅' },
  { id: '5', name: 'صلاة العشاء', type: 'good', category: 'prayer', weight: 3, completedDates: [], icon: '🌙' },
  { id: '6', name: 'أذكار الصباح', type: 'good', category: 'dhikr', weight: 2, completedDates: [], icon: '📿' },
  { id: '7', name: 'أذكار المساء', type: 'good', category: 'dhikr', weight: 2, completedDates: [], icon: '🤲' },
  { id: '8', name: 'قراءة القرآن', type: 'good', category: 'general', weight: 2, completedDates: [], icon: '📖' },
  { id: '9', name: 'صلة الرحم', type: 'good', category: 'general', weight: 1, completedDates: [], icon: '❤️' },
  { id: '10', name: 'إطلاق البصر', type: 'bad', category: 'bad', weight: 2, completedDates: [], icon: '👁' },
  { id: '11', name: 'كثرة النوم', type: 'bad', category: 'bad', weight: 1, completedDates: [], icon: '😴' },
  { id: '12', name: 'الكلام الفاحش', type: 'bad', category: 'bad', weight: 2, completedDates: [], icon: '🗣' },
];

// Tree Component
const TreeVisualization: React.FC<{ goodScore: number; badScore: number }> = ({ goodScore, badScore }) => {
  const totalScore = goodScore + badScore;
  const goodRatio = totalScore > 0 ? goodScore / totalScore : 0.5;
  
  // Tree grows based on good score, thorns grow based on bad score
  const treeHealth = Math.min(goodScore / 20, 1); // Max health at 20 good points
  const thornLevel = Math.min(badScore / 10, 1); // Max thorns at 10 bad points
  
  const treeColor = `rgb(${Math.round(34 + (1 - treeHealth) * 100)}, ${Math.round(139 + treeHealth * 60)}, ${Math.round(34 + treeHealth * 20)})`;
  const leafOpacity = 0.3 + treeHealth * 0.7;
  const fruitCount = Math.floor(treeHealth * 8);
  
  return (
    <View style={styles.treeContainer}>
      <Svg width={width * 0.9} height={300} viewBox="0 0 400 300">
        <Defs>
          <LinearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor={goodRatio > 0.5 ? "#87CEEB" : "#4a4a4a"} />
            <Stop offset="100%" stopColor={goodRatio > 0.5 ? "#E0F6FF" : "#2a2a2a"} />
          </LinearGradient>
          <LinearGradient id="groundGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor={goodRatio > 0.5 ? "#8B4513" : "#3d2817"} />
            <Stop offset="100%" stopColor={goodRatio > 0.5 ? "#654321" : "#2a1a0f"} />
          </LinearGradient>
          <LinearGradient id="trunkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor="#5D4037" />
            <Stop offset="50%" stopColor="#8B7355" />
            <Stop offset="100%" stopColor="#5D4037" />
          </LinearGradient>
        </Defs>
        
        {/* Background */}
        <Path d="M0,0 L400,0 L400,300 L0,300 Z" fill="url(#skyGrad)" />
        
        {/* Ground */}
        <Ellipse cx="200" cy="290" rx="200" ry="30" fill="url(#groundGrad)" />
        
        {/* Sun/Moon based on score */}
        {goodRatio > 0.5 ? (
          <G>
            <Circle cx="350" cy="50" r="30" fill="#FFD700" opacity={0.9} />
            <Circle cx="350" cy="50" r="35" fill="#FFD700" opacity={0.3} />
          </G>
        ) : (
          <G>
            <Circle cx="350" cy="50" r="25" fill="#C0C0C0" opacity={0.8} />
            <Circle cx="340" cy="45" r="20" fill="#4a4a4a" />
          </G>
        )}
        
        {/* Tree Trunk */}
        <Path
          d={`M180,280 
              Q175,250 178,220 
              Q180,190 185,160 
              Q188,140 190,120 
              L195,120 
              Q200,100 200,80
              L205,80
              Q205,100 210,120
              L215,120
              Q217,140 220,160
              Q225,190 227,220
              Q230,250 225,280
              Z`}
          fill="url(#trunkGrad)"
        />
        
        {/* Branches */}
        <Path d="M195,120 Q150,100 120,80" stroke="#5D4037" strokeWidth="8" fill="none" />
        <Path d="M210,120 Q250,95 290,75" stroke="#5D4037" strokeWidth="8" fill="none" />
        <Path d="M190,150 Q140,140 100,130" stroke="#5D4037" strokeWidth="6" fill="none" />
        <Path d="M215,150 Q260,135 310,125" stroke="#5D4037" strokeWidth="6" fill="none" />
        
        {/* Leaves/Foliage - grows with good deeds */}
        <G opacity={leafOpacity}>
          <Circle cx="200" cy="60" r={40 + treeHealth * 20} fill={treeColor} />
          <Circle cx="150" cy="80" r={30 + treeHealth * 15} fill={treeColor} />
          <Circle cx="250" cy="75" r={35 + treeHealth * 15} fill={treeColor} />
          <Circle cx="120" cy="110" r={25 + treeHealth * 10} fill={treeColor} />
          <Circle cx="280" cy="100" r={30 + treeHealth * 12} fill={treeColor} />
          <Circle cx="100" cy="140" r={20 + treeHealth * 8} fill={treeColor} />
          <Circle cx="300" cy="130" r={25 + treeHealth * 10} fill={treeColor} />
        </G>
        
        {/* Fruits - appear with high good score */}
        {[...Array(fruitCount)].map((_, i) => (
          <Circle
            key={i}
            cx={130 + (i % 4) * 50 + Math.random() * 20}
            cy={70 + Math.floor(i / 4) * 40 + Math.random() * 20}
            r={8}
            fill="#FF6B6B"
            opacity={0.9}
          />
        ))}
        
        {/* Thorns - grow with bad deeds */}
        {thornLevel > 0 && (
          <G opacity={thornLevel}>
            <Path d="M175,250 L165,235 L175,245" fill="#2a2a2a" stroke="#1a1a1a" strokeWidth="1" />
            <Path d="M230,240 L245,225 L230,235" fill="#2a2a2a" stroke="#1a1a1a" strokeWidth="1" />
            <Path d="M170,220 L155,200 L170,215" fill="#2a2a2a" stroke="#1a1a1a" strokeWidth="1" />
            <Path d="M235,215 L255,195 L235,210" fill="#2a2a2a" stroke="#1a1a1a" strokeWidth="1" />
            {thornLevel > 0.5 && (
              <>
                <Path d="M165,200 L145,175 L165,195" fill="#2a2a2a" stroke="#1a1a1a" strokeWidth="1" />
                <Path d="M240,195 L265,170 L240,190" fill="#2a2a2a" stroke="#1a1a1a" strokeWidth="1" />
              </>
            )}
          </G>
        )}
        
        {/* Wilting effect for high bad score */}
        {thornLevel > 0.7 && (
          <G>
            <Path d="M150,90 Q140,100 130,95" stroke="#3d3d3d" strokeWidth="3" fill="none" opacity={0.5} />
            <Path d="M250,85 Q265,95 275,88" stroke="#3d3d3d" strokeWidth="3" fill="none" opacity={0.5} />
          </G>
        )}
      </Svg>
      
      {/* Score Display */}
      <View style={styles.scoreContainer}>
        <View style={styles.scoreBox}>
          <Text style={styles.scoreIcon}>🌳</Text>
          <Text style={[styles.scoreText, { color: '#228B22' }]}>{goodScore}</Text>
          <Text style={styles.scoreLabel}>حسنات</Text>
        </View>
        <View style={styles.scoreBox}>
          <Text style={styles.scoreIcon}>🌵</Text>
          <Text style={[styles.scoreText, { color: '#8B0000' }]}>{badScore}</Text>
          <Text style={styles.scoreLabel}>سيئات</Text>
        </View>
      </View>
    </View>
  );
};

// Habit Item Component
const HabitItem: React.FC<{
  habit: Habit;
  isCompleted: boolean;
  onToggle: () => void;
  onDelete: () => void;
}> = ({ habit, isCompleted, onToggle, onDelete }) => {
  const isGood = habit.type === 'good';
  
  return (
    <TouchableOpacity
      style={[
        styles.habitItem,
        isCompleted && (isGood ? styles.habitCompletedGood : styles.habitCompletedBad),
      ]}
      onPress={onToggle}
      onLongPress={onDelete}
    >
      <View style={styles.habitLeft}>
        <Text style={styles.habitIcon}>{habit.icon}</Text>
        <View>
          <Text style={[styles.habitName, isCompleted && styles.habitNameCompleted]}>
            {habit.name}
          </Text>
          <Text style={styles.habitWeight}>
            {habit.category === 'prayer' ? '⭐ فريضة' : 
             habit.category === 'dhikr' ? '📿 ذكر' : 
             habit.type === 'bad' ? '⚠️ تجنب' : '✨ عادة'}
          </Text>
        </View>
      </View>
      <View style={[
        styles.habitCheck,
        isCompleted && (isGood ? styles.habitCheckGood : styles.habitCheckBad)
      ]}>
        {isCompleted && <Text style={styles.checkMark}>✓</Text>}
      </View>
    </TouchableOpacity>
  );
};

// Stats Component
const StatsView: React.FC<{ habits: Habit[]; stats: DailyStats[] }> = ({ habits, stats }) => {
  const last7Days = stats.slice(-7);
  const totalGood = last7Days.reduce((sum, day) => sum + day.goodScore, 0);
  const totalBad = last7Days.reduce((sum, day) => sum + day.badScore, 0);
  
  const goodHabits = habits.filter(h => h.type === 'good');
  const badHabits = habits.filter(h => h.type === 'bad');
  
  const bestHabit = goodHabits.reduce((best, habit) => 
    habit.completedDates.length > (best?.completedDates.length || 0) ? habit : best
  , goodHabits[0]);
  
  return (
    <View style={styles.statsContainer}>
      <Text style={styles.statsTitle}>📊 إحصائيات الأسبوع</Text>
      
      <View style={styles.statsGrid}>
        <View style={[styles.statCard, { backgroundColor: '#E8F5E9' }]}>
          <Text style={styles.statNumber}>{totalGood}</Text>
          <Text style={styles.statLabel}>حسنات</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#FFEBEE' }]}>
          <Text style={styles.statNumber}>{totalBad}</Text>
          <Text style={styles.statLabel}>سيئات</Text>
        </View>
      </View>
      
      <View style={styles.statsRow}>
        <Text style={styles.statsSubtitle}>🏆 أفضل عادة</Text>
        <Text style={styles.statsValue}>
          {bestHabit ? `${bestHabit.icon} ${bestHabit.name}` : 'لا توجد بيانات'}
        </Text>
      </View>
      
      <View style={styles.statsRow}>
        <Text style={styles.statsSubtitle}>📈 معدل الإنجاز</Text>
        <Text style={styles.statsValue}>
          {last7Days.length > 0 
            ? `${Math.round((totalGood / (totalGood + totalBad || 1)) * 100)}%`
            : '0%'}
        </Text>
      </View>
      
      {/* Weekly Chart */}
      <View style={styles.weeklyChart}>
        <Text style={styles.chartTitle}>آخر 7 أيام</Text>
        <View style={styles.chartBars}>
          {last7Days.map((day, index) => {
            const maxScore = Math.max(day.goodScore, day.badScore, 1);
            const goodHeight = (day.goodScore / maxScore) * 60;
            const badHeight = (day.badScore / maxScore) * 60;
            
            return (
              <View key={index} style={styles.chartDay}>
                <View style={styles.barContainer}>
                  <View style={[styles.bar, styles.goodBar, { height: goodHeight }]} />
                  <View style={[styles.bar, styles.badBar, { height: badHeight }]} />
                </View>
                <Text style={styles.dayLabel}>
                  {new Date(day.date).toLocaleDateString('ar-SA', { weekday: 'short' })}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
};

// Main App Component
export default function App() {
  const [habits, setHabits] = useState<Habit[]>(defaultHabits);
  const [stats, setStats] = useState<DailyStats[]>([]);
  const [activeTab, setActiveTab] = useState<'home' | 'good' | 'bad' | 'stats'>('home');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitType, setNewHabitType] = useState<'good' | 'bad'>('good');
  
  const today = new Date().toISOString().split('T')[0];
  
  // Load data from AsyncStorage
  useEffect(() => {
    loadData();
  }, []);
  
  const loadData = async () => {
    try {
      const savedHabits = await AsyncStorage.getItem('habits');
      const savedStats = await AsyncStorage.getItem('stats');
      
      if (savedHabits) setHabits(JSON.parse(savedHabits));
      if (savedStats) setStats(JSON.parse(savedStats));
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };
  
  const saveData = async (newHabits: Habit[], newStats: DailyStats[]) => {
    try {
      await AsyncStorage.setItem('habits', JSON.stringify(newHabits));
      await AsyncStorage.setItem('stats', JSON.stringify(newStats));
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };
  
  const toggleHabit = useCallback((habitId: string) => {
    setHabits(prevHabits => {
      const newHabits = prevHabits.map(habit => {
        if (habit.id !== habitId) return habit;
        
        const isCompleted = habit.completedDates.includes(today);
        const newCompletedDates = isCompleted
          ? habit.completedDates.filter(d => d !== today)
          : [...habit.completedDates, today];
        
        return { ...habit, completedDates: newCompletedDates };
      });
      
      // Update stats
      const todayStats = calculateTodayStats(newHabits);
      setStats(prevStats => {
        const filteredStats = prevStats.filter(s => s.date !== today);
        const newStats = [...filteredStats, todayStats];
        saveData(newHabits, newStats);
        return newStats;
      });
      
      return newHabits;
    });
  }, [today]);
  
  const calculateTodayStats = (habitsList: Habit[]): DailyStats => {
    let goodScore = 0;
    let badScore = 0;
    const completedHabits: string[] = [];
    
    habitsList.forEach(habit => {
      if (habit.completedDates.includes(today)) {
        completedHabits.push(habit.id);
        if (habit.type === 'good') {
          goodScore += habit.weight;
        } else {
          badScore += habit.weight;
        }
      }
    });
    
    return { date: today, goodScore, badScore, completedHabits };
  };
  
  const addHabit = () => {
    if (!newHabitName.trim()) return;
    
    const newHabit: Habit = {
      id: Date.now().toString(),
      name: newHabitName.trim(),
      type: newHabitType,
      category: newHabitType === 'good' ? 'general' : 'bad',
      weight: 1,
      completedDates: [],
      icon: newHabitType === 'good' ? '✨' : '⚠️',
    };
    
    const newHabits = [...habits, newHabit];
    setHabits(newHabits);
    saveData(newHabits, stats);
    setNewHabitName('');
    setShowAddModal(false);
  };
  
  const deleteHabit = (habitId: string) => {
    Alert.alert(
      'حذف العادة',
      'هل أنت متأكد من حذف هذه العادة؟',
      [
        { text: 'إلغاء', style: 'cancel' },
        {
          text: 'حذف',
          style: 'destructive',
          onPress: () => {
            const newHabits = habits.filter(h => h.id !== habitId);
            setHabits(newHabits);
            saveData(newHabits, stats);
          },
        },
      ]
    );
  };
  
  const todayGoodScore = habits
    .filter(h => h.type === 'good' && h.completedDates.includes(today))
    .reduce((sum, h) => sum + h.weight, 0);
  
  const todayBadScore = habits
    .filter(h => h.type === 'bad' && h.completedDates.includes(today))
    .reduce((sum, h) => sum + h.weight, 0);
  
  const goodHabits = habits.filter(h => h.type === 'good');
  const badHabits = habits.filter(h => h.type === 'bad');
  
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🌳 شجرة النور</Text>
        <Text style={styles.headerDate}>
          {new Date().toLocaleDateString('ar-SA', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </Text>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'home' && (
          <>
            <TreeVisualization goodScore={todayGoodScore} badScore={todayBadScore} />
            
            <View style={styles.quickActions}>
              <TouchableOpacity 
                style={[styles.quickBtn, { backgroundColor: '#E8F5E9' }]}
                onPress={() => setActiveTab('good')}
              >
                <Text style={styles.quickBtnIcon}>🌱</Text>
                <Text style={styles.quickBtnText}>العادات الحسنة</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.quickBtn, { backgroundColor: '#FFEBEE' }]}
                onPress={() => setActiveTab('bad')}
              >
                <Text style={styles.quickBtnIcon}>🌵</Text>
                <Text style={styles.quickBtnText}>العادات السيئة</Text>
              </TouchableOpacity>
            </View>
            
            {/* Today's Progress */}
            <View style={styles.todaySection}>
              <Text style={styles.sectionTitle}>📋 مهام اليوم</Text>
              {habits.slice(0, 5).map(habit => (
                <HabitItem
                  key={habit.id}
                  habit={habit}
                  isCompleted={habit.completedDates.includes(today)}
                  onToggle={() => toggleHabit(habit.id)}
                  onDelete={() => deleteHabit(habit.id)}
                />
              ))}
              {habits.length > 5 && (
                <Text style={styles.moreHabits}>
                  +{habits.length - 5} عادات أخرى
                </Text>
              )}
            </View>
          </>
        )}
        
        {activeTab === 'good' && (
          <View style={styles.habitsSection}>
            <Text style={styles.sectionTitle}>🌱 العادات الحسنة</Text>
            {goodHabits.map(habit => (
              <HabitItem
                key={habit.id}
                habit={habit}
                isCompleted={habit.completedDates.includes(today)}
                onToggle={() => toggleHabit(habit.id)}
                onDelete={() => deleteHabit(habit.id)}
              />
            ))}
          </View>
        )}
        
        {activeTab === 'bad' && (
          <View style={styles.habitsSection}>
            <Text style={styles.sectionTitle}>🌵 العادات السيئة للتخلص منها</Text>
            <Text style={styles.badNote}>
              ⚠️ اضغط على العادة عند الوقوع فيها للمحاسبة
            </Text>
            {badHabits.map(habit => (
              <HabitItem
                key={habit.id}
                habit={habit}
                isCompleted={habit.completedDates.includes(today)}
                onToggle={() => toggleHabit(habit.id)}
                onDelete={() => deleteHabit(habit.id)}
              />
            ))}
          </View>
        )}
        
        {activeTab === 'stats' && (
          <StatsView habits={habits} stats={stats} />
        )}
      </ScrollView>
      
      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'home' && styles.navItemActive]}
          onPress={() => setActiveTab('home')}
        >
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={[styles.navText, activeTab === 'home' && styles.navTextActive]}>الرئيسية</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'good' && styles.navItemActive]}
          onPress={() => setActiveTab('good')}
        >
          <Text style={styles.navIcon}>🌱</Text>
          <Text style={[styles.navText, activeTab === 'good' && styles.navTextActive]}>الحسنات</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => setShowAddModal(true)}
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'bad' && styles.navItemActive]}
          onPress={() => setActiveTab('bad')}
        >
          <Text style={styles.navIcon}>🌵</Text>
          <Text style={[styles.navText, activeTab === 'bad' && styles.navTextActive]}>السيئات</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'stats' && styles.navItemActive]}
          onPress={() => setActiveTab('stats')}
        >
          <Text style={styles.navIcon}>📊</Text>
          <Text style={[styles.navText, activeTab === 'stats' && styles.navTextActive]}>الإحصائيات</Text>
        </TouchableOpacity>
      </View>
      
      {/* Add Habit Modal */}
      <Modal
        visible={showAddModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowAddModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>➕ إضافة عادة جديدة</Text>
            
            <TextInput
              style={styles.input}
              placeholder="اسم العادة..."
              placeholderTextColor="#999"
              value={newHabitName}
              onChangeText={setNewHabitName}
              textAlign="right"
            />
            
            <View style={styles.typeSelector}>
              <TouchableOpacity
                style={[
                  styles.typeBtn,
                  newHabitType === 'good' && styles.typeBtnActiveGood
                ]}
                onPress={() => setNewHabitType('good')}
              >
                <Text style={styles.typeBtnIcon}>🌱</Text>
                <Text style={[
                  styles.typeBtnText,
                  newHabitType === 'good' && styles.typeBtnTextActive
                ]}>عادة حسنة</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.typeBtn,
                  newHabitType === 'bad' && styles.typeBtnActiveBad
                ]}
                onPress={() => setNewHabitType('bad')}
              >
                <Text style={styles.typeBtnIcon}>🌵</Text>
                <Text style={[
                  styles.typeBtnText,
                  newHabitType === 'bad' && styles.typeBtnTextActive
                ]}>عادة سيئة</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalBtn, styles.cancelBtn]}
                onPress={() => setShowAddModal(false)}
              >
                <Text style={styles.cancelBtnText}>إلغاء</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalBtn, styles.confirmBtn]}
                onPress={addHabit}
              >
                <Text style={styles.confirmBtnText}>إضافة</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5DC',
  },
  header: {
    backgroundColor: '#2E7D32',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  headerDate: {
    fontSize: 14,
    color: '#C8E6C9',
    textAlign: 'center',
    marginTop: 5,
  },
  content: {
    flex: 1,
    paddingHorizontal: 15,
  },
  treeContainer: {
    alignItems: 'center',
    marginVertical: 10,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  scoreContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 10,
  },
  scoreBox: {
    alignItems: 'center',
    padding: 10,
  },
  scoreIcon: {
    fontSize: 24,
  },
  scoreText: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  scoreLabel: {
    fontSize: 14,
    color: '#666',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 15,
  },
  quickBtn: {
    flex: 1,
    marginHorizontal: 5,
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  quickBtnIcon: {
    fontSize: 30,
  },
  quickBtnText: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 5,
    color: '#333',
  },
  todaySection: {
    marginBottom: 100,
  },
  habitsSection: {
    marginTop: 20,
    marginBottom: 100,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'right',
  },
  habitItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  habitCompletedGood: {
    backgroundColor: '#E8F5E9',
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  habitCompletedBad: {
    backgroundColor: '#FFEBEE',
    borderLeftWidth: 4,
    borderLeftColor: '#F44336',
  },
  habitLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  habitIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  habitName: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  habitNameCompleted: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  habitWeight: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  habitCheck: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  habitCheckGood: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  habitCheckBad: {
    backgroundColor: '#F44336',
    borderColor: '#F44336',
  },
  checkMark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  moreHabits: {
    textAlign: 'center',
    color: '#666',
    marginTop: 10,
    fontSize: 14,
  },
  badNote: {
    backgroundColor: '#FFF3E0',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
    textAlign: 'right',
    color: '#E65100',
    fontSize: 13,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingBottom: 25,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 10,
  },
  navItem: {
    alignItems: 'center',
    padding: 5,
  },
  navItemActive: {
    transform: [{ scale: 1.1 }],
  },
  navIcon: {
    fontSize: 22,
  },
  navText: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
  },
  navTextActive: {
    color: '#2E7D32',
    fontWeight: '600',
  },
  addButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2E7D32',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -30,
    shadowColor: '#2E7D32',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  addButtonText: {
    fontSize: 32,
    color: '#fff',
    lineHeight: 34,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 25,
    paddingBottom: 40,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  typeSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  typeBtn: {
    flex: 1,
    marginHorizontal: 5,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  typeBtnActiveGood: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4CAF50',
  },
  typeBtnActiveBad: {
    backgroundColor: '#FFEBEE',
    borderColor: '#F44336',
  },
  typeBtnIcon: {
    fontSize: 28,
    marginBottom: 5,
  },
  typeBtnText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  typeBtnTextActive: {
    color: '#333',
    fontWeight: '600',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalBtn: {
    flex: 1,
    marginHorizontal: 5,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelBtn: {
    backgroundColor: '#f5f5f5',
  },
  confirmBtn: {
    backgroundColor: '#2E7D32',
  },
  cancelBtnText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  confirmBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  statsContainer: {
    marginTop: 20,
    marginBottom: 100,
  },
  statsTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 5,
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#333',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  statsSubtitle: {
    fontSize: 16,
    color: '#666',
  },
  statsValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  weeklyChart: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginTop: 15,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 15,
  },
  chartBars: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 80,
  },
  chartDay: {
    alignItems: 'center',
  },
  barContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 60,
  },
  bar: {
    width: 12,
    marginHorizontal: 2,
    borderRadius: 6,
    minHeight: 4,
  },
  goodBar: {
    backgroundColor: '#4CAF50',
  },
  badBar: {
    backgroundColor: '#F44336',
  },
  dayLabel: {
    fontSize: 10,
    color: '#888',
    marginTop: 5,
  },
});
