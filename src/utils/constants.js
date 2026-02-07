export const API_ENDPOINTS = {
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  REGISTER: '/auth/register',
  REFRESH_TOKEN: '/auth/refresh',
  GET_PROFILE: '/user/profile',
  UPDATE_PROFILE: '/user/profile',
  GET_MEDICATIONS: '/medications',
  GET_VITALS: '/vitals',
  LOG_SYMPTOM: '/symptoms/log',
};

export const ASYNC_STORAGE_KEYS = {
  USER_TOKEN: '@user_token',
  USER_DATA: '@user_data',
  LAST_SYNC: '@last_sync',
};

export const HTTP_TIMEOUT = 10000;
