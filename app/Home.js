import { StyleSheet, Text, TouchableOpacity, View, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Picker } from '@react-native-picker/picker';
import { useState } from 'react';
import { speak } from '../utils/speak';

const navigationItems = [
  {
    title: '🍎 View Product Index',
    route: '/product',
    color: '#4CAF50',
    label: 'View Product Index',
    hint: 'See health ratings of food products',
  },
  {
    title: '⚠️ Report Harmful Product',
    route: '/report',
    color: '#f44336',
    label: 'Report Harmful Product',
    hint: 'Report a food or product issue to the right authority',
  },
  {
    title: '📷 Scan Product',
    route: '/scanner',
    color: '#2196F3',
    label: 'Scan Product',
    hint: 'Scan a barcode to check product nutrition rating',
  },
  {
    title: '🏥 Clinic & School Mode',
    route: '/clinic',
    color: '#3F51B5',
    label: 'Clinic Mode',
    hint: 'Access health educator tools and printable cards',
  },
  {
    title: '👶 Kid Mode',
    route: '/kid',
    color: '#FF9800',
    label: 'Kid Mode',
    hint: 'Engage children with fun, healthy choices',
  },
  {
    title: '⚙️ Settings',
    route: '/settings',
    color: '#607D8B',
    label: 'Settings',
    hint: 'Manage preferences, language and more',
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const [language, setLanguage] = useState('en');

  const handleSpeak = () => {
    speak('Welcome to GrowWell Index. Please choose an option.', language);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌱 GrowWell Index</Text>
      <Text style={styles.subtitle}>Empowering healthier choices</Text>

      <TouchableOpacity
        onPress={handleSpeak}
        style={[styles.button, { backgroundColor: '#795548' }]}
        accessibilityLabel="Voice Intro"
        accessibilityHint="Read introduction aloud"
      >
        <Text style={styles.buttonText}>🔊 Voice Intro</Text>
      </TouchableOpacity>

      {navigationItems.map((item, index) => (
        <TouchableOpacity
          key={index}
          accessible={true}
          accessibilityLabel={item.label}
          accessibilityHint={item.hint}
          style={[styles.button, { backgroundColor: item.color }]}
          activeOpacity={0.85}
          onPress={() => router.push(item.route)}
        >
          <Text style={styles.buttonText}>{item.title}</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.languageLabel}>🌍 Language:</Text>
      <Picker
        selectedValue={language}
        style={styles.picker}
        onValueChange={(itemValue) => setLanguage(itemValue)}
      >
        <Picker.Item label="English" value="en" />
        <Picker.Item label="Twi" value="twi" />
        <Picker.Item label="Dagbanli" value="dag" />
      </Picker>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f4f6f8',
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  button: {
    width: '90%',
    paddingVertical: 16,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginVertical: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: Platform.OS === 'ios' ? 0.1 : 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  languageLabel: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: '500',
  },
  picker: {
    width: 200,
    marginTop: 10,
  },
});
