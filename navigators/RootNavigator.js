import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/Home';
import OnboardingScreen from '../screens/Onboarding';
import ProfileScreen from '../screens/Profile';

const Stack = createNativeStackNavigator();

const RootNavigator = ({ isOnboardingCompleted, setIsOnboardingComplete }) => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      {isOnboardingCompleted ? (
        // Onboarding completed, user is signed in
        <>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen
            name="Profile"
            component={(props) => (
              <ProfileScreen
                {...props}
                setIsOnboardingComplete={setIsOnboardingComplete}
              />
            )}
          />
        </>

      ) : (
        // User is NOT signed in
        <Stack.Screen
          name="Onboarding"
          component={(props) => (
            <OnboardingScreen
              {...props}
              setIsOnboardingComplete={setIsOnboardingComplete}
            />
          )}
        />
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;
