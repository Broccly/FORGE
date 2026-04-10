import React, {useState} from 'react';
import {ScrollView, View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {Colors} from '../theme/colors';
import TodayHeader from '../components/today/TodayHeader';
import HabitBucket from '../components/today/HabitBucket';
import AddHabitForm from '../components/today/AddHabitForm';
import InfoBox from '../components/common/InfoBox';
import {useTodayHabits} from '../hooks/useTodayHabits';
import {Habit} from '../store/types';

export default function TodayScreen() {
  const groups = useTodayHabits();
  const [editMode, setEditMode] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);

  function handleEditHabit(habit: Habit) {
    setEditingHabit(habit);
    setShowAdd(false);
  }

  function handleFormDone() {
    setShowAdd(false);
    setEditingHabit(null);
  }

  function toggleEditMode() {
    setEditMode(m => !m);
    setShowAdd(false);
    setEditingHabit(null);
  }

  return (
    <View style={styles.flex}>
      <TodayHeader />
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>

        <View style={styles.editToggleRow}>
          <TouchableOpacity onPress={toggleEditMode} style={styles.editToggleBtn}>
            <Text style={[styles.editToggleText, editMode && styles.editToggleActive]}>
              {editMode ? 'Done editing' : 'Edit habits'}
            </Text>
          </TouchableOpacity>
        </View>

        {groups.map(group => (
          <HabitBucket
            key={group.bucketId}
            group={group}
            editMode={editMode}
            onEditHabit={handleEditHabit}
          />
        ))}

        {editingHabit && (
          <AddHabitForm
            editingHabit={editingHabit}
            onDone={handleFormDone}
            onCancel={handleFormDone}
          />
        )}

        {!editingHabit && (showAdd ? (
          <AddHabitForm onDone={handleFormDone} onCancel={handleFormDone} />
        ) : (
          <TouchableOpacity style={styles.addGhost} onPress={() => { setShowAdd(true); setEditMode(false); }}>
            <Text style={styles.addGhostText}>+ Add habit</Text>
          </TouchableOpacity>
        ))}

        <InfoBox title="Daily schedule">
          {'6:30 PM – Python 30 min · 7:00 PM – Core study 90 min · 8:00 PM – Problems 30 min'}
        </InfoBox>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  content: {
    padding: 14,
    paddingHorizontal: 16,
  },
  editToggleRow: {
    alignItems: 'flex-end',
    marginBottom: 10,
  },
  editToggleBtn: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.borderEmphasis,
  },
  editToggleText: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  editToggleActive: {
    color: Colors.blue,
  },
  addGhost: {
    width: '100%',
    padding: 11,
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.borderEmphasis,
    alignItems: 'center',
    marginBottom: 12,
  },
  addGhostText: {
    color: Colors.textSecondary,
    fontSize: 13,
  },
});
