import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthContext } from '../context/AuthContext';
import AuthStack from './AuthStack';
import AppStack from './AppStack';

export default function AppNavigator() {
  const { state } = useContext(AuthContext);

  return state.isLoading ? null : state.userToken == null ? <AuthStack /> : <AppStack />;
}
