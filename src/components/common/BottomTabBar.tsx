import React from 'react';
import {View, TouchableOpacity, Text, StyleSheet} from 'react-native';
import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Colors} from '../../theme/colors';
import Svg, {Path, Rect, Circle, Line} from 'react-native-svg';

function TodayIcon({color}: {color: string}) {
  return (
    <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
      <Circle cx="8" cy="8" r="6.5" stroke={color} strokeWidth="1.5" />
      <Path d="M8 5v3.5l2 1.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  );
}

function CalendarIcon({color}: {color: string}) {
  return (
    <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
      <Rect x="2" y="3" width="12" height="11" rx="2" stroke={color} strokeWidth="1.5" />
      <Path d="M2 7h12" stroke={color} strokeWidth="1.5" />
      <Path d="M5 2v2M11 2v2" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <Rect x="5" y="9.5" width="2" height="2" rx="0.5" fill={color} />
      <Rect x="9" y="9.5" width="2" height="2" rx="0.5" fill={color} />
    </Svg>
  );
}

function StudyIcon({color}: {color: string}) {
  return (
    <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
      <Path d="M3 2h7l3 3v9H3V2z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      <Path d="M10 2v3h3" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      <Path d="M5 7h6M5 10h4" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  );
}

function StatsIcon({color}: {color: string}) {
  return (
    <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
      <Rect x="2" y="9" width="3" height="5" rx="1" fill={color} />
      <Rect x="6.5" y="6" width="3" height="8" rx="1" fill={color} />
      <Rect x="11" y="3" width="3" height="11" rx="1" fill={color} />
    </Svg>
  );
}

const ICONS = [TodayIcon, CalendarIcon, StudyIcon, StatsIcon];

export default function BottomTabBar({state, descriptors, navigation}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, {paddingBottom: insets.bottom || 8}]}>
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];
        const label = options.tabBarLabel !== undefined
          ? options.tabBarLabel
          : options.title !== undefined
          ? options.title
          : route.name;

        const isFocused = state.index === index;
        const color = isFocused ? Colors.blue : Colors.textMuted;
        const Icon = ICONS[index];

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            style={[styles.tab, isFocused && styles.tabActive]}
            onPress={onPress}
            activeOpacity={0.7}>
            <Icon color={color} />
            <Text style={[styles.label, {color, fontWeight: isFocused ? '700' : '400'}]}>
              {label as string}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: Colors.bg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  tab: {
    flex: 1,
    paddingTop: 9,
    paddingBottom: 7,
    alignItems: 'center',
    gap: 2,
    borderTopWidth: 2,
    borderTopColor: 'transparent',
  },
  tabActive: {
    borderTopColor: Colors.blue,
  },
  label: {
    fontSize: 9,
    fontFamily: 'DMSans-Regular',
  },
});
