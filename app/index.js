import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
  Switch,
  Animated,
  ScrollView,
  Alert,
  ImageBackground,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Speech from 'expo-speech';
import { useRouter } from 'expo-router';

const navigationItems = [
  { title: '🍎 View Product Index', route: '/product', color: '#4CAF50', icon: '🛒' },
  { title: '⚠️ Report Harmful Product', route: '/report', color: '#f44336', icon: '⚠️' },
  { title: '📷 Scan Product', route: '/scanner', color: '#2196F3', icon: '📷' },
  { title: '🏥 Clinic & School Mode', route: '/clinicMode', color: '#3F51B5', icon: '🏥' },
  { title: '👶 Kid Mode', route: '/kid', color: '#FF9800', icon: '👶' },
  { title: '👨‍👩‍👧 Parent Dashboard', route: '/parent', color: '#9C27B0', icon: '👨‍👩‍👧' },
  { title: '⚙️ Settings', route: '/settings', color: '#607D8B', icon: '⚙️' },
];

const welcomeMessages = {
  English: 'Welcome to GrowWell Index. Helping you make healthier choices. Choose a feature to begin.',
  Twi: 'Akwaaba ba GrowWell Index. Yɛboa wo ma wo bɔ apɔwmuden pa ho adwene.',
  Dagbanli: 'Ni ti yuli GrowWell Index. Ti tuma ka nyɛ lahi pam.',
};

export default function HomeScreen() {
  const router = useRouter();
  const [language, setLanguage] = useState('English');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loadPrefs = async () => {
      const savedLang = await AsyncStorage.getItem('language');
      const savedTheme = await AsyncStorage.getItem('darkMode');
      if (savedLang) setLanguage(savedLang);
      if (savedTheme === 'true') setIsDarkMode(true);
    };
    loadPrefs();
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('language', language);
    AsyncStorage.setItem('darkMode', isDarkMode.toString());
    speakWelcome();
  }, [language]);

  const speakWelcome = () => {
    Speech.stop();
    Speech.speak(welcomeMessages[language], {
      language: 'en-US',
      rate: 0.9,
    });
  };

  const handlePress = (route) => {
    Speech.stop();
    router.push(route);
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.clear();
            router.replace('/login');
          },
        },
      ],
      { cancelable: true }
    );
  };

  const textColor = isDarkMode ? '#fff' : '#333';

  return (
    <ImageBackground
      source={require('../assets/images/background.png')} // Replace with your image path
      style={styles.bgImage}
      resizeMode="cover"
    >
      <View style={[styles.container, { backgroundColor: isDarkMode ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.8)' }]}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={[styles.title, { color: textColor }]}>🌱 GrowWell Index</Text>
          <Text style={[styles.subtitle, { color: textColor }]}>
            Empowering healthier choices
          </Text>

          <View style={styles.row}>
            <Picker
              selectedValue={language}
              style={[styles.picker, { color: textColor }]}
              dropdownIconColor={textColor}
              onValueChange={setLanguage}
            >
              <Picker.Item label="English" value="English" />
              <Picker.Item label="Twi" value="Twi" />
              <Picker.Item label="Dagbanli" value="Dagbanli" />
            </Picker>
            <View style={styles.switchContainer}>
              <Text style={{ color: textColor }}>{isDarkMode ? '🌙 Dark' : '☀️ Light'}</Text>
              <Switch value={isDarkMode} onValueChange={setIsDarkMode} />
            </View>
          </View>

          <View style={styles.voiceControls}>
            <TouchableOpacity onPress={speakWelcome} style={styles.voiceIcon}>
              <Text style={styles.voiceIconText}>🔊</Text>
            </TouchableOpacity>
          </View>

          {navigationItems.map((item, index) => (
            <Animated.View key={index} style={{ opacity: fadeAnim }}>
              <TouchableOpacity
                style={[styles.button, { backgroundColor: item.color }]}
                onPress={() => handlePress(item.route)}
              >
                <Text style={styles.buttonText}>{item.icon} {item.title}</Text>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </ScrollView>

        <View style={[styles.footer, { backgroundColor: isDarkMode ? '#00000088' : '#ffffffcc' }]}>
          <TouchableOpacity onPress={handleLogout}>
            <Text style={[styles.footerText, { color: textColor }]}>🚪 Logout</Text>
          </TouchableOpacity>
          <Text style={[styles.footerText, { color: isDarkMode ? '#aaa' : '#555' }]}>
            © {new Date().getFullYear()} GrowWell Index
          </Text>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bgImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    paddingTop: 40,
    paddingBottom: 100,
  },
  scrollContent: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 15,
    marginBottom: 20,
    textAlign: 'center',
  },
  picker: {
    width: 150,
    marginRight: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  voiceControls: {
    marginBottom: 20,
  },
  voiceIcon: {
    backgroundColor: '#e0e0e0',
    padding: 12,
    borderRadius: 50,
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  voiceIconText: {
    fontSize: 22,
  },
  button: {
    width: 280,
    paddingVertical: 14,
    borderRadius: 12,
    marginVertical: 8,
    alignItems: 'center',
    elevation: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    paddingVertical: 12,
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#ccc',
    gap: 5,
  },
  footerText: {
    fontSize: 14,
    fontWeight: '500',
  },
});
