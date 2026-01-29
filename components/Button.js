import {Pressable, Text} from "react-native";

export const Button = ({ text }) => (<Pressable
        onPress={onSubscribe}
        style={[styles.button, !isEmailValid && styles.disabledButton]}
        disabled={!isEmailValid}
  >
      <Text style={styles.buttonText}>{text}</Text>
  </Pressable>);

  const styles = StyleSheet.create({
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