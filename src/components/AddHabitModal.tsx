// src/components/AddHabitModal.tsx

import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { COLORS, HABIT_ICONS } from '../constants';

interface AddHabitModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (name: string, type: 'good' | 'bad', icon: string) => void;
}

const AddHabitModal: React.FC<AddHabitModalProps> = ({
  visible,
  onClose,
  onAdd,
}) => {
  const [name, setName] = useState('');
  const [type, setType] = useState<'good' | 'bad'>('good');
  const [selectedIcon, setSelectedIcon] = useState('✨');

  const handleAdd = () => {
    if (name.trim()) {
      onAdd(name.trim(), type, selectedIcon);
      setName('');
      setType('good');
      setSelectedIcon('✨');
      onClose();
    }
  };

  const handleClose = () => {
    setName('');
    setType('good');
    setSelectedIcon('✨');
    onClose();
  };

  const icons = type === 'good' ? HABIT_ICONS.good : HABIT_ICONS.bad;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={handleClose}
        />
        
        <View style={styles.content}>
          <View style={styles.handle} />
          
          <Text style={styles.title}>➕ إضافة عادة جديدة</Text>

          <TextInput
            style={styles.input}
            placeholder="اسم العادة..."
            placeholderTextColor="#999"
            value={name}
            onChangeText={setName}
            textAlign="right"
            autoFocus
          />

          {/* Type Selector */}
          <View style={styles.typeSelector}>
            <TouchableOpacity
              style={[
                styles.typeBtn,
                type === 'good' && styles.typeBtnActiveGood,
              ]}
              onPress={() => {
                setType('good');
                setSelectedIcon('✨');
              }}
            >
              <Text style={styles.typeBtnIcon}>🌱</Text>
              <Text
                style={[
                  styles.typeBtnText,
                  type === 'good' && styles.typeBtnTextActive,
                ]}
              >
                عادة حسنة
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.typeBtn,
                type === 'bad' && styles.typeBtnActiveBad,
              ]}
              onPress={() => {
                setType('bad');
                setSelectedIcon('⚠️');
              }}
            >
              <Text style={styles.typeBtnIcon}>🌵</Text>
              <Text
                style={[
                  styles.typeBtnText,
                  type === 'bad' && styles.typeBtnTextActive,
                ]}
              >
                عادة سيئة
              </Text>
            </TouchableOpacity>
          </View>

          {/* Icon Selector */}
          <Text style={styles.iconLabel}>اختر رمزاً:</Text>
          <View style={styles.iconGrid}>
            {icons.map((icon, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.iconBtn,
                  selectedIcon === icon && styles.iconBtnActive,
                ]}
                onPress={() => setSelectedIcon(icon)}
              >
                <Text style={styles.iconText}>{icon}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Action Buttons */}
          <View style={styles.buttons}>
            <TouchableOpacity style={styles.cancelBtn} onPress={handleClose}>
              <Text style={styles.cancelBtnText}>إلغاء</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.addBtn, !name.trim() && styles.addBtnDisabled]}
              onPress={handleAdd}
              disabled={!name.trim()}
            >
              <Text style={styles.addBtnText}>إضافة</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  content: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
    paddingBottom: 40,
  },
  handle: {
    width: 40,
    height: 5,
    backgroundColor: COLORS.border,
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 14,
    padding: 16,
    fontSize: 16,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  typeSelector: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  typeBtn: {
    flex: 1,
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderWidth: 3,
    borderColor: COLORS.border,
  },
  typeBtnActiveGood: {
    backgroundColor: COLORS.goodLight,
    borderColor: COLORS.good,
  },
  typeBtnActiveBad: {
    backgroundColor: COLORS.badLight,
    borderColor: COLORS.bad,
  },
  typeBtnIcon: {
    fontSize: 30,
    marginBottom: 6,
  },
  typeBtnText: {
    fontSize: 14,
    color: COLORS.textLight,
    fontWeight: '600',
  },
  typeBtnTextActive: {
    color: COLORS.text,
  },
  iconLabel: {
    fontSize: 14,
    color: COLORS.textLight,
    marginBottom: 10,
    textAlign: 'right',
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 25,
  },
  iconBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  iconBtnActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.goodLight,
  },
  iconText: {
    fontSize: 24,
  },
  buttons: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelBtn: {
    flex: 1,
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
  },
  cancelBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textLight,
  },
  addBtn: {
    flex: 1,
    padding: 16,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
  },
  addBtnDisabled: {
    opacity: 0.5,
  },
  addBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});

export default AddHabitModal;
