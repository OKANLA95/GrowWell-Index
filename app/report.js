import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Alert,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Platform,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function ReportScreen() {
  const [productName, setProductName] = useState('');
  const [problem, setProblem] = useState('');
  const [location, setLocation] = useState('');
  const [contact, setContact] = useState('');
  const [authority, setAuthority] = useState('');
  const [language, setLanguage] = useState('English');

  const handleSubmit = () => {
    if (!productName || !problem || !location) {
      Alert.alert('Missing Fields', 'Please fill in all required fields.');
      return;
    }

    const reportData = {
      productName,
      problem,
      location,
      contact,
      authority,
      language,
    };

    console.log(reportData);
    Alert.alert('✅ Report Submitted', 'Thank you for reporting this issue!');
    
    // Optionally reset the form
    setProductName('');
    setProblem('');
    setLocation('');
    setContact('');
    setAuthority('');
    setLanguage('English');
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>📢 Report a Harmful Product</Text>

        <TextInput
          style={styles.input}
          placeholder="Product Name *"
          value={productName}
          onChangeText={setProductName}
        />

        <Text style={styles.label}>Problem Observed *</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={problem}
            onValueChange={setProblem}
            style={styles.picker}
          >
            <Picker.Item label="-- Select an issue --" value="" />
            <Picker.Item label="Moldy" value="Moldy" />
            <Picker.Item label="Too salty/sugary for children" value="Too salty/sugary for children" />
            <Picker.Item label="Caused illness" value="Caused illness" />
            <Picker.Item label="Misleading label" value="Misleading label" />
          </Picker>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Location *"
          value={location}
          onChangeText={setLocation}
        />

        <TextInput
          style={styles.input}
          placeholder="Contact (Optional)"
          keyboardType="phone-pad"
          value={contact}
          onChangeText={setContact}
        />

        <Text style={styles.label}>Preferred Authority</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={authority}
            onValueChange={setAuthority}
            style={styles.picker}
          >
            <Picker.Item label="-- Choose Authority --" value="" />
            <Picker.Item label="FDA" value="FDA" />
            <Picker.Item label="GHS" value="GHS" />
            <Picker.Item label="CHPS" value="CHPS" />
            <Picker.Item label="GrowWell" value="GrowWell" />
          </Picker>
        </View>

        <Text style={styles.label}>Language</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={language}
            onValueChange={setLanguage}
            style={styles.picker}
          >
            <Picker.Item label="English" value="English" />
            <Picker.Item label="Twi" value="Twi" />
            <Picker.Item label="Dagbanli" value="Dagbanli" />
          </Picker>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Submit Report</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    backgroundColor: '#fdfdfd',
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 6,
    marginTop: 10,
    color: '#444',
  },
  pickerWrapper: {
    borderWidth: Platform.OS === 'android' ? 1 : 0,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#f4f4f4',
    marginBottom: 16,
  },
  picker: {
    height: 50,
    width: '100%',
  },
  button: {
    backgroundColor: '#f44336',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
