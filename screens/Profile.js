import * as React from 'react';
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  Switch,
} from 'react-native';
import useUpdate from '../useUpdate';
import { useNavigation } from '@react-navigation/native';

import AsyncStorage from '@react-native-async-storage/async-storage';
const ProfileScreen = ({ setIsOnboardingComplete }) => {
  const navigation = useNavigation();
  const [preferences, setPreferences] = React.useState({
    orderStatuses: false,
    passwordChanges: false,
    specialOffers: false,
    newsletter: false,
  });

  const [name, setName] = React.useState('');
  const [lastName, setLastName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [phoneNo, setPhoneNo] = React.useState('');

  const logout = () => {
    AsyncStorage.clear();
    setIsOnboardingComplete(false);
    navigation.navigate('Onboarding');
  };

  const save = async () => {
    console.log('Next1', name);
    // Alert.alert("Thanks for subscribing, stay tuned!");
    await AsyncStorage.setItem('email', email || '');
    await AsyncStorage.setItem('name', name || '');
    await AsyncStorage.setItem('lastName', lastName || '');
    await AsyncStorage.setItem('phoneNo', phoneNo || '');
    const keyValues = Object.entries(preferences).map((entry) => {
        return [entry[0], String(entry[1])];
      });
      try {
        await AsyncStorage.multiSet(keyValues);
      } catch (e) {
        Alert.alert(`An error occurred: ${e.message}`);
    }

  };

  React.useEffect(() => {
    // Populating preferences from storage using AsyncStorage.multiGet
    (async () => {
      try {
        const values = await AsyncStorage.multiGet(Object.keys(preferences));
        const initialState = values.reduce((acc, curr) => {
          // Every item in the values array is itself an array with a string key and a stringified value, i.e ['pushNotifications', 'false']
          acc[curr[0]] = JSON.parse(curr[1]);
          return acc;
        }, {});
        setPreferences(initialState);

        const name = await AsyncStorage.getItem('name');
        const lastName = await AsyncStorage.getItem('lastName');
        const email = await AsyncStorage.getItem('email');
        const phoneNo = await AsyncStorage.getItem('phoneNo');

        setName(name);
        setLastName(lastName);
        setEmail(email);
        setPhoneNo(phoneNo);
      } catch (e) {
        Alert.alert(`An error occurred: ${e.message}`);
      }
    })();
  }, []);

  // This effect only runs when the preferences state updates, excluding initial mount
  useUpdate(() => {
    (async () => {
      // Every time there is an update on the preference state, we persist it on storage
      // The exercise requierement is to use multiSet API
      const keyValues = Object.entries(preferences).map((entry) => {
        return [entry[0], String(entry[1])];
      });
      try {
        await AsyncStorage.multiSet(keyValues);
      } catch (e) {
        Alert.alert(`An error occurred: ${e.message}`);
      }
    })();
  }, [preferences]);

  const updateState = (key) => () =>
    setPreferences((prevState) => ({
      ...prevState,
      [key]: !prevState[key],
    }));

  return (
    <View style={styles.container}>
    <Text style={styles.header}>Personal Information</Text>
      <View>
        <Text style={styles.title}>First Name</Text>
      </View>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        keyboardType={'default'}
        placeholder={'First name'}
      />
      <View>
        <Text style={styles.title}>Last Name</Text>
      </View>
      <TextInput
        style={styles.input}
        value={lastName}
        onChangeText={setLastName}
        keyboardType={'default'}
        placeholder={'Last name'}
      />
      <View>
        <Text style={styles.title}>Email</Text>
      </View>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        textContentType="emailAddress"
        placeholder={'Email'}
      />
      <View>
        <Text style={styles.title}>Phone Number</Text>
      </View>
      <TextInput
        style={styles.input}
        value={phoneNo}
        onChangeText={setPhoneNo}
        keyboardType={'default'}
        placeholder={'Phone Number'}
      />
      <View style={styles.preferencesContainer}>
      <Text style={styles.header}>Email Notifications</Text>
      <View style={styles.row}>
        <Text style={styles.text}>Order Statuses</Text>
        <Switch
          value={preferences.orderStatuses}
          onValueChange={updateState('orderStatuses')}
        />
      </View>
      <View style={styles.row}>
        <Text style={styles.text}>Password Changes</Text>
        <Switch
          value={preferences.passwordChanges}
          onValueChange={updateState('passwordChanges')}
        />
      </View>
      <View style={styles.row}>
        <Text style={styles.text}>Special Offers</Text>
        <Switch
          value={preferences.specialOffers}
          onValueChange={updateState('specialOffers')}
        />
      </View>
      <View style={styles.row}>
        <Text style={styles.text}>Newsletter</Text>
        <Switch
          value={preferences.newsletter}
          onValueChange={updateState('newsletter')}
        />

      </View>
      </View>
      <View style={styles.buttonContainer}>
      <Pressable onPress={() => logout()} style={styles.button}>
        <Text style={{ color: 'black' }}>Log out</Text>
      </Pressable>
      <View style={styles.buttonGroup}>
        <Pressable
          onPress={() => navigation.navigate('Home')}
          style={styles.backButton}>
          <Text style={{ color: '#495E57' }}>Back</Text>
        </Pressable>
        <Pressable onPress={() => save()} style={styles.saveButton}>
          <Text style={{ color: 'white' }}>Save</Text>
        </Pressable>
      </View>
      </View>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // paddingTop: Constants.statusBarHeight,
    backgroundColor: 'white',
    paddingHorizontal: 16,
    borderTopWidth: 1
  },
  button: {
    borderRadius: 10,
    backgroundColor: '#F4CE14',
    flexDirection: 'row',
    justifyContent: 'center',
    padding: 10,
  },
  buttonGroup: {
    flex: 0,
    flexDirection: 'row',
  },
  preferencesContainer: {
    flex: 1,
    borderBottomWidth: 0.5

  },
  buttonContainer: {
    paddingTop: 20
  },
  backButton: {
    borderRadius: 10,
    backgroundColor: 'white',
    borderColor: '#495E57',
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    padding: 10,
    marginVertical: 20,
    flex: 0.5,
    marginRight: 5,
  },
    input: {
    marginTop: 5,
    marginBottom: 10,
    borderRadius: 10,
    borderWidth: 1,
    padding: 10,
    fontSize: 18,
    borderColor: "black",
  }, 
  saveButton: {
    marginLeft: 5,
    marginVertical: 20,
    flex: 0.5,
    borderRadius: 10,
    backgroundColor: '#495E57',
    flexDirection: 'row',
    justifyContent: 'center',
    padding: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // paddingVertical: 10,
  },
  text: {
    fontSize: 18,
    marginTop: 10
  },
  header: {
    marginTop: 20,
    marginBottom: 10,
    fontSize: 18,
    fontWeight: 'bold',
    // textAlign: 'center',
  },
});
