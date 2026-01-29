import * as React from 'react';
import { View, Pressable, StyleSheet, Image, Alert } from 'react-native';
import {useNavigation} from '@react-navigation/native';

export default function LittleLemonHeader({ isLoggedIn }) {
  const navigation = useNavigation();

    const gotToProfile = () => {
    navigation.navigate('Profile')
  }

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image style={styles.logo} source={require('../assets/Logo.png')} />
      </View>
      {isLoggedIn && <View style={styles.ppContainer}>
        <Pressable
          onPress={() => gotToProfile()}
        >
          <Image
            style={styles.profilePic}
            source={require('../assets/Profile.png')}
            
          />
        </Pressable>
      </View>
      }
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    paddingTop: 20,
    // paddingBottom: 20
    flexDirection: 'row',
  },
  logo: {
    minWidth: 185,
    height: 50,
    resizeMode: 'contain',
  },
  profilePic: {
    height: 50,
    width: 50,
    borderRadius: 45,
  },
  logoContainer: {
    flex: 0.85,
    alignItems: 'center',
  },
  ppContainer: {
    flex: 0.15,
  },
});
