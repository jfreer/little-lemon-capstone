import AsyncStorage from '@react-native-async-storage/async-storage';

const setLoggedIn = async (value) => {
  try {
    await AsyncStorage.setItem('loggedIn', value);
  } catch (e) {
    // saving error
  }
};

const getLoggedIn = async () => {
  try {
    await AsyncStorage.getItem('loggedIn');
  } catch (e) {
    // saving error
  }
};