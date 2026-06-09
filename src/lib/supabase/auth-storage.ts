import 'react-native-url-polyfill/auto';

if (typeof localStorage === 'undefined') {
  require('expo-sqlite/localStorage/install');
}

export const authStorage = localStorage;
