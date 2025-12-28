// src/constants/index.ts

import { Habit } from '../types';

export const COLORS = {
  primary: '#2E7D32',
  primaryLight: '#4CAF50',
  primaryDark: '#1B5E20',
  good: '#4CAF50',
  goodLight: '#E8F5E9',
  bad: '#D32F2F',
  badLight: '#FFEBEE',
  background: '#F5F5DC',
  card: '#FFFFFF',
  text: '#333333',
  textLight: '#666666',
  border: '#E0E0E0',
};

export const STORAGE_KEYS = {
  habits: 'habits',
  stats: 'stats',
  settings: 'settings',
};

export const DEFAULT_HABITS: Habit[] = [
  // الصلوات الخمس
  { id: '1', name: 'صلاة الفجر', type: 'good', category: 'prayer', weight: 3, completedDates: [], icon: '🌅' },
  { id: '2', name: 'صلاة الظهر', type: 'good', category: 'prayer', weight: 3, completedDates: [], icon: '☀️' },
  { id: '3', name: 'صلاة العصر', type: 'good', category: 'prayer', weight: 3, completedDates: [], icon: '🌤' },
  { id: '4', name: 'صلاة المغرب', type: 'good', category: 'prayer', weight: 3, completedDates: [], icon: '🌅' },
  { id: '5', name: 'صلاة العشاء', type: 'good', category: 'prayer', weight: 3, completedDates: [], icon: '🌙' },
  
  // الأذكار
  { id: '6', name: 'أذكار الصباح', type: 'good', category: 'dhikr', weight: 2, completedDates: [], icon: '📿' },
  { id: '7', name: 'أذكار المساء', type: 'good', category: 'dhikr', weight: 2, completedDates: [], icon: '🤲' },
  
  // عادات حسنة عامة
  { id: '8', name: 'قراءة القرآن', type: 'good', category: 'general', weight: 2, completedDates: [], icon: '📖' },
  { id: '9', name: 'صلة الرحم', type: 'good', category: 'general', weight: 1, completedDates: [], icon: '❤️' },
  { id: '10', name: 'الصدقة', type: 'good', category: 'general', weight: 2, completedDates: [], icon: '💝' },
  { id: '11', name: 'بر الوالدين', type: 'good', category: 'general', weight: 2, completedDates: [], icon: '👨‍👩‍👧' },
  
  // عادات سيئة
  { id: '12', name: 'إطلاق البصر', type: 'bad', category: 'bad', weight: 2, completedDates: [], icon: '👁' },
  { id: '13', name: 'كثرة النوم', type: 'bad', category: 'bad', weight: 1, completedDates: [], icon: '😴' },
  { id: '14', name: 'الكلام الفاحش', type: 'bad', category: 'bad', weight: 2, completedDates: [], icon: '🗣' },
  { id: '15', name: 'الغيبة', type: 'bad', category: 'bad', weight: 2, completedDates: [], icon: '👂' },
  { id: '16', name: 'إضاعة الوقت', type: 'bad', category: 'bad', weight: 1, completedDates: [], icon: '📱' },
];

export const HABIT_ICONS = {
  good: ['✨', '🌟', '⭐', '💫', '🎯', '📚', '💪', '🙏', '❤️', '🌸'],
  bad: ['⚠️', '❌', '🚫', '⛔', '💔', '😔', '🔴', '⚡'],
};

export const QUOTES = [
  {
    text: 'إِنَّ الْحَسَنَاتِ يُذْهِبْنَ السَّيِّئَاتِ',
    source: 'سورة هود - الآية 114',
  },
  {
    text: 'وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا',
    source: 'سورة الطلاق - الآية 2',
  },
  {
    text: 'فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ',
    source: 'سورة الزلزلة - الآية 7',
  },
  {
    text: 'إِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ',
    source: 'سورة التوبة - الآية 120',
  },
];
