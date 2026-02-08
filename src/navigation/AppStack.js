import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import IntakeChatScreen from '../screens/intake/IntakeChatScreen';
import IntakeHistoryScreen from '../screens/intake/IntakeHistoryScreen';
import DashboardScreen from '../screens/rpm/DashboardScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function IntakeNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="IntakeChat" component={IntakeChatScreen} />
      <Stack.Screen name="IntakeHistory" component={IntakeHistoryScreen} />
    </Stack.Navigator>
  );
}

export default function AppStack() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Intake" component={IntakeNavigator} />
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
