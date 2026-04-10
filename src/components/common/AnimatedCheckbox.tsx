import React, {useEffect, useRef} from 'react';
import {Animated, TouchableOpacity, StyleSheet, Text} from 'react-native';
import {Colors} from '../../theme/colors';

interface Props {
  checked: boolean;
  color: string;
  onToggle: () => void;
  size?: number;
  round?: boolean;
}

export default function AnimatedCheckbox({checked, color, onToggle, size = 20, round = false}: Props) {
  const anim = useRef(new Animated.Value(checked ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: checked ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [checked, anim]);

  const bgColor = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ['transparent', color],
  });

  const borderColor = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.borderEmphasis, color],
  });

  const radius = round ? size / 2 : size * 0.25;

  return (
    <TouchableOpacity onPress={onToggle} activeOpacity={0.7}>
      <Animated.View
        style={[
          styles.box,
          {
            width: size,
            height: size,
            borderRadius: radius,
            backgroundColor: bgColor,
            borderColor,
          },
        ]}>
        {checked && (
          <Text style={[styles.check, {fontSize: size * 0.5}]}>✓</Text>
        )}
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: {
    color: '#fff',
    fontWeight: '800',
    lineHeight: undefined,
  },
});
