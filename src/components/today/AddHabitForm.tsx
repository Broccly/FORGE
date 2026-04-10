import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {Colors} from '../../theme/colors';
import {BUCKETS, BucketId} from '../../data/habits';
import {useAppState} from '../../hooks/useAppState';
import {today} from '../../utils/dateUtils';
import {Habit} from '../../store/types';

interface Props {
  editingHabit?: Habit; // if provided, we're editing
  onDone: () => void;
  onCancel: () => void;
}

export default function AddHabitForm({editingHabit, onDone, onCancel}: Props) {
  const {dispatch} = useAppState();
  const [label, setLabel] = useState(editingHabit?.label ?? '');
  const [sub, setSub] = useState(editingHabit?.sub ?? '');
  const [bucketId, setBucketId] = useState<BucketId>(editingHabit?.bucketId ?? 'study');
  const [showPicker, setShowPicker] = useState(false);

  const selectedBucket = BUCKETS.find(b => b.id === bucketId)!;
  const isEditing = !!editingHabit;

  const save = () => {
    if (!label.trim()) return;
    if (isEditing) {
      dispatch({
        type: 'EDIT_HABIT',
        id: editingHabit.id,
        label: label.trim(),
        sub: sub.trim(),
        bucketId,
      });
    } else {
      dispatch({
        type: 'ADD_HABIT',
        habit: {
          id: 'c_' + Date.now(),
          label: label.trim(),
          sub: sub.trim() || 'Custom',
          bucketId,
        },
      });
    }
    onDone();
  };

  return (
    <View style={styles.box}>
      <Text style={styles.title}>{isEditing ? 'Edit habit' : 'Add habit'}</Text>
      <TextInput
        style={styles.input}
        value={label}
        onChangeText={setLabel}
        placeholder="e.g. Study C++ 30 min..."
        placeholderTextColor={Colors.textMuted}
        autoFocus
        returnKeyType="next"
      />
      <TextInput
        style={styles.input}
        value={sub}
        onChangeText={setSub}
        placeholder="Description (optional)"
        placeholderTextColor={Colors.textMuted}
        returnKeyType="done"
        onSubmitEditing={save}
      />

      <TouchableOpacity style={styles.select} onPress={() => setShowPicker(true)}>
        <View style={[styles.selectDot, {backgroundColor: selectedBucket.color}]} />
        <Text style={styles.selectText}>{selectedBucket.label}</Text>
        <Text style={styles.selectArrow}>▾</Text>
      </TouchableOpacity>

      <View style={styles.btns}>
        <TouchableOpacity style={styles.btnPrimary} onPress={save}>
          <Text style={styles.btnPrimaryText}>{isEditing ? 'Save' : 'Add habit'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnCancel} onPress={onCancel}>
          <Text style={styles.btnCancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={showPicker} transparent animationType="fade" onRequestClose={() => setShowPicker(false)}>
        <TouchableOpacity style={styles.overlay} onPress={() => setShowPicker(false)} activeOpacity={1}>
          <View style={styles.pickerBox}>
            <FlatList
              data={BUCKETS}
              keyExtractor={b => b.id}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={[styles.pickerItem, item.id === bucketId && styles.pickerItemActive]}
                  onPress={() => {
                    setBucketId(item.id);
                    setShowPicker(false);
                  }}>
                  <View style={[styles.pickerDot, {backgroundColor: item.color}]} />
                  <Text style={[styles.pickerText, item.id === bucketId && {color: item.color}]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.borderEmphasis,
    backgroundColor: Colors.bgCard,
    marginBottom: 12,
  },
  title: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 10,
  },
  input: {
    width: '100%',
    marginBottom: 8,
    padding: 9,
    paddingHorizontal: 11,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: Colors.borderEmphasis,
    backgroundColor: Colors.bg,
    color: Colors.textPrimary,
    fontSize: 13,
  },
  select: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    width: '100%',
    marginBottom: 10,
    padding: 9,
    paddingHorizontal: 11,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: Colors.borderEmphasis,
    backgroundColor: Colors.bg,
  },
  selectDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  selectText: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: 13,
  },
  selectArrow: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  btns: {
    flexDirection: 'row',
    gap: 8,
  },
  btnPrimary: {
    flex: 1,
    padding: 9,
    borderRadius: 7,
    backgroundColor: Colors.blue,
    alignItems: 'center',
  },
  btnPrimaryText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  btnCancel: {
    flex: 1,
    padding: 9,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: Colors.borderEmphasis,
    alignItems: 'center',
  },
  btnCancelText: {
    color: Colors.textSecondary,
    fontSize: 13,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  pickerBox: {
    backgroundColor: Colors.bgCard,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.borderEmphasis,
    width: '100%',
    overflow: 'hidden',
  },
  pickerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  pickerItemActive: {
    backgroundColor: 'rgba(79,124,255,0.08)',
  },
  pickerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  pickerText: {
    color: Colors.textPrimary,
    fontSize: 14,
  },
});
