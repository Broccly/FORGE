import React from 'react';
import {StatusBar, View} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {AppProvider, useAppContext} from './src/store/context';
import BottomTabBar from './src/components/common/BottomTabBar';
import TodayScreen from './src/screens/TodayScreen';
import CalendarScreen from './src/screens/CalendarScreen';
import StudyScreen from './src/screens/StudyScreen';
import StatsScreen from './src/screens/StatsScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import {Colors} from './src/theme/colors';

const Tab = createBottomTabNavigator();

const NavTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: Colors.bg,
    card: Colors.bg,
    border: Colors.border,
    text: Colors.textPrimary,
  },
};

function AppContent() {
  const {state, initialized} = useAppContext();

  if (!initialized) {
    return <View style={{flex: 1, backgroundColor: Colors.bg}} />;
  }

  if (!state.userName) {
    return <OnboardingScreen />;
  }

  return (
    <NavigationContainer theme={NavTheme}>
      <Tab.Navigator
        tabBar={props => <BottomTabBar {...props} />}
        screenOptions={{headerShown: false}}>
        <Tab.Screen name="Today" component={TodayScreen} />
        <Tab.Screen name="Calendar" component={CalendarScreen} />
        <Tab.Screen name="Study" component={StudyScreen} />
        <Tab.Screen name="Stats" component={StatsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AppProvider>
      <SafeAreaProvider>
        <StatusBar barStyle="light-content" backgroundColor={Colors.bg} />
        <AppContent />
      </SafeAreaProvider>
    </AppProvider>
  );
}
