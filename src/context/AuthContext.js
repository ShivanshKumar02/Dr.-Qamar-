import React, { createContext, useReducer, useCallback } from 'react';
import * as authService from '../services/auth';

export const AuthContext = createContext();

const initialState = {
  isLoading: true,
  isSignout: false,
  userToken: null,
  user: null,
  error: null,
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'RESTORE_TOKEN':
      return {
        ...state,
        userToken: action.payload.token,
        user: action.payload.user,
        isLoading: false,
      };
    case 'SIGN_IN':
      return {
        ...state,
        isSignout: false,
        userToken: action.payload.token,
        user: action.payload.user,
      };
    case 'SIGN_OUT':
      return {
        ...state,
        isSignout: true,
        userToken: null,
        user: null,
      };
    case 'SIGN_UP':
      return {
        ...state,
        isSignout: false,
        userToken: action.payload.token,
        user: action.payload.user,
      };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
      };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const authContext = {
    state,
    signIn: useCallback(async (email, password) => {
      try {
        const result = await authService.login(email, password);
        dispatch({
          type: 'SIGN_IN',
          payload: { token: result.token, user: result.user },
        });
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error });
      }
    }, []),
    signOut: useCallback(async () => {
      try {
        await authService.logout();
        dispatch({ type: 'SIGN_OUT' });
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error });
      }
    }, []),
    signUp: useCallback(async (userData) => {
      try {
        const result = await authService.register(userData);
        dispatch({
          type: 'SIGN_UP',
          payload: { token: result.token, user: result.user },
        });
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error });
      }
    }, []),
  };

  return (
    <AuthContext.Provider value={authContext}>{children}</AuthContext.Provider>
  );
};
