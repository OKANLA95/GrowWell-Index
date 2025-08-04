import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const labels = {
  English: {
    language: 'Language',
    dark: 'Dark Mode',
    voice: 'Voice Narration',
    sound: 'Sound Effects',
    title: 'Settings',
  },
  Twi: {
    language: 'Kasamu',
    dark: 'Sum ɛhyɛ',
    voice: 'Kasakoa',
    sound: 'Asɛm a ɛba ho',
    title: 'Nhyɛsoɔ',
  },
  Dagbanli: {
    language: 'Nɔɣu',
    dark: 'Fɔli Zuɣu',
    voice: 'Nya yɛltɔ',
    sound: 'Lihigu Tibu',
    title: 'Settings',
  },
};

export default function KidSettingsScreen() {
  const [language, setLanguage] = useState('English');
  const [darkMode, setDarkMode] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [soundEffects, setSoundEffects] = useState(true);

  useEffect(() => {
    const loadSettings = async () => {
      const lang = await AsyncStorage.getItem('language');
      const dark = await AsyncStorage.getItem('darkMode');
      const voice = await AsyncStorage.getItem('voiceEnabled');
      const sound = await AsyncStorage.getItem('soundEffects');

      if (lang) setLanguage(lang);
      if (dark !== null) setDarkMode(JSON.parse(dark));
      if (voice !== null) setVoiceEnabled(JSON.parse(voice));
      if (sound !== null) setSoundEffects(JSON.parse(sound));
    };
    loadSettings();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('language', language);
    AsyncStorage.setItem('darkMode', JSON.stringify(darkMode));
    AsyncStorage.setItem('voiceEnabled', JSON.stringify(voiceEnabled));
    AsyncStorage.setItem('soundEffects', JSON.stringify(soundEffects));
  }, [language, darkMode, voiceEnabled, soundEffects]);

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        darkMode && styles.containerDark,
      ]}
    >
      <Text style={[styles.title, darkMode && styles.textDark]}>
        ⚙️ {labels[language].title}
      </Text>

      <View style={styles.settingGroup}>
        <Text style={[styles.label, darkMode && styles.textDark]}>
          🌍 {labels[language].language}
        </Text>
        <View style={styles.langRow}>
          {['English', 'Twi', 'Dagbanli'].map((lang) => (
            <TouchableOpacity
              key={lang}
              style={[
                styles.langButton,
                language === lang && styles.langActive,
              ]}
              onPress={() => setLanguage(lang)}
            >
              <Text style={styles.langText}>{lang}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.settingGroup}>
        <Text style={[styles.label, darkMode && styles.textDark]}>
          🌗 {labels[language].dark}
        </Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      <View style={styles.settingGroup}>
        <Text style={[styles.label, darkMode && styles.textDark]}>
          🗣️ {labels[language].voice}
        </Text>
        <Switch value={voiceEnabled} onValueChange={setVoiceEnabled} />
      </View>

      <View style={styles.settingGroup}>
        <Text style={[styles.label, darkMode && styles.textDark]}>
          🔔 {labels[language].sound}
        </Text>
        <Switch value={soundEffects} onValueChange={setSoundEffects} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#fff8ee',
    flexGrow: 1,
  },
  containerDark: {
    backgroundColor: '#222',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#ff9800',
  },
  textDark: {
    color: '#fff',
  },
  settingGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  langRow: {
    flexDirection: 'row',
    gap: 10,
  },
  langButton: {
    backgroundColor: '#eee',
    padding: 10,
    borderRadius: 8,
  },
  langActive: {
    backgroundColor: '#ffcc80',
  },
  langText: {
    fontWeight: 'bold',
  },
});
