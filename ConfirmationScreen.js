import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const ConfirmationScreen = ({ route, navigation }) => {
  const { studentID, fullName, course, yearLevel } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Confirmation</Text>
      <Text style={styles.text}>Student ID: {studentID}</Text>
      <Text style={styles.text}>Full Name: {fullName}</Text>
      <Text style={styles.text}>Course: {course}</Text>
      <Text style={styles.text}>Year Level: {yearLevel}</Text>

      <View style={styles.buttonContainer}>
        <Button 
          title="Go Back" 
          onPress={() => navigation.goBack()} 
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#caffedff',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text: {
    fontSize: 18,
    marginBottom: 10,
  },
  buttonContainer: {
    marginTop: 20,
  }
});

export default ConfirmationScreen;