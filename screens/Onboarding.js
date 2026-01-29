import * as React from "react";
import {Alert, Image, StyleSheet, Text, TextInput, View, Pressable} from "react-native";
import { validateEmail, validateName } from '../utils';

import AsyncStorage from '@react-native-async-storage/async-storage';

const SubscribeScreen = (props) => {
  console.log('props',props)
  const [email, setEmail] = React.useState('');
  const [name, setName] = React.useState('');

  const isEmailValid = validateEmail(email);
  const isNameValid = validateName(name);

  const onNext = async () => {
    console.log('Next1', name)
    // Alert.alert("Thanks for subscribing, stay tuned!");
    await AsyncStorage.setItem('email', email);
    await AsyncStorage.setItem('name', name);
    setEmail('')
    setName('')
    console.log('Next2')
    props.setIsOnboardingComplete(true);
  }

  return (
    <View style={styles.container}>
     <View style={styles.subHeading}>
        <Text style={styles.title}>
          Let us get to know you
        </Text>
      </View>
      <View style={styles.content}>
      <View>
        <Text style={styles.title}>
          First Name
        </Text>
      </View>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        keyboardType={"default"}
        placeholder={"Please enter your name"}
      />
      <View>
        <Text style={styles.title}>
          Email
        </Text>
      </View>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        textContentType="emailAddress"
        placeholder={"Please enter your email"}
      />
      </View>
      <Pressable
        onPress={onNext}
        style={[styles.button, (!isEmailValid || !isNameValid) && styles.disabledButton]}
        disabled={!isEmailValid || !isNameValid}
      >
        <Text style={styles.buttonText}>Next</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "white",
    alignContent: 'center'
  },  
  content: {
    flex: 1,
    flexDirection: 'column'
  },
  subHeading: {
    paddingTop: '10%',
    paddingBottom: '30%',
  },
  title: {
    color: "black",
    textAlign: "center",
    fontSize: 20,
  },
  logo: {
    height: 100,
    width: 100,
    resizeMode: "contain",
    marginBottom: 32,
  },
  input: {
    marginVertical: 24,
    borderRadius: 10,
    borderWidth: 1,
    padding: 10,
    fontSize: 18,
    borderColor: "black",
  },  
  button: {
    borderRadius: 10,
    backgroundColor: '#495E57',
    flexDirection: 'row',
    justifyContent: 'center',
    padding: 10,
  },
  disabledButton: {
    backgroundColor: 'gray'
  },
  buttonText: {
    fontSize: 18,
    color: 'white',
  }
});

export default SubscribeScreen;