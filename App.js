import * as React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { View, StyleSheet } from 'react-native';
import RootNavigator from './navigators/RootNavigator';
import LittleLemonHeader from './components/Header';

import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  console.log('Here');
  const [isLoading, setIsLoading] = React.useState(true);
  const [isOnboardingCompleted, setIsOnboardingComplete] =
    React.useState(false);

  React.useEffect(() => {
    async function getName() {
      const name = await AsyncStorage.getItem('name');
      console.log('name', name);
      if (name) {
        setIsOnboardingComplete(true);
      } else {
        setIsOnboardingComplete(false);
      }
      setIsLoading(false);
    }
    getName();
  }, [isOnboardingCompleted]);

  if (isLoading) {
    // We haven't finished reading from AsyncStorage yet
    return <></>;
    //<SplashScreen />;
  }

  return (
    <NavigationContainer>
      <>
        <View style={styles.headerContainer}>
          <LittleLemonHeader isLoggedIn={isOnboardingCompleted}/>
        </View>
        <View style={styles.contentContainer}>
          <RootNavigator isOnboardingCompleted={isOnboardingCompleted} setIsOnboardingComplete={setIsOnboardingComplete} />
        </View>
      </>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    height: '10%',
  },
  contentContainer: {
    height: '90%',
  },
  footerContainer: { backgroundColor: '#333333' },
});
