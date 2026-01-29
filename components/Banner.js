import * as React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function Banner() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Little Lemon</Text>
      <View style={styles.innerContainer}>
        <View style={styles.textContainer}>
          <Text style={styles.subHeading}>Chicago</Text>
          <Text style={styles.description}>
            We are a family owned Mediterranean restaurant, focused on
            traditional recipes served with a modern twist.
          </Text>
        </View>
        <View style={styles.imageContainer}>
          <Image style={styles.image} source={require('../assets/Hero.png')} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#495E57',
    padding: 20,
  },
  innerContainer: {
    // alignItems: 'center',
    flexDirection: 'row', // Aligns children (Image and Text) horizontally
    alignItems: 'center', // Vertically centers the items within the container
  },
  textContainer: {
    width: 200,
    display: 'inline',
  },
  imageContainer: {
    flex: 0.5,
    width: 80,
    display: 'inline',
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 20,
    margin: 10,
  },
  heading: {
    color: '#F4CE14',
    fontSize: 46,
  },
  subHeading: {
    color: 'white',
    fontSize: 26,
    paddingBottom: 20,
    flex: 0,
  },
  description: {
    color: 'white',
    fontSize: 16,
    flex: 0,
  },
});
